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
      this.elRaster = $('div', { class: 'kurs', style: `grid-template-columns:repeat(${this.w},1fr);aspect-ratio:${this.w}/${this.h}` });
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
        $('div', {}, 'Sperrzonen: ', sd.sperren.map(s => $('span', { class: 'ls', text: `${s.kurz} ${s.name}` }))));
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
    tipp2() { // Weg bis zum nächsten Wegpunkt legen
      const w = this.weg(this.ende, this.sd.wegpunkte[this.ziel]);
      if (w) for (const c of w.slice(1)) this.schritt(c);
    }
    stopp() { this.abbrechen && this.abbrechen(); }
  }

  Spiel.mechaniken['kurs'] = Kurs;
})();
