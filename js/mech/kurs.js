/* Mechanik 2 Flow/Kurs – Raster-Linie durch Wegpunkte (mechaniken-v0.1, Abschn. 2).
   Kohlevorrat = Zuglimit (Felder). Sperrzone reißt die Linie ab (Fassungspunkt), zurück bis zum letzten Wegpunkt.
   Zurückziehen auf das vorige Feld nimmt den letzten Schritt zurück. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const key = (x, y) => x + ',' + y;

  class Kurs {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.w = sd.breite; this.h = sd.hoehe;
      this.sperren = new Map(sd.sperren.map(s => [key(s.x, s.y), s]));
      this.wp = new Map(sd.wegpunkte.map((p, i) => [key(p.x, p.y), i]));
      this.pfad = [{ x: sd.wegpunkte[0].x, y: sd.wegpunkte[0].y }]; this.ziel = 1;
      this.elRaster = $('div', { class: 'kurs', style: `grid-template-columns:repeat(${this.w},minmax(0,1fr));grid-template-rows:repeat(${this.h},minmax(0,1fr));aspect-ratio:${this.w}/${this.h}` });
      this.zellen = {};
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const k = key(x, y), s = this.sperren.get(k), i = this.wp.get(k);
        const z = $('div', { class: 'zelle' + (s ? ' sperre' : '') + (i != null ? ' wegpunkt' : ''), title: s ? s.name : (i != null ? sd.wegpunkte[i].name : '') },
          s ? s.kurz : (i != null ? String(i + 1) : ''));
        this.zellen[k] = z; this.elRaster.append(z);
      }
      this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      this.svg.setAttribute('viewBox', `0 0 ${this.w} ${this.h}`); this.svg.classList.add('kurs-linie');
      this.linie = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); this.svg.append(this.linie);
      this.elRaster.append(this.svg);
      const legende = $('div', { class: 'legende' },
        $('div', {}, sd.wegpunkte.map((p, i) => $('span', { class: 'lw', text: `${i + 1} ${p.name}` }))),
        $('div', {}, 'Sperrzonen: ', [...new Map(sd.sperren.map(s => [s.kurz + s.name, s])).values()] // gleiche Sperrzone nur einmal
          .map(s => $('span', { class: 'ls', text: `${s.kurz} ${s.name}` }))));
      feld.append($('div', { class: 'kurs-rahmen' }, this.elRaster), legende);
      this.bedienen();
      this.zeichnen();
    }
    bedienen() {
      let aktiv = false;
      const zelle = e => {
        const r = this.elRaster.getBoundingClientRect();
        const x = Math.floor((e.clientX - r.left) / r.width * this.w), y = Math.floor((e.clientY - r.top) / r.height * this.h);
        return x >= 0 && y >= 0 && x < this.w && y < this.h ? { x, y } : null;
      };
      this.elRaster.addEventListener('pointerdown', e => { aktiv = true; try { this.elRaster.setPointerCapture(e.pointerId); } catch (_) {} const c = zelle(e); if (c) this.schritt(c); });
      this.elRaster.addEventListener('pointermove', e => { if (!aktiv) return; const c = zelle(e); if (c) this.schritt(c); });
      const aus = () => { aktiv = false; };
      this.elRaster.addEventListener('pointerup', aus); this.elRaster.addEventListener('pointercancel', aus);
      this.abbrechen = () => { aktiv = false; };
    }
    get ende() { return this.pfad[this.pfad.length - 1]; }
    schritt(c) {
      if (this.ctx.pausiert || this.ziel >= this.sd.wegpunkte.length) return;
      const e = this.ende, k = key(c.x, c.y);
      if (c.x === e.x && c.y === e.y) return;
      const vor = this.pfad[this.pfad.length - 2];
      if (vor && vor.x === c.x && vor.y === c.y) { // zurücknehmen
        const wi = this.wp.get(key(e.x, e.y)); if (wi != null && wi === this.ziel - 1) this.ziel--;
        this.pfad.pop(); this.zeichnen(); return;
      }
      if (Math.abs(c.x - e.x) + Math.abs(c.y - e.y) !== 1) return; // nur Nachbarfelder
      if (this.pfad.some(p => p.x === c.x && p.y === c.y)) return; // Linie darf sich nicht kreuzen
      const s = this.sperren.get(k);
      if (s) { this.reissen(s); return; }
      const wi = this.wp.get(k);
      if (wi != null && wi !== this.ziel) { if (wi > this.ziel) this.ctx.meldung(`Zuerst: ${this.sd.wegpunkte[this.ziel].name}`); return; }
      this.pfad.push(c);
      if (wi === this.ziel) { this.ziel++; this.ctx.meldung(`${this.sd.wegpunkte[wi].name} erreicht`, 1000); }
      this.zeichnen();
      if (this.ziel >= this.sd.wegpunkte.length) { this.abbrechen(); setTimeout(() => this.ctx.fertig(), 600); }
    }
    reissen(s) {
      this.abbrechen();
      const letzter = this.sd.wegpunkte[this.ziel - 1];
      const i = this.pfad.findIndex(p => p.x === letzter.x && p.y === letzter.y);
      this.pfad = this.pfad.slice(0, i + 1);
      this.zeichnen();
      this.zellen[key(s.x, s.y)].classList.add('blitz'); setTimeout(() => this.zellen[key(s.x, s.y)].classList.remove('blitz'), 500);
      this.ctx.fehler(`Die Linie reißt: ${s.name}`);
    }
    zeichnen() {
      this.linie.setAttribute('points', this.pfad.map(p => `${p.x + .5},${p.y + .5}`).join(' '));
      for (const z of Object.values(this.zellen)) z.classList.remove('erreicht', 'naechster');
      this.sd.wegpunkte.forEach((p, i) => {
        const z = this.zellen[key(p.x, p.y)];
        if (i < this.ziel) z.classList.add('erreicht');
        else if (i === this.ziel && this.ctx.boni.beobachtung) z.classList.add('naechster');
      });
      this.ctx.setzeZuege(this.pfad.length - 1);
    }
    weg(von, nach) { // kürzester freier Weg (Breitensuche)
      const frei = new Set(this.pfad.map(p => key(p.x, p.y)));
      const q = [[von]], gesehen = new Set([key(von.x, von.y)]);
      while (q.length) {
        const w = q.shift(), e = w[w.length - 1];
        if (e.x === nach.x && e.y === nach.y) return w;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const n = { x: e.x + dx, y: e.y + dy }, k = key(n.x, n.y);
          if (n.x < 0 || n.y < 0 || n.x >= this.w || n.y >= this.h || gesehen.has(k) || this.sperren.has(k) || frei.has(k)) continue;
          const wi = this.wp.get(k); if (wi != null && !(n.x === nach.x && n.y === nach.y)) continue;
          gesehen.add(k); q.push([...w, n]);
        }
      }
      return null;
    }
    get kannTipp2() { return this.ziel < this.sd.wegpunkte.length; }
    tipp2() { // Weg bis zum nächsten Wegpunkt legen; verbaut die eigene Linie ihn, erst so weit wie nötig zurücknehmen
      let w;
      while (!(w = this.weg(this.ende, this.sd.wegpunkte[this.ziel])) && this.pfad.length > 1) {
        const e = this.pfad.pop(), wi = this.wp.get(key(e.x, e.y)); if (wi != null && wi === this.ziel - 1) this.ziel--;
      }
      if (w) for (const c of w.slice(1)) this.schritt(c);
    }
    stopp() { this.abbrechen && this.abbrechen(); }
  }

  // ---------- Weichen-Kurs (Rohrleitungs-Rätsel) ----------
  // Jedes Feld trägt ein Kursstück (gerade/Kurve). Antippen dreht es um 90°. Der Kurs fließt vom ersten Wegpunkt
  // durch die verbundenen Stücke. „Volle Fahrt!“ prüft: Kurs bis zum Ziel, alle Wegpunkte in Buchreihenfolge, keine Sperrzone.
  // Ein falscher Start kostet einen Fassungspunkt. Zuglimit = nötige Drehungen + Puffer. Zufall ist fest (Samen), damit jeder Lauf gleich schwer ist.
  const RICHT = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // N O S W
  const BASIS = { gerade: [0, 2], kurve: [0, 1], ende: [0] };
  class WeichenKurs {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.w = sd.breite; this.h = sd.hoehe;
      this.sperren = new Map(sd.sperren.map(s => [key(s.x, s.y), s]));
      this.wp = new Map(sd.wegpunkte.map((p, i) => [key(p.x, p.y), i]));
      let samen = sd.samen || 7; const zufall = () => (samen = (samen * 16807) % 2147483647) / 2147483647;
      this.loesung = this.loesungsweg();
      this.kacheln = {};
      const aufWeg = new Map(this.loesung.map((c, i) => [key(c.x, c.y), i]));
      let noetig = 0;
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const k = key(x, y); if (this.sperren.has(k)) continue;
        const i = aufWeg.get(k);
        if (i == null) { this.kacheln[k] = { typ: zufall() < .5 ? 'gerade' : 'kurve', rot: Math.floor(zufall() * 4) }; continue; }
        const offen = [];
        if (i > 0) offen.push(this.richtung(this.loesung[i], this.loesung[i - 1]));
        if (i < this.loesung.length - 1) offen.push(this.richtung(this.loesung[i], this.loesung[i + 1]));
        const typ = offen.length === 1 ? 'ende' : ((offen[0] + 2) % 4 === offen[1] ? 'gerade' : 'kurve');
        const soll = this.sollRot(typ, offen), fest = i === 0 || i === this.loesung.length - 1;
        let rot = soll;
        if (!fest) { rot = (soll + 1 + Math.floor(zufall() * 3)) % 4; noetig += typ === 'gerade' ? (rot - soll + 4) % 2 : (soll - rot + 4) % 4; }
        this.kacheln[k] = { typ, rot, soll, fest };
      }
      ctx.setzeZuglimit && ctx.setzeZuglimit(noetig + (sd.zuglimitPuffer || 0));
      this.elRaster = $('div', { class: 'kurs weichenkurs', style: `grid-template-columns:repeat(${this.w},minmax(0,1fr));grid-template-rows:repeat(${this.h},minmax(0,1fr));aspect-ratio:${this.w}/${this.h}` });
      this.zellen = {};
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        const k = key(x, y), s = this.sperren.get(k), wi = this.wp.get(k);
        const z = $('div', { class: 'zelle' + (s ? ' sperre' : '') + (wi != null ? ' wp' : ''), title: s ? s.name : (wi != null ? this.sd.wegpunkte[wi].name : '') });
        if (s) z.textContent = s.kurz;
        else {
          z.innerHTML = '<svg viewBox="0 0 10 10" class="stueck"><path/></svg>';
          if (wi != null) z.append($('span', { class: 'wp-nr', text: String(wi + 1) }));
          z.addEventListener('click', () => this.drehen(k));
        }
        this.zellen[k] = z; this.elRaster.append(z);
      }
      const legende = $('div', { class: 'legende' },
        $('div', {}, sd.wegpunkte.map((p, i) => $('span', { class: 'lw', text: `${i + 1} ${p.name}` }))),
        $('div', {}, 'Sperrzonen: ', [...new Map(sd.sperren.map(s => [s.kurz + s.name, s])).values()] // gleiche Sperrzone nur einmal
          .map(s => $('span', { class: 'ls', text: `${s.kurz} ${s.name}` }))));
      this.elFahrt = $('button', { class: 'haupt', text: 'Volle Fahrt!', onclick: () => this.fahrt() });
      feld.append($('div', { class: 'kurs-rahmen' }, this.elRaster), legende, this.elFahrt);
      this.zeichnen();
    }
    richtung(a, b) { return RICHT.findIndex(([dx, dy]) => a.x + dx === b.x && a.y + dy === b.y); }
    sollRot(typ, offen) {
      if (typ === 'ende') return offen[0];
      if (typ === 'gerade') return offen[0] % 2;
      const [a, b] = offen; return (b - a + 4) % 4 === 1 ? a : b;
    }
    oeffnungen(t) { return BASIS[t.typ].map(d => (d + t.rot) % 4); }
    loesungsweg() { // kürzeste Wege zwischen den Wegpunkten, ohne Sperren und ohne sich zu kreuzen
      const pfad = [this.sd.wegpunkte[0]], belegt = new Set([key(pfad[0].x, pfad[0].y)]);
      for (const ziel of this.sd.wegpunkte.slice(1)) {
        const von = pfad[pfad.length - 1], q = [[von]], gesehen = new Set([key(von.x, von.y)]); let weg = null;
        while (q.length && !weg) {
          const w = q.shift(), e = w[w.length - 1];
          if (e.x === ziel.x && e.y === ziel.y) { weg = w; break; }
          for (const [dx, dy] of RICHT) {
            const n = { x: e.x + dx, y: e.y + dy }, k = key(n.x, n.y);
            if (n.x < 0 || n.y < 0 || n.x >= this.w || n.y >= this.h || gesehen.has(k) || this.sperren.has(k) || belegt.has(k)) continue;
            const wi = this.wp.get(k); if (wi != null && !(n.x === ziel.x && n.y === ziel.y)) continue;
            gesehen.add(k); q.push([...w, n]);
          }
        }
        if (!weg) throw new Error('Kein Weg zu ' + ziel.name);
        for (const c of weg.slice(1)) { pfad.push(c); belegt.add(key(c.x, c.y)); }
      }
      return pfad.map(c => ({ x: c.x, y: c.y }));
    }
    fluss() { // folgt dem Kurs vom Start; liefert Felder und Abbruchgrund
      const start = this.sd.wegpunkte[0], felder = [key(start.x, start.y)];
      let c = { x: start.x, y: start.y }, d = this.oeffnungen(this.kacheln[felder[0]])[0];
      for (let n = 0; n < this.w * this.h; n++) {
        const nx = c.x + RICHT[d][0], ny = c.y + RICHT[d][1], k = key(nx, ny);
        if (nx < 0 || ny < 0 || nx >= this.w || ny >= this.h) return { felder, grund: 'Der Kurs läuft aus der Karte.' };
        const s = this.sperren.get(k); if (s) return { felder, grund: `Der Kurs führt in die Sperrzone: ${s.name}.`, sperre: k };
        if (felder.includes(k)) return { felder, grund: 'Der Kurs kreuzt sich selbst.' };
        const t = this.kacheln[k], o = this.oeffnungen(t), zurueck = (d + 2) % 4;
        if (!o.includes(zurueck)) return { felder, grund: 'Hier bricht der Kurs ab.', bruch: k };
        felder.push(k); c = { x: nx, y: ny };
        const weiter = o.filter(x => x !== zurueck);
        if (!weiter.length) return { felder, ziel: t.typ === 'ende' && k === key(...this.zielXY()) };
        d = weiter[0];
      }
      return { felder, grund: 'Der Kurs dreht sich im Kreis.' };
    }
    zielXY() { const z = this.sd.wegpunkte[this.sd.wegpunkte.length - 1]; return [z.x, z.y]; }
    drehen(k) {
      const t = this.kacheln[k];
      if (this.ctx.pausiert || this.fertig || t.fest) return;
      t.rot = (t.rot + 1) % 4; this.ctx.zug(); this.zeichnen();
    }
    zeichnen(markiert) {
      const f = this.fluss(), imFluss = new Set(f.felder);
      for (const [k, t] of Object.entries(this.kacheln)) {
        const z = this.zellen[k], p = z.querySelector('path');
        p.setAttribute('d', BASIS[t.typ].map(d => `M5 5L${5 + RICHT[d][0] * 5} ${5 + RICHT[d][1] * 5}`).join('') + (t.typ === 'ende' ? 'M5 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0' : ''));
        z.querySelector('svg').style.transform = `rotate(${t.rot * 90}deg)`;
        z.classList.toggle('fliesst', imFluss.has(k)); z.classList.toggle('fest', !!t.fest);
        z.classList.toggle('bruch', markiert === k);
      }
      return f;
    }
    fahrt() {
      if (this.ctx.pausiert || this.fertig) return;
      const f = this.fluss();
      const reihe = f.felder.map(k => this.wp.get(k)).filter(i => i != null);
      const alle = reihe.length === this.sd.wegpunkte.length && reihe.every((v, i) => v === i);
      if (f.ziel && alle) { this.fertig = true; this.elFahrt.disabled = true; this.ctx.meldung('Volle Fahrt voraus!'); setTimeout(() => this.ctx.fertig(), 900); return; }
      let grund = f.grund;
      if (f.ziel && !alle) { const fehlt = this.sd.wegpunkte.find((p, i) => reihe[i] !== i); grund = `Der Kurs lässt aus: ${fehlt.name}.`; }
      const k = f.sperre || f.bruch;
      if (k) { this.zeichnen(k); setTimeout(() => this.zeichnen(), 900); }
      this.ctx.fehler(grund);
    }
    get kannTipp2() { return !this.fertig && this.loesung.some(c => { const t = this.kacheln[key(c.x, c.y)]; return t.typ === 'gerade' ? t.rot % 2 !== t.soll % 2 : t.rot !== t.soll; }); }
    tipp2() { // ein falsch gedrehtes Stück des Lösungswegs richtig stellen
      for (const c of this.loesung) {
        const k = key(c.x, c.y), t = this.kacheln[k];
        const ok = t.typ === 'gerade' ? t.rot % 2 === t.soll % 2 : t.rot === t.soll;
        if (!ok) { t.rot = t.soll; this.zeichnen(); return; }
      }
    }
  }

  Spiel.mechaniken['kurs'] = Kurs;
  Spiel.mechaniken['weichenkurs'] = WeichenKurs;
})();
