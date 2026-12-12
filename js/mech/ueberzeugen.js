/* Mechanik 7 Überzeugen – Wortduell (mechaniken-v0.1, Abschn. 7).
   Eine Runde: Einwand → 3 Antwortkarten (eine aus dem Buch). Falsch = Fassungspunkt, danach kommt die Buchantwort.
   Eine Karte mit "rechnung" ist gesperrt, bis die Rechenkette am Zahlenrad gelöst ist. */
(function () {
  'use strict';
  const { $, warte } = Spiel.hilfen;

  class Ueberzeugen {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.runde = 0; this.wert = 0;
      this.elLeiste = $('div', { class: 'duell-leiste' });
      this.elBlase = $('div', { class: 'blase', role: 'status' });
      this.elKarten = $('div', { class: 'duell-karten' });
      feld.append(this.elLeiste, this.elBlase, this.elKarten);
      this.zeichneLeiste();
      this.starteRunde();
    }
    zeichneLeiste() {
      const st = this.sd.stufen, max = this.sd.runden.length;
      const idx = Math.round(this.wert / max * (st.length - 1));
      this.elLeiste.replaceChildren(
        $('div', { class: 'duell-titel', text: this.sd.anzeige || 'Überzeugung' }),
        $('div', { class: 'stufen' }, st.map((n, i) => $('span', { class: i === idx ? 'aktiv' : '', text: (i === st.length - 1 ? '⚓ ' : '') + n }))),
        $('div', { class: 'balken' }, $('div', { style: `width:${this.wert / max * 100}%` })));
    }
    starteRunde() {
      const r = this.sd.runden[this.runde];
      this.gesperrt = !!r.rechnung; this.gespielt = false;
      this.elBlase.replaceChildren($('b', { text: this.sd.gegenueber + ': ' }), $('span', { text: `„${r.einwand}“` }));
      this.karten = this.ctx.mischen(r.karten);
      this.zeigeKarten();
    }
    zeigeKarten() {
      this.elKarten.replaceChildren(...this.karten.map(k => {
        const zu = k.richtig && this.gesperrt;
        const el = $('button', { class: 'karte antwort' + (zu ? ' gesperrt' : ''), text: (zu ? '🔒 ' : '') + k.text + (zu ? ' (erst berechnen)' : '') });
        el.addEventListener('click', () => zu ? this.rechnen() : this.spielen(k));
        let y0 = null; // nach oben wischen = ausspielen
        el.addEventListener('pointerdown', e => { y0 = e.clientY; });
        el.addEventListener('pointerup', e => { if (y0 != null && y0 - e.clientY > 50 && !zu) { e.preventDefault(); this.spielen(k); } y0 = null; });
        return el;
      }));
    }
    rechnen() {
      if (this.ctx.pausiert) return;
      const kette = this.sd.runden[this.runde].rechnung; let i = 0;
      const box = $('div', { class: 'rechnung' });
      this.elKarten.replaceChildren(box);
      const naechste = () => {
        if (i >= kette.length) { this.gesperrt = false; this.ctx.meldung('Beweiskarte freigeschaltet'); this.zeigeKarten(); return; }
        box.replaceChildren($('div', { class: 'hinweis-klein', text: `Rechnung ${i + 1}/${kette.length}` }));
        const sub = Object.create(this.ctx);
        sub.fertig = () => { i++; naechste(); };
        sub.bonus = false;
        this.rad = new Spiel.mechaniken.zahlenrad(box, kette[i], sub);
      };
      naechste();
    }
    async spielen(k) {
      if (this.ctx.pausiert || this.gespielt) return;
      this.gespielt = true; this.rad = null;
      const r = this.sd.runden[this.runde], richtig = r.karten.find(x => x.richtig);
      this.elKarten.replaceChildren();
      if (k.richtig) {
        this.wert++; this.zeichneLeiste();
        this.elBlase.replaceChildren($('b', { text: 'Arronax: ' }), $('span', { text: `„${k.text}“` }));
      } else {
        this.wert = Math.max(0, this.wert - 1); this.zeichneLeiste();
        this.elBlase.replaceChildren($('b', { text: this.sd.gegenueber + ': ' }), $('span', { text: k.reaktion || this.sd.reaktion || '…' }));
        this.ctx.fehler();
        if (this.ctx.pausiert) return;
        await warte(1600);
        this.elBlase.replaceChildren($('b', { text: 'Arronax (wie im Buch): ' }), $('span', { text: `„${richtig.text}“` }));
      }
      await warte(1800);
      if (r.antwort) { this.elBlase.replaceChildren($('b', { text: this.sd.gegenueber + ': ' }), $('span', { text: `„${r.antwort}“` })); await warte(1800); }
      if (this.ctx.pausiert) return;
      this.runde++;
      if (this.runde < this.sd.runden.length) this.starteRunde();
      else this.ctx.fertig();
    }
    get kannTipp2() { return !this.gespielt; }
    tipp2() {
      if (this.rad) { this.rad.tipp2(); return; } // in der Rechnung: eine Ziffer richtig stellen
      const r = this.sd.runden[this.runde]; this.gesperrt = false;
      this.spielen(r.karten.find(x => x.richtig));
    }
  }

  Spiel.mechaniken['ueberzeugen'] = Ueberzeugen;
})();
