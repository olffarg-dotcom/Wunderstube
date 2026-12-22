/* Mechanik 1 Sortieren – Form A Strömung, Form C Leiste (mechaniken-v0.1, Abschn. 1).
   Form B Indizienbrett steht in brett.js. Bahnenplan = Leiste mit zwei Bahnen (K2 L1). */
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
      const dt = Math.min(0.1, (t - this.letzt) / 1000); this.letzt = t; // nach App-Wechsel/Bildschirm aus nicht springen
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
    get kannTipp2() { return !!this.akt; }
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
    get kannTipp2() { return this.fest.size < this.sd.plaetze.length; }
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
      const dt = Math.min(0.1, (t - this.letzt) / 1000); this.letzt = t; // nach App-Wechsel/Bildschirm aus nicht springen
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
    get kannTipp2() { return !this.fertig; }
    tipp2() { if (!this.fertig) this.waehlen(this.sd.weichen[this.nr].ausgaenge.find(a => a.richtig), true); }
    stopp() { cancelAnimationFrame(this.schleife); }
  }

  // ---------- Form C als Bahnen-Plan (K2 L1 Musterstunde) ----------
  // sd: bahnen [{id, name}], bloecke [Beschriftung], rollen [{id, text, kurz}], regel: in jedem Block genau eine Bahn mit rolle "aktiv",
  //     keine Bahn zwei Blöcke hintereinander in derselben Rolle. abschluss: Text nach richtiger Lösung.
  //     meldungen {beide, keiner, laenger} (optional, Platzhalter {b} Block, {n} Name).
  class Bahnenplan {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.plan = {}; this.gewaehlt = sd.rollen[0].id; this.fertig = false;
      this.tabelle = $('div', { class: 'bahnen', style: `grid-template-columns: 62px repeat(${sd.bahnen.length}, 1fr)` });
      this.elRollen = $('div', { class: 'rollen' });
      this.elPruefen = $('button', { class: 'haupt pruefen', text: 'Prüfen', onclick: () => this.pruefen() });
      feld.append(this.tabelle, this.elRollen, this.elPruefen);
      this.zeichnen();
    }
    schluessel(b, i) { return `${b}|${i}`; }
    zeichnen(falsch = new Set()) {
      const sd = this.sd, kz = id => sd.rollen.find(r => r.id === id);
      const kopf = [$('div', { class: 'bahnen-kopf' }), ...sd.bahnen.map(b => $('div', { class: 'bahnen-kopf', text: b.name }))];
      const zeilen = sd.bloecke.flatMap((bl, i) => [$('div', { class: 'bahnen-zeit', text: bl }),
        ...sd.bahnen.map(b => {
          const k = this.schluessel(b.id, i), r = this.plan[k];
          return $('div', { class: 'schicht' + (r ? ' belegt ' + r : '') + (falsch.has(k) ? ' falsch' : ''), 'data-zelle': k,
            role: 'button', tabindex: '0', 'aria-label': `${b.name} ${bl}: ${r ? kz(r).text : 'leer'}`,
            text: r ? kz(r).kurz : '', onclick: () => this.setzen(k) });
        })]);
      this.tabelle.replaceChildren(...kopf, ...zeilen);
      this.elRollen.replaceChildren(...sd.rollen.map(r => {
        const el = $('div', { class: 'karte rolle' + (this.gewaehlt === r.id ? ' gewaehlt' : ''), role: 'button', tabindex: '0', text: `${r.kurz} – ${r.text}` });
        Spiel.hilfen.ziehbar(el, { zielSelektor: '.schicht', beiAblage: z => { this.gewaehlt = r.id; this.setzen(z.dataset.zelle, true); },
          beiTippen: () => { this.gewaehlt = r.id; this.zeichnen(); } });
        return el;
      }));
      this.elPruefen.disabled = this.fertig || Object.keys(this.plan).length < sd.bloecke.length * sd.bahnen.length;
    }
    setzen(k, gezogen) {
      if (this.ctx.pausiert || this.fertig) return;
      if (this.plan[k] === this.gewaehlt && !gezogen) delete this.plan[k]; // gleiche Rolle nochmal antippen = leeren
      else { this.plan[k] = this.gewaehlt; this.ctx.zug(); }
      this.zeichnen();
    }
    fehlerliste() {
      const sd = this.sd, akt = sd.rollen[0].id, falsch = new Set(), gruende = [];
      const m = Object.assign({ beide: '{b}: beide schwimmen', keiner: '{b}: keiner schwimmt', laenger: '{n} bleibt länger als zehn Minuten in einer Rolle' }, sd.meldungen || {});
      sd.bloecke.forEach((bl, i) => {
        const aktive = sd.bahnen.filter(b => this.plan[this.schluessel(b.id, i)] === akt);
        if (aktive.length !== 1) { sd.bahnen.forEach(b => falsch.add(this.schluessel(b.id, i))); gruende.push((aktive.length ? m.beide : m.keiner).replace('{b}', bl)); }
      });
      for (const b of sd.bahnen) for (let i = 1; i < sd.bloecke.length; i++) {
        const a = this.schluessel(b.id, i - 1), c = this.schluessel(b.id, i);
        if (this.plan[a] && this.plan[a] === this.plan[c]) { falsch.add(a); falsch.add(c); gruende.push(m.laenger.replace('{n}', b.name)); }
      }
      return { falsch, gruende };
    }
    pruefen() {
      if (this.ctx.pausiert || this.fertig) return;
      const { falsch, gruende } = this.fehlerliste();
      if (falsch.size) { this.zeichnen(falsch); this.ctx.fehler(gruende[0] + (gruende.length > 1 ? ` (+${gruende.length - 1})` : '')); return; }
      this.fertig = true; this.zeichnen();
      this.ctx.meldung(this.sd.abschluss || 'Richtig!', 3200);
      setTimeout(() => this.ctx.fertig(), 3200);
    }
    get kannTipp2() { return !this.fertig; }
    tipp2() { // eine leere oder falsche Zelle passend zur ersten Zeile setzen
      const sd = this.sd, akt = sd.rollen[0].id, ruhe = sd.rollen[1].id;
      const erster = sd.bahnen.find(b => this.plan[this.schluessel(b.id, 0)] === akt) || sd.bahnen[sd.bahnen.length - 1];
      const ei = sd.bahnen.indexOf(erster);
      for (let i = 0; i < sd.bloecke.length; i++) for (let j = 0; j < sd.bahnen.length; j++) {
        const soll = ((i % 2 === 0) === (j === ei)) ? akt : ruhe, k = this.schluessel(sd.bahnen[j].id, i);
        if (this.plan[k] !== soll) { this.plan[k] = soll; this.zeichnen(); if (!this.fehlerliste().falsch.size && Object.keys(this.plan).length === sd.bloecke.length * sd.bahnen.length) this.pruefen(); return; }
      }
    }
  }

  Spiel.mechaniken['sortieren-a'] = Stroemung;
  Spiel.mechaniken['sortieren-c'] = Leiste;
  Spiel.mechaniken['weichen'] = Weichen;
  Spiel.mechaniken['bahnenplan'] = Bahnenplan;
})();
