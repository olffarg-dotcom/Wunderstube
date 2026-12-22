/* Mechanik 10 Zahlenlogik – Zahlenrad (mechaniken-v0.1, Abschn. 10).
   Pflichtschritt: Fehlversuch kostet einen Fassungspunkt. Bonusschritt (bonus: true): kostet nichts, bringt Perlen, auslassbar. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;

  class Zahlenrad {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx;
      this.stellen = sd.stellen || String(sd.loesung).length;
      this.ziffern = new Array(this.stellen).fill(0);
      this.elZiffern = [];
      const raeder = $('div', { class: 'raeder' });
      for (let i = 0; i < this.stellen; i++) {
        const z = $('div', { class: 'ziffer', 'aria-live': 'polite', text: '0' });
        this.elZiffern.push(z);
        raeder.append($('div', { class: 'rad' },
          $('button', { 'aria-label': `Stelle ${i + 1} höher`, text: '▲', onclick: () => this.drehen(i, 1) }), z,
          $('button', { 'aria-label': `Stelle ${i + 1} niedriger`, text: '▼', onclick: () => this.drehen(i, -1) })));
      }
      this.elMeldung = $('div', { class: 'rad-meldung', role: 'status' });
      const knoepfe = $('div', { class: 'knopfreihe' },
        sd.bonus ? $('button', { text: 'Bonus auslassen', onclick: () => ctx.auslassen() }) : null,
        $('button', { class: 'haupt', text: 'Prüfen', onclick: () => this.pruefen() }));
      feld.append($('div', { class: 'rad-aufgabe' },
        sd.frage ? $('p', { text: sd.frage }) : null,
        $('div', { class: 'rad-zeile' }, $('span', { text: sd.vorText || '' }), raeder, $('span', { text: sd.nachText || '' })),
        this.elMeldung, knoepfe));
    }
    get wert() { return Number(this.ziffern.join('')); }
    drehen(i, d) {
      if (this.ctx.pausiert || this.fertig) return;
      this.ziffern[i] = (this.ziffern[i] + d + 10) % 10;
      this.elZiffern[i].textContent = this.ziffern[i];
      this.elMeldung.textContent = '';
    }
    pruefen() {
      if (this.ctx.pausiert || this.fertig) return;
      const tol = this.sd.toleranz || 0;
      if (Math.abs(this.wert - this.sd.loesung) <= tol) {
        this.fertig = true; this.elMeldung.textContent = 'Richtig.';
        if (this.sd.bonus) this.ctx.perle(this.sd.perlen || 1, `Richtig gerechnet! +${this.sd.perlen || 1} Perle`);
        setTimeout(() => this.ctx.fertig(), 600);
      } else {
        const t = this.wert > this.sd.loesung ? 'Zu hoch.' : 'Zu niedrig.';
        this.elMeldung.textContent = t;
        this.ctx.fehler(this.sd.bonus ? null : t);
      }
    }
    get kannTipp2() { return !this.fertig && this.ziffern.join('') !== String(this.sd.loesung).padStart(this.stellen, '0'); }
    tipp2() { // erste falsche Stelle richtig stellen
      const soll = String(this.sd.loesung).padStart(this.stellen, '0');
      const i = this.ziffern.findIndex((z, k) => String(z) !== soll[k]);
      if (i < 0) return;
      this.ziffern[i] = Number(soll[i]); this.elZiffern[i].textContent = soll[i];
    }
  }

  Spiel.mechaniken['zahlenrad'] = Zahlenrad;
})();
