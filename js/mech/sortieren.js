/* Mechanik 1 Sortieren – Form A Strömung, Form C Leiste (mechaniken-v0.1, Abschn. 1).
   Form B Indizienbrett folgt. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;

  // ---------- Form A: Strömung ----------
  class Stroemung {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx;
      this.tempo = (sd.tempo || 3) * (ctx.boni.geschick ? 1.25 : 1); // Geschick = Tempo −20 %
      this.reihe = ctx.mischen(sd.karten); this.akt = null; this.combo = 0;
      this.faecher = {};
      const raster = $('div', { class: 'stroemung' });
      for (const f of sd.faecher) {
        const knopf = $('button', { class: `fach ${f.richtung}`, 'aria-label': `Fach ${f.name}`, onclick: () => this.zuordnen(f.id) },
          $('span', { class: 'sym', 'aria-hidden': 'true', text: f.symbol || '' }), $('span', { text: f.name }));
        this.faecher[f.id] = knopf; raster.append(knopf);
      }
      this.bahn = $('div', { class: 'bahn', 'aria-label': 'Wische die Karte zu ihrem Fach oder tippe das Fach an' });
      this.elCombo = $('div', { class: 'combo' });
      this.bahn.append(this.elCombo);
      raster.append(this.bahn);
      feld.append(raster);
      this.wischen();
      this.naechste();
      this.letzt = performance.now();
      this.schleife = requestAnimationFrame(t => this.bewegen(t));
    }
    wischen() {
      let start = null;
      this.bahn.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; });
      this.bahn.addEventListener('pointerup', e => {
        if (!start || !this.akt) return;
        const dx = e.clientX - start.x, dy = e.clientY - start.y; start = null;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
        const r = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'links' : 'rechts') : (dy < 0 ? 'oben' : 'unten');
        const f = this.sd.faecher.find(x => x.richtung === r);
        if (f) this.zuordnen(f.id);
      });
    }
    naechste() {
      if (this.elKarte) this.elKarte.remove();
      this.akt = this.reihe.shift() || null;
      if (!this.akt) { this.stopp(); setTimeout(() => this.ctx.fertig(), 350); return; }
      this.weg = 0;
      this.elKarte = $('div', { class: 'karte', role: 'status', text: this.akt.text });
      this.bahn.append(this.elKarte);
      this.setzen();
    }
    setzen() {
      const h = this.bahn.clientHeight - this.elKarte.offsetHeight - 8;
      const y = this.ctx.ruhig ? h * 0.35 : 4 + this.weg * h;
      this.elKarte.style.top = `${Math.max(4, y)}px`;
    }
    bewegen(t) {
      const dt = (t - this.letzt) / 1000; this.letzt = t;
      if (this.akt && !this.ctx.ruhig && !this.ctx.pausiert) {
        this.weg += dt / this.tempo;
        if (this.weg >= 1) { // Karte erreicht den unteren Rand
          this.reihe.push(this.akt); this.combo = 0; this.elCombo.textContent = '';
          this.ctx.fehler('Zu spät – die Karte treibt zurück in die Reihe');
          if (this.ctx.pausiert) return; // verloren
          this.naechste();
        } else this.setzen();
      }
      this.schleife = requestAnimationFrame(t2 => this.bewegen(t2));
    }
    zuordnen(fachId, perTipp = false) {
      if (!this.akt || this.ctx.pausiert) return;
      const knopf = this.faecher[fachId];
      if (fachId === this.akt.fach) {
        knopf.classList.add('blinken'); setTimeout(() => knopf.classList.remove('blinken'), 300);
        if (!perTipp) {
          this.combo++;
          if (this.combo % 3 === 0) this.ctx.perle(1, 'Dreierfolge! +1 Bonusperle');
        }
        this.elCombo.textContent = this.combo >= 2 ? `${this.combo}×` : '';
        this.naechste();
      } else {
        knopf.classList.add('falsch'); setTimeout(() => knopf.classList.remove('falsch'), 400);
        this.combo = 0; this.elCombo.textContent = '';
        this.reihe.push(this.akt);
        this.ctx.fehler('Falsches Fach – die Karte kommt später wieder');
        if (this.ctx.pausiert) return;
        this.naechste();
      }
    }
    tipp2() { if (this.akt) this.zuordnen(this.akt.fach, true); }
    stopp() { cancelAnimationFrame(this.schleife); }
  }

  // ---------- Form C: Leiste ----------
  class Leiste {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx;
      this.belegt = {};           // platzId -> karte
      this.fest = new Set();      // platzIds, die eingerastet sind
      this.hand = ctx.mischen(sd.karten);
      this.gewaehlt = null;
      this.elPlaetze = $('div', { class: 'plaetze' });
      this.ablagen = {};
      for (const p of sd.plaetze) {
        const ab = $('div', { class: 'ablage', 'data-platz': p.id, role: 'button', tabindex: '0', 'aria-label': `Platz ${p.label}`,
          onclick: () => this.platzTippen(p.id) });
        this.ablagen[p.id] = ab;
        this.elPlaetze.append($('div', { class: 'platz' }, $('div', { class: 'marke', text: p.label }), ab));
      }
      this.elHand = $('div', { class: 'hand', 'aria-label': 'Karten auf der Hand' });
      this.elPruefen = $('button', { class: 'haupt pruefen', text: 'Prüfen', onclick: () => this.pruefen() });
      feld.append(this.elPlaetze, this.elHand, this.elPruefen);
      this.zeichnen();
    }
    karteEl(k, ort) {
      const el = $('div', { class: 'karte' + (this.gewaehlt === k ? ' gewaehlt' : '') + (ort && this.fest.has(ort) ? ' fest' : ''),
        role: 'button', tabindex: '0', text: (ort && this.fest.has(ort) ? '✓ ' : '') + k.text });
      if (!ort) this.ziehbar(el, k);
      else if (!this.fest.has(ort)) el.addEventListener('click', e => { e.stopPropagation(); this.zurueck(ort); });
      return el;
    }
    zeichnen() {
      for (const p of this.sd.plaetze) {
        const ab = this.ablagen[p.id]; ab.replaceChildren();
        if (this.belegt[p.id]) ab.append(this.karteEl(this.belegt[p.id], p.id));
      }
      this.elHand.replaceChildren(...this.hand.map(k => this.karteEl(k, null)));
      const offen = this.sd.plaetze.filter(p => !this.fest.has(p.id));
      this.elPruefen.disabled = offen.some(p => !this.belegt[p.id]);
    }
    ziehbar(el, k) {
      Spiel.hilfen.ziehbar(el, { zielSelektor: '.ablage',
        beiAblage: z => this.legen(k, z.dataset.platz),
        beiTippen: () => { this.gewaehlt = this.gewaehlt === k ? null : k; this.zeichnen(); } });
    }
    platzTippen(platzId) {
      if (this.gewaehlt) this.legen(this.gewaehlt, platzId);
    }
    legen(k, platzId) {
      if (this.ctx.pausiert || this.fest.has(platzId)) return;
      if (this.belegt[platzId]) this.hand.push(this.belegt[platzId]);
      this.hand = this.hand.filter(x => x !== k);
      this.belegt[platzId] = k; this.gewaehlt = null;
      this.ctx.zug(); this.zeichnen();
    }
    zurueck(platzId) {
      if (this.ctx.pausiert) return;
      this.hand.push(this.belegt[platzId]); delete this.belegt[platzId]; this.zeichnen();
    }
    pruefen() {
      if (this.ctx.pausiert) return;
      let falsch = 0;
      for (const p of this.sd.plaetze) {
        if (this.fest.has(p.id)) continue;
        const k = this.belegt[p.id];
        if (k && k.platz === p.id) this.fest.add(p.id);
        else if (k) { falsch++; this.hand.push(k); delete this.belegt[p.id]; }
      }
      this.zeichnen();
      if (falsch) {
        this.elHand.querySelectorAll('.karte').forEach(c => c.classList.add('wackeln'));
        this.ctx.fehler(falsch === 1 ? '1 Karte lag falsch' : `${falsch} Karten lagen falsch`);
      } else if (this.fest.size === this.sd.plaetze.length) {
        this.elPruefen.disabled = true; setTimeout(() => this.ctx.fertig(), 500);
      }
    }
    tipp2() {
      const p = this.sd.plaetze.find(x => !this.fest.has(x.id) && (!this.belegt[x.id] || this.belegt[x.id].platz !== x.id));
      if (!p) return;
      const k = this.sd.karten.find(x => x.platz === p.id);
      for (const [pid, kk] of Object.entries(this.belegt)) if (kk === k) delete this.belegt[pid];
      if (this.belegt[p.id]) this.hand.push(this.belegt[p.id]);
      this.hand = this.hand.filter(x => x !== k);
      this.belegt[p.id] = k; this.fest.add(p.id); this.zeichnen();
      if (this.fest.size === this.sd.plaetze.length) setTimeout(() => this.ctx.fertig(), 500);
    }
  }

  // ---------- Form A mit Weichen (K1 L7) ----------
  // Eine Karte fällt durch hintereinanderliegende Weichen; an jeder Weiche Belegkarte lesen und Ausgang wählen.
  class Weichen {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.nr = 0; this.weg = 0;
      this.tempo = (sd.tempo || 4) * (ctx.boni.geschick ? 1.25 : 1);
      this.elSchacht = $('div', { class: 'schacht' });
      this.elKarte = $('div', { class: 'karte fallend', text: sd.karte });
      this.elPfad = $('div', { class: 'weichen-pfad' });
      this.elSchacht.append(this.elPfad, this.elKarte);
      this.elWeiche = $('div', { class: 'weiche' });
      feld.append(this.elSchacht, this.elWeiche);
      this.zeigeWeiche();
      this.letzt = performance.now();
      this.schleife = requestAnimationFrame(t => this.bewegen(t));
    }
    zeigeWeiche() {
      const w = this.sd.weichen[this.nr]; this.weg = 0;
      this.elWeiche.replaceChildren(
        $('div', { class: 'weiche-name', text: `Weiche ${this.nr + 1}/${this.sd.weichen.length}: ${w.name}` }),
        $('div', { class: 'karte beleg-karte', text: w.beleg }),
        $('div', { class: 'ausgaenge' }, w.ausgaenge.map(a => $('button', { text: a.text, onclick: () => this.waehlen(a) }))));
    }
    bewegen(t) {
      const dt = (t - this.letzt) / 1000; this.letzt = t;
      if (!this.fertig && !this.ctx.ruhig && !this.ctx.pausiert) {
        this.weg += dt / this.tempo;
        if (this.weg >= 1) { this.weg = 0; this.ctx.fehler('Die Karte ist an der Weiche angekommen – zurück nach oben'); if (this.ctx.pausiert) return; }
      }
      const h = this.elSchacht.clientHeight - this.elKarte.offsetHeight - 6;
      this.elKarte.style.top = `${Math.max(3, (this.ctx.ruhig ? 0.15 : this.weg) * h)}px`;
      this.schleife = requestAnimationFrame(t2 => this.bewegen(t2));
    }
    waehlen(a, perTipp) {
      if (this.ctx.pausiert || this.fertig) return;
      const w = this.sd.weichen[this.nr];
      if (a.richtig) {
        this.elPfad.append($('span', { text: `${w.name}: ${a.text}` }));
        this.nr++;
        if (this.nr >= this.sd.weichen.length) { this.fertig = true; this.stopp(); setTimeout(() => this.ctx.fertig(), 700); }
        else this.zeigeWeiche();
      } else {
        this.weg = 0;
        this.ctx.fehler('Falsche Weiche – die Karte springt zurück');
      }
    }
    tipp2() { this.waehlen(this.sd.weichen[this.nr].ausgaenge.find(a => a.richtig), true); }
    stopp() { cancelAnimationFrame(this.schleife); }
  }

  Spiel.mechaniken['sortieren-a'] = Stroemung;
  Spiel.mechaniken['sortieren-c'] = Leiste;
  Spiel.mechaniken['weichen'] = Weichen;
})();
