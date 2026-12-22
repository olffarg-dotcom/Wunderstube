/* Mechanik 9 Beobachten/Merken – Form A Abfolge (mechaniken-v0.1, Abschn. 9).
   Vorführung: Bewegungskarten leuchten nacheinander auf; danach in derselben Reihenfolge antippen.
   Falscher Tipp = Fassungspunkt, die Runde wird erneut vorgeführt.
   Form B Blitzbild: Bild und Steckbriefe kurz sichtbar, danach Merkmalskarten den Personen zuordnen.
   Form C Suchbild: im Bild die gesuchten Dinge antippen; Tippflächen in Prozent des Bildes (x, y, r = Radius in % der Breite). */
(function () {
  'use strict';
  const { $, warte } = Spiel.hilfen;

  class Abfolge {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.runde = 0; this.eingabe = 0; this.sperre = true;
      this.dauer = (sd.anzeigeMs || 1400) * (ctx.boni.beobachtung ? 1.3 : 1);
      this.elStatus = $('div', { class: 'abfolge-status', role: 'status' });
      this.elKarten = $('div', { class: 'abfolge' });
      this.karten = ctx.mischen(sd.bewegungen.map((t, i) => ({ t, i })));
      this.els = this.karten.map(k => $('button', { class: 'karte bewegung', text: k.t, onclick: () => this.tippen(k.i) }));
      this.elKarten.append(...this.els);
      // Wiederholen: Abfolge des Durchgangs noch einmal ansehen (ohne Fehlerpunkt; Eingabe beginnt neu)
      this.elNochmal = $('button', { class: 'abfolge-nochmal', text: '↻ Wiederholen', hidden: true, onclick: () => { if (!this.sperre) this.vorfuehren(); } });
      feld.append(this.elStatus, this.elKarten, this.elNochmal);
      this.vorfuehren();
    }
    get laenge() { return this.sd.runden[this.runde]; }
    el(i) { return this.els[this.karten.findIndex(k => k.i === i)]; }
    async vorfuehren() {
      this.sperre = true; this.eingabe = 0; this.elNochmal.hidden = true;
      this.elStatus.textContent = `Durchgang ${this.runde + 1}/${this.sd.runden.length}: Sieh genau hin …`;
      this.els.forEach(e => e.classList.remove('fest'));
      await warte(700);
      for (let i = 0; i < this.laenge; i++) {
        while (this.ctx.pausiert) { if (this.weg) return; await warte(200); }
        const e = this.el(i); e.classList.add('leuchten');
        await warte(this.dauer); // läuft von selbst durch (Florian 19.12.2026: kein Weiter-Knopf je Karte)
        e.classList.remove('leuchten');
        await warte(250);
      }
      if (this.weg) return;
      this.sperre = false; this.elNochmal.hidden = false;
      this.elStatus.textContent = `Jetzt du: Tippe die ${this.laenge} ${this.sd.wort || 'Bewegungen'} in derselben Reihenfolge an.`;
    }
    tippen(i) {
      if (this.sperre || this.ctx.pausiert) return;
      // Gleiche Zeichen (z. B. zweimal E in „FERIEN“): beide Karten gelten, die angetippte rückt an die fällige Stelle
      const b = this.sd.bewegungen;
      if (i > this.eingabe && b[i] === b[this.eingabe]) {
        const k1 = this.karten.find(k => k.i === i), k2 = this.karten.find(k => k.i === this.eingabe);
        k1.i = this.eingabe; k2.i = i; i = this.eingabe;
      }
      if (i === this.eingabe) {
        this.el(i).classList.add('fest'); this.eingabe++;
        if (this.eingabe >= this.laenge) {
          this.runde++; this.sperre = true; this.elNochmal.hidden = true;
          if (this.runde >= this.sd.runden.length) setTimeout(() => this.ctx.fertig(), 600);
          else { this.ctx.meldung('Richtig! Nächster Durchgang', 1200); setTimeout(() => this.vorfuehren(), 1200); }
        }
      } else {
        const e = this.el(i); e.classList.add('wackeln'); setTimeout(() => e.classList.remove('wackeln'), 400);
        this.ctx.fehler('Falsche Reihenfolge – noch einmal ansehen');
        if (!this.ctx.pausiert) this.vorfuehren();
      }
    }
    get kannTipp2() { return !this.sperre; }
    tipp2() { this.tippen(this.eingabe); }
    stopp() { this.weg = true; }
  }

  // ---------- Form B: Blitzbild ----------
  // sd: steckbriefe [{titel, faecher[]}], faecher [{id, name}], karten [{text, fach, distraktor?}], durchgaenge [4,6,8], anzeigeMs,
  //     merkText / kartenWort / frageText (optional, Standard: die beiden Männer aus K2 L3)
  class Blitzbild {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.feld = feld; this.runde = 0;
      this.dauer = (sd.anzeigeMs || 10000) * (ctx.boni.beobachtung ? 1.3 : 1);
      // Reihenfolge der Karten: Distraktoren erst ab dem 2. Durchgang
      const normal = ctx.mischen(sd.karten.filter(k => !k.distraktor)), dis = sd.karten.filter(k => k.distraktor);
      const n1 = sd.durchgaenge[0];
      this.reihe = [normal.slice(0, n1)];
      const rest = ctx.mischen([...normal.slice(n1), ...dis]);
      let i = 0;
      for (const n of sd.durchgaenge.slice(1)) { this.reihe.push(rest.slice(i, i + n)); i += n; }
      this.zeigen();
    }
    // Gezeigt werden nur die Merkmale, die in diesem Durchgang abgefragt werden (Durchgang 1: 4, dann 6, dann 8).
    zeilen(sb) { return this.sd.karten.filter(k => sb.faecher.includes(k.fach) && this.reihe[this.runde].includes(k)).map(k => k.text); }
    zeigen() {
      this.phase = 'blitz'; clearInterval(this.uhr);
      const rest = $('div', { class: 'blitz-uhr', role: 'timer' });
      const box = $('div', { class: 'blitzbild' },
        $('div', { class: 'blitz-bild', style: `background-image:url('${this.ctx.bild}')` }),
        $('div', { class: 'steckbriefe' }, this.sd.steckbriefe.map(sb => $('div', { class: 'steckbrief' },
          $('b', { text: sb.titel }), $('ul', {}, this.zeilen(sb).map(z => $('li', { text: z })))))),
        $('div', { class: 'knopfreihe' }, rest,
          $('button', { class: 'haupt', text: 'Gemerkt', onclick: () => this.fragen() })));
      this.feld.replaceChildren($('div', { class: 'abfolge-status', text: `Durchgang ${this.runde + 1}/${this.sd.durchgaenge.length}: ${this.sd.merkText || 'Präge dir die beiden Männer ein.'}` }), box);
      if (this.ctx.ruhig) { rest.textContent = 'ohne Zeit'; return; }
      let ms = this.dauer;
      rest.textContent = `${Math.ceil(ms / 1000)} s`;
      this.uhr = setInterval(() => {
        if (this.ctx.pausiert) return; // beim Nachlesen/Pause steht die Uhr
        ms -= 200; rest.textContent = `${Math.max(0, Math.ceil(ms / 1000))} s`;
        if (ms <= 0) this.fragen();
      }, 200);
    }
    fragen() {
      if (this.phase !== 'blitz') return;
      clearInterval(this.uhr); this.phase = 'fragen';
      this.karten = this.reihe[this.runde].slice(); this.nr = 0;
      this.elStatus = $('div', { class: 'abfolge-status', role: 'status' });
      this.elKarte = $('div', { class: 'karte blitz-karte', role: 'status' });
      this.elFaecher = $('div', { class: 'blitz-faecher' }, this.sd.faecher.map(f =>
        $('button', { 'data-fach': f.id, text: f.name, onclick: () => this.zuordnen(f.id) })));
      this.feld.replaceChildren(this.elStatus, this.elKarte, this.elFaecher);
      this.naechste();
    }
    naechste() {
      this.sperre = false;
      const k = this.karten[this.nr];
      this.elStatus.textContent = `Durchgang ${this.runde + 1}/${this.sd.durchgaenge.length} · ${this.sd.kartenWort || 'Merkmal'} ${this.nr + 1}/${this.karten.length}: ${this.sd.frageText || 'Zu wem gehört es?'}`;
      $(this.elKarte, { text: k.text });
    }
    async zuordnen(fach, perTipp) {
      if (this.phase !== 'fragen' || this.sperre || this.ctx.pausiert) return;
      this.sperre = true;
      const k = this.karten[this.nr];
      const richtigEl = this.elFaecher.querySelector(`[data-fach="${k.fach}"]`);
      if (fach === k.fach) {
        richtigEl.classList.add('blinken'); await warte(450); richtigEl.classList.remove('blinken');
      } else {
        const el = this.elFaecher.querySelector(`[data-fach="${fach}"]`);
        el.classList.add('falsch'); richtigEl.classList.add('blinken');
        this.ctx.fehler(`Nein – richtig wäre: ${this.sd.faecher.find(f => f.id === k.fach).name}`);
        if (this.ctx.pausiert) return; // verloren
        await warte(1400); el.classList.remove('falsch'); richtigEl.classList.remove('blinken');
      }
      if (this.weg) return;
      this.nr++;
      if (this.nr < this.karten.length) return this.naechste();
      this.runde++;
      if (this.runde >= this.sd.durchgaenge.length) { this.phase = 'fertig'; this.ctx.fertig(); return; }
      this.ctx.meldung('Nächster Durchgang', 1200);
      await warte(900); if (!this.weg) this.zeigen();
    }
    get kannTipp2() { return this.phase === 'fragen' && !this.sperre && !!this.karten[this.nr]; }
    tipp2() { if (this.kannTipp2) this.zuordnen(this.karten[this.nr].fach, true); }
    stopp() { this.weg = true; clearInterval(this.uhr); }
  }

  // ---------- Form C: Suchbild ----------
  // sd: ziele [{id, name, gruppe?, x, y, r | flaechen [{x, y, w, h}], befund?}], gruppen [{id, name}]?, stoerer [{name, x, y, r}]?,
  //     freiflaechen [{x, y, w, h}]? (dort kostet ein Fehltipp nichts), seitenverhaeltnis (Breite/Höhe, Standard 9/16)
  class Suchbild {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.gefunden = new Set();
      // Ausschnitt {x, y, w, h} in % des Bildes: nur dieser Teil wird gezeigt (größer, z. B. der Tisch mit dem Besteck).
      this.bildAr = sd.seitenverhaeltnis || 9 / 16;
      this.a = sd.ausschnitt || { x: 0, y: 0, w: 100, h: 100 };
      this.ar = this.bildAr * this.a.w / this.a.h;
      this.elListe = $('div', { class: 'such-liste' });
      this.elBefund = $('div', { class: 'such-befund', role: 'status' });
      const a = this.a, pos = (o, g) => g >= 100 ? 0 : o / (100 - g) * 100;
      this.elBild = $('div', { class: 'such-bild', style: `background-image:url('${sd.bild || ctx.bild}');background-size:${10000 / a.w}% ${10000 / a.h}%;background-position:${pos(a.x, a.w)}% ${pos(a.y, a.h)}%` });
      this.elRahmen = $('div', { class: 'such-rahmen' }, this.elBild);
      feld.append(this.elListe, this.elRahmen, this.elBefund);
      this.elBild.addEventListener('pointerdown', e => this.tippen(e));
      this.passen = () => {
        const w = this.elRahmen.clientWidth, h = this.elRahmen.clientHeight;
        const b = Math.min(w, h * this.ar);
        this.elBild.style.width = b + 'px'; this.elBild.style.height = (b / this.ar) + 'px';
      };
      window.addEventListener('resize', this.passen);
      requestAnimationFrame(this.passen);
      this.zeichneListe();
    }
    zeichneListe() {
      const gr = this.sd.gruppen;
      if (gr) this.elListe.replaceChildren(...gr.map(g => {
        const alle = this.sd.ziele.filter(z => z.gruppe === g.id), n = alle.filter(z => this.gefunden.has(z.id)).length;
        return $('span', { class: 'such-chip' + (n === alle.length ? ' fertig' : ''), text: `${g.name} ${n}/${alle.length}` });
      }));
      else this.elListe.replaceChildren(...this.sd.ziele.map(z =>
        $('span', { class: 'such-chip' + (this.gefunden.has(z.id) ? ' fertig' : ''), text: (this.gefunden.has(z.id) ? '✓ ' : '') + z.name })));
    }
    // Abstand eines Tipps zu einem Ziel/Störer in % der Bildbreite (0 = mitten in der Fläche).
    // flaechen [{x, y, w, h}] (Rechtecke in Bild-%) umranden ganze Gegenstände; sonst Kreis um x, y mit Radius r.
    abstand(o, px, py) {
      if (o.flaechen && o.flaechen.length) return Math.min(...o.flaechen.map(f => {
        const dx = Math.max(f.x - px, 0, px - (f.x + f.w)), dy = Math.max(f.y - py, 0, py - (f.y + f.h));
        return Math.hypot(dx, dy / this.bildAr);
      }));
      return Math.max(0, Math.hypot(px - o.x, (py - o.y) / this.bildAr) - o.r);
    }
    tippen(e) {
      if (this.ctx.pausiert || this.fertig) return;
      const r = this.elBild.getBoundingClientRect();
      const a = this.a; // Tipp in Bild-% umrechnen
      const px = a.x + (e.clientX - r.left) / r.width * a.w, py = a.y + (e.clientY - r.top) / r.height * a.h;
      // Fingerspielraum: etwa 14 Bildschirmpunkte rund um jede Fläche zählen mit (in % der Bildbreite).
      const tol = (this.sd.toleranz ?? 14) / r.width * a.w; // Level können ihn verkleinern (toleranz in Punkten)
      const d = o => this.abstand(o, px, py);
      const mitte = o => Math.hypot(px - o.x, (py - o.y) / this.bildAr);
      const offen = this.sd.ziele.filter(z => !this.gefunden.has(z.id) && d(z) <= tol)
        .sort((p, q) => d(p) - d(q) || mitte(p) - mitte(q));
      if (offen[0]) return this.finden(offen[0]);
      if (this.sd.ziele.some(z => this.gefunden.has(z.id) && d(z) <= tol)) return; // schon gefunden
      const st = (this.sd.stoerer || []).filter(s => d(s) <= 0).sort((p, q) => mitte(p) - mitte(q))[0];
      const frei = !st && (this.sd.freiflaechen || []).some(f => px >= f.x && px <= f.x + f.w && py >= f.y && py <= f.y + f.h);
      this.markieren(px, py, 'fehl');
      if (frei) { $(this.elBefund, { text: this.sd.freiText || 'Hier ist nichts Besonderes.' }); return; }
      if (this.sperreBis && performance.now() < this.sperreBis) return; // Doppeltipp nicht doppelt bestrafen
      this.sperreBis = performance.now() + 600;
      this.ctx.fehler(st ? `Das ist ${st.name}.` : (this.sd.fehlText || 'Daneben.'));
    }
    markieren(x, y, art) {
      const a = this.a, m = $('div', { class: 'such-marke ' + art, style: `left:${(x - a.x) / a.w * 100}%;top:${(y - a.y) / a.h * 100}%` });
      this.elBild.append(m);
      if (art === 'fehl') setTimeout(() => m.remove(), 700);
    }
    umranden(z) { // gefundenen Gegenstand sichtbar umrahmen
      const a = this.a;
      for (const f of z.flaechen) this.elBild.append($('div', { class: 'such-flaeche', style:
        `left:${(f.x - a.x) / a.w * 100}%;top:${(f.y - a.y) / a.h * 100}%;width:${f.w / a.w * 100}%;height:${f.h / a.h * 100}%` }));
    }
    finden(z) {
      this.gefunden.add(z.id);
      if (z.flaechen && z.flaechen.length) this.umranden(z); else this.markieren(z.x, z.y, 'fund');
      $(this.elBefund, { text: z.befund ? `${z.name}: ${z.befund}` : `Gefunden: ${z.name}` });
      this.zeichneListe();
      if (this.gefunden.size === this.sd.ziele.length) { this.fertig = true; setTimeout(() => this.ctx.fertig(), z.befund ? 1800 : 700); }
    }
    get kannTipp2() { return !this.fertig; }
    tipp2() { const z = this.sd.ziele.find(x => !this.gefunden.has(x.id)); if (z) this.finden(z); }
    stopp() { window.removeEventListener('resize', this.passen); }
  }

  Spiel.mechaniken['abfolge'] = Abfolge;
  Spiel.mechaniken['blitzbild'] = Blitzbild;
  Spiel.mechaniken['suchbild'] = Suchbild;
})();
