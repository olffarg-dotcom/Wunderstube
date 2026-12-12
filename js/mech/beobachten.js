/* Mechanik 9 Beobachten/Merken – Form A Abfolge (mechaniken-v0.1, Abschn. 9).
   Vorführung: Bewegungskarten leuchten nacheinander auf; danach in derselben Reihenfolge antippen.
   Falscher Tipp = Fassungspunkt, die Runde wird erneut vorgeführt. Formen B und C folgen. */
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
      feld.append(this.elStatus, this.elKarten);
      this.vorfuehren();
    }
    get laenge() { return this.sd.runden[this.runde]; }
    el(i) { return this.els[this.karten.findIndex(k => k.i === i)]; }
    async vorfuehren() {
      this.sperre = true; this.eingabe = 0;
      this.elStatus.textContent = `Durchgang ${this.runde + 1}/${this.sd.runden.length}: Sieh genau hin …`;
      this.els.forEach(e => e.classList.remove('fest'));
      await warte(700);
      for (let i = 0; i < this.laenge; i++) {
        while (this.ctx.pausiert) { if (this.weg) return; await warte(200); }
        const e = this.el(i); e.classList.add('leuchten');
        await warte(this.dauer); e.classList.remove('leuchten');
        await warte(250);
      }
      if (this.weg) return;
      this.sperre = false;
      this.elStatus.textContent = `Jetzt du: Tippe die ${this.laenge} Bewegungen in derselben Reihenfolge an.`;
    }
    tippen(i) {
      if (this.sperre || this.ctx.pausiert) return;
      if (i === this.eingabe) {
        this.el(i).classList.add('fest'); this.eingabe++;
        if (this.eingabe >= this.laenge) {
          this.runde++; this.sperre = true;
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

  Spiel.mechaniken['abfolge'] = Abfolge;
})();
