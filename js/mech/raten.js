/* Mechaniken für den Poe-Band:
   "auswahl"    – Wahl mit Wertung (eine richtige Antwort); optional erst ein Merktext, der nach merkMs verschwindet.
   "entziffern" – Geheimschrift schrittweise lösen (Goldkäfer): Zeichen antippen = zählen; je Schritt ein Wort wählen,
                  die neuen Buchstaben werden in die Schrift eingesetzt; am Ende Schlüssel, Klartext und Übersetzung. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;

  class Auswahl {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.feld = feld; this.weg = new Set();
      this.optionen = ctx.mischen(sd.optionen);
      this.box = $('div', { class: 'rad-aufgabe auswahl' });
      feld.append(this.box);
      if (sd.merktext) this.merken(); else this.fragen();
    }
    merken() {
      if (this.ctx.ruhig) { // Ruhige Fahrt: kein Zeitdruck, der Text bleibt, bis man weitertippt (Florian 18.12.2026)
        this.box.replaceChildren($('p', { class: 'merktext', text: this.sd.merktext }),
          $('button', { class: 'haupt', text: 'Ich habe es mir gemerkt', onclick: () => this.fragen() }));
        return;
      }
      let rest = Math.ceil((this.sd.merkMs || 8000) / 1000);
      const uhr = $('div', { class: 'hinweis-klein', text: `Noch ${rest} s` });
      this.box.replaceChildren($('p', { class: 'merktext', text: this.sd.merktext }), uhr,
        $('button', { text: 'Ich habe es mir gemerkt', onclick: () => this.fragen() }));
      this.uhr = setInterval(() => {
        if (this.ctx.pausiert) return;
        if (--rest <= 0) this.fragen(); else uhr.textContent = `Noch ${rest} s`;
      }, 1000);
    }
    fragen() {
      clearInterval(this.uhr); this.fertigGefragt = true;
      this.box.replaceChildren($('p', { text: this.sd.frage }),
        ...this.optionen.map(o => $('button', { class: 'option' + (this.weg.has(o) ? ' weg' : ''), disabled: this.weg.has(o) || null, text: o.text,
          onclick: () => this.waehlen(o) })));
    }
    waehlen(o) {
      if (this.ctx.pausiert || this.erledigt) return;
      this.ctx.zug();
      if (o.richtig) {
        this.erledigt = true;
        this.box.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.textContent === o.text) b.classList.add('richtig'); });
        setTimeout(() => this.ctx.fertig(), 700);
      } else {
        this.weg.add(o); this.fragen();
        this.ctx.fehler('Das stimmt nicht.');
      }
    }
    get kannTipp2() { return !this.erledigt && this.optionen.some(o => !o.richtig && !this.weg.has(o)); }
    tipp2() { // eine falsche Antwort streichen
      const f = this.optionen.find(o => !o.richtig && !this.weg.has(o));
      if (f) this.weg.add(f);
      if (this.fertigGefragt) this.fragen(); else this.ctx.meldung('Eine falsche Antwort ist schon gestrichen.');
    }
    stopp() { clearInterval(this.uhr); }
  }

  // Zeichen der Geheimschrift: "II" (Etzels Zeichen für Poes ¶) ist ein einziges Zeichen.
  const zeichen = s => s.match(/II|./gu) || [];
  // $ blendet † aus (Kennzeichnung „ohne Buchgrundlage“) – in der Geheimschrift ist † aber ein Zeichen, daher Text roh setzen.
  const roh = (tag, attrs, text) => { const el = $(tag, attrs); el.textContent = text; return el; };

  class Entziffern {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.nr = 0; this.bekannt = { ...(sd.bekannt || {}) }; // bekannt: schon vorgegebene Buchstaben
       this.weg = new Set(); this.markiert = null;
      this.folge = zeichen(sd.geheim);
      this.elSchrift = $('div', { class: 'geheimschrift', 'aria-label': 'Geheimschrift' });
      this.elZaehl = $('div', { class: 'hinweis-klein zaehlung', role: 'status', text: 'Tippe ein Zeichen an, um es zu zählen.' });
      this.elFrage = $('div', { class: 'rad-aufgabe entziffern-frage' });
      feld.append(this.elSchrift, this.elZaehl, this.elFrage);
      this.schrift(); this.frage();
    }
    anzahl(z) { return this.folge.filter(x => x === z).length; }
    schrift() {
      const kasten = z => {
        const b = this.bekannt[z];
        return roh('span', { class: 'gz' + (b ? ' bekannt' : '') + (this.markiert === z ? ' markiert' : ''),
          onclick: () => { this.markiert = this.markiert === z ? null : z; this.schrift();
            this.elZaehl.textContent = this.markiert ? `Zeichen ${z}${b ? ' (= ' + b + ')' : ''}: ${this.anzahl(z)}-mal` : 'Tippe ein Zeichen an, um es zu zählen.'; } }, b || z);
      };
      // Mit Leerzeichen: jedes Wort bleibt beim Umbruch zusammen
      const worte = this.sd.geheim.split(' ');
      this.elSchrift.replaceChildren(...(worte.length > 1 ? worte.map(w => $('span', { class: 'gz-wort' }, zeichen(w).map(kasten))) : this.folge.map(kasten)));
    }
    gruppe(s) { // ein Ausschnitt der Schrift mit schon bekannten Buchstaben
      return $('div', { class: 'geheim-gruppe' }, ...zeichen(s).map(z => z === ' ' ? roh('span', {}, '\u2003') : roh('span', { class: 'gz' + (this.bekannt[z] ? ' bekannt' : '') }, this.bekannt[z] || z)));
    }
    frage() {
      const st = this.sd.schritte[this.nr];
      if (!st) return this.ende();
      this.elFrage.replaceChildren($('div', { class: 'hinweis-klein', text: `Schritt ${this.nr + 1} von ${this.sd.schritte.length}` }),
        roh('p', {}, st.frage), st.zeigen ? this.gruppe(st.zeigen) : null,
        $('div', { class: 'optionen' }, ...st.optionen.map((t, i) => $('button', { class: 'option', disabled: this.weg.has(i) || null, text: t, onclick: () => this.waehlen(i) }))));
    }
    waehlen(i) {
      if (this.ctx.pausiert || this.warte) return;
      const st = this.sd.schritte[this.nr];
      this.ctx.zug();
      if (i !== st.richtig) { this.weg.add(i); this.frage(); this.ctx.fehler('Das passt nicht an allen Stellen.'); return; }
      Object.assign(this.bekannt, st.neu || {});
      this.weg = new Set(); this.schrift(); this.warte = true;
      this.elFrage.replaceChildren(roh('p', { class: 'richtig' }, '✓ ' + st.erklaerung),
        $('button', { class: 'haupt', text: 'Weiter', onclick: () => { this.warte = false; this.nr++; this.frage(); } }));
    }
    ende() {
      // Die übrigen Zeichen findet Legrand ebenso – jetzt ist alles lesbar.
      const rest = Object.keys(this.sd.schluessel || {}).some(z => !this.bekannt[z]);
      Object.assign(this.bekannt, this.sd.schluessel || {});
      this.markiert = null; this.schrift();
      const tabelle = $('div', { class: 'schluessel' }, ...Object.entries(this.sd.schluessel || {}).sort((a, b) => a[1].localeCompare(b[1]))
        .map(([z, b]) => $('span', {}, roh('b', {}, z), ' = ' + b)));
      this.elZaehl.textContent = rest ? 'Die übrigen Zeichen ergeben sich ebenso.' : 'Jetzt sind alle Zeichen bekannt.';
      this.elFrage.replaceChildren($('p', { text: 'Der Schlüssel:' }), tabelle,
        $('p', { class: 'klartext', text: this.sd.klartext }), ...(this.sd.deutsch ? [$('p', { class: 'deutsch', text: '„' + this.sd.deutsch + '“' })] : []),
        $('button', { class: 'haupt', text: 'Weiter', onclick: () => this.ctx.fertig() }));
    }
    get kannTipp2() { const st = this.sd.schritte[this.nr]; return !!st && !this.warte && st.optionen.some((_, i) => i !== st.richtig && !this.weg.has(i)); }
    tipp2() {
      const st = this.sd.schritte[this.nr]; if (!st || this.warte) return;
      const f = st.optionen.findIndex((_, i) => i !== st.richtig && !this.weg.has(i));
      if (f >= 0) { this.weg.add(f); this.frage(); }
    }
  }

  Spiel.mechaniken['auswahl'] = Auswahl;
  Spiel.mechaniken['entziffern'] = Entziffern;
})();
