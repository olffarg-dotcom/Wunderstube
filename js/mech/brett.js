/* Mechanik 1 Sortieren – Form B Indizienbrett; dazu "wahl": kurze Wahl ohne Wertung (mechaniken-v0.1, Abschn. 1 und 12). */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;

  class Indizienbrett {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx;
      this.hand = ctx.mischen(sd.karten); this.gewaehlt = null; this.gelegt = new Map(); // tafelId -> [karten]
      this.elTafeln = $('div', { class: 'tafeln' });
      this.tafeln = {};
      for (const t of sd.tafeln) {
        const el = $('div', { class: 'tafel', 'data-tafel': t.id, role: 'button', tabindex: '0', 'aria-label': `Hypothese ${t.name}`,
          onclick: () => this.gewaehlt && this.legen(this.gewaehlt, t.id) });
        this.tafeln[t.id] = el; this.elTafeln.append(el);
      }
      this.elHand = $('div', { class: 'hand' });
      feld.append(this.elTafeln, this.elHand);
      this.zeichnen();
    }
    // Eine Karte darf auf jede Tafel, zu der sie passt (k.passt: [{tafel, art}]; alt: k.tafel/k.art).
    // So zählt jede sinnvolle Zuordnung, nicht nur eine. Eine Tafel ist gestrichen, sobald ein widerlegender Befund darauf liegt.
    passt(k) { return k.passt || [{ tafel: k.tafel, art: k.art }]; }
    gestrichen(tid) { return (this.gelegt.get(tid) || []).some(e => e.art === 'widerlegt'); }
    zeichnen() {
      for (const t of this.sd.tafeln) {
        const el = this.tafeln[t.id], liste = this.gelegt.get(t.id) || [];
        el.classList.toggle('gestrichen', this.gestrichen(t.id));
        el.replaceChildren($('div', { class: 'tafel-name', text: t.name + (this.gestrichen(t.id) ? ' – widerlegt' : '') }),
          ...liste.map(e => $('div', { class: 'beleg ' + e.art, text: (e.art === 'widerlegt' ? '✗ ' : '✓ ') + e.k.text })));
      }
      this.elHand.replaceChildren(...this.hand.map(k => {
        const el = $('div', { class: 'karte' + (this.gewaehlt === k ? ' gewaehlt' : ''), role: 'button', tabindex: '0', text: k.text });
        Spiel.hilfen.ziehbar(el, { zielSelektor: '.tafel', beiAblage: z => this.legen(k, z.dataset.tafel),
          beiTippen: () => { this.gewaehlt = this.gewaehlt === k ? null : k; this.zeichnen(); } });
        return el;
      }));
    }
    legen(k, tid, perTipp = false) {
      if (this.ctx.pausiert) return;
      if (!perTipp) this.ctx.zug();
      this.gewaehlt = null;
      const treffer = this.passt(k).find(p => p.tafel === tid);
      if (treffer) {
        const warGestrichen = this.gestrichen(tid);
        this.hand = this.hand.filter(x => x !== k);
        this.gelegt.set(tid, [...(this.gelegt.get(tid) || []), { k, art: treffer.art }]);
        this.zeichnen();
        const name = this.sd.tafeln.find(t => t.id === tid).name;
        if (!warGestrichen && this.gestrichen(tid)) this.ctx.meldung(`Widerlegt: ${name}`);
        else this.ctx.meldung(treffer.art === 'widerlegt' ? `✗ spricht gegen: ${name}` : `✓ spricht für: ${name}`, 1200);
        if (!this.hand.length) setTimeout(() => this.ctx.fertig(), 700);
      } else {
        this.zeichnen();
        this.ctx.fehler('Dieser Befund sagt über diese Erklärung nichts');
      }
    }
    tipp2() { const k = this.hand[0]; if (k) this.legen(k, this.passt(k)[0].tafel, true); }
  }

  class Wahl {
    constructor(feld, sd, ctx) {
      this.ctx = ctx;
      const box = $('div', { class: 'rad-aufgabe wahl' },
        sd.einblendung ? $('div', { class: 'einblendung' }, $('div', { class: 'devise', text: sd.einblendung.gross }),
          sd.einblendung.klein ? $('div', { class: 'hinweis-klein', text: sd.einblendung.klein }) : null) : null,
        $('p', { text: sd.frage }),
        sd.optionen.map(o => $('button', { text: o.text, onclick: () => {
          box.replaceChildren($('p', { class: 'hinweis-klein', text: o.text }), $('p', { text: o.folge }),
            $('button', { class: 'haupt', text: 'Weiter', onclick: () => ctx.fertig() }));
        } })),
        $('p', { class: 'hinweis-klein', text: sd.hinweis || 'Hier gibt es kein Richtig oder Falsch.' }));
      feld.append(box);
    }
  }

  Spiel.mechaniken['sortieren-b'] = Indizienbrett;
  Spiel.mechaniken['wahl'] = Wahl;
})();
