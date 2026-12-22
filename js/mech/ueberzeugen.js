/* Mechanik 7 Überzeugen – Wortduell (mechaniken-v0.1, Abschn. 7).
   Eine Runde: Einwand → 3 Antwortkarten (eine aus dem Buch). Falsch = Fassungspunkt, danach kommt die Buchantwort.
   Eine Karte mit "rechnung" ist gesperrt, bis die Rechenkette am Zahlenrad gelöst ist.
   Das Gespräch steht als Verlauf untereinander (nachlesbar); nach jeder Runde geht es erst mit „Weiter“ weiter. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;

  // Wer im Buch antwortet: Feld „sprecher“, sonst aus der Aufgabe („… wie Old Firehand“, „Wähle Drolls Beweis“),
  // sonst Arronax (20.000 Meilen) bzw. „Du“.
  function sprecher(sd, ctx) {
    if (sd.sprecher) return sd.sprecher;
    const a = String(sd.aufgabe || '').replace(/^†\s*/, ''), N = "[A-ZÄÖÜ][\\wäöüß’-]*(?: [A-ZÄÖÜ][\\wäöüß’-]*)*";
    let m = a.match(new RegExp(`wie (der |die )?(alte )?(${N})`));
    if (m) return ((m[1] || '') + (m[2] || '') + m[3]).replace(/^./, c => c.toUpperCase());
    m = a.match(/(?:^|\s)((?:Old )?[A-ZÄÖÜ][\wäöüß’-]*)s (?:Beweis|Schluss)/) || a.match(new RegExp(`was (${N}) flüstert`)) || a.match(new RegExp(`^(${N}) versucht`));
    if (m) return m[1];
    const lv = ctx && ctx.lv;
    return lv && (lv.paket === 'nautilus' || /^k\d/.test(lv.id || '')) ? 'Arronax' : 'Du';
  }

  const worte = t => new Set(String(t).toLowerCase().replace(/[^a-zäöüß ]/g, '').split(/\s+/).filter(Boolean));
  // Sagt die Antwort dasselbe wie der nächste Einwand, erscheint sie nur einmal (als nächster Einwand).
  function wieder(antwort, naechste) {
    if (!naechste) return false;
    const a = worte(antwort), b = worte(naechste.einwand); let n = 0; a.forEach(w => { if (b.has(w)) n++; });
    return n / a.size > 0.6;
  }

  class Ueberzeugen {
    constructor(feld, sd, ctx) {
      this.sd = sd; this.ctx = ctx; this.runde = 0; this.wert = 0;
      this.elLeiste = $('div', { class: 'duell-leiste' });
      this.elBlase = $('div', { class: 'blase verlauf', role: 'log', 'aria-live': 'polite' });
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
        $('div', { class: 'balken' }, $('div', { style: `width:${this.wert / max * 100}%` })),
        this.sd.festeHaltung ? $('div', { class: 'feste-haltung', text: this.sd.festeHaltung }) : '');
    }
    starteRunde() {
      const r = this.sd.runden[this.runde];
      this.gesperrt = !!r.rechnung; this.gespielt = false;
      if (this.runde > 0) this.elBlase.append($('hr', { class: 'runde-trenner' }));
      this.zitat(this.sd.gegenueber, r.einwand);
      this.karten = this.ctx.mischen(r.karten);
      this.zeigeKarten();
      this.bedenkzeit(r);
    }
    bedenkzeit(r) { // Bedenkzeit (in Ruhiger Fahrt aus): Ablauf kostet keinen Fassungspunkt, nur den dritten Stern
      clearInterval(this.uhr);
      if (!r.bedenkzeit || this.ctx.ruhig) return;
      let ms = r.bedenkzeit * 1000;
      const el = $('div', { class: 'bedenkzeit', role: 'timer' }); this.elBlase.append(el); el.scrollIntoView({ block: 'nearest' });
      const zeigen = () => { el.textContent = ms > 0 ? `Bedenkzeit ${Math.ceil(ms / 1000)} s` : 'Bedenkzeit abgelaufen'; };
      zeigen();
      this.uhr = setInterval(() => {
        if (this.ctx.pausiert) return;
        if (this.gespielt) { clearInterval(this.uhr); return; }
        ms -= 200; zeigen();
        if (ms <= 0) { clearInterval(this.uhr); this.ctx.sternVerlust('Bedenkzeit abgelaufen'); }
      }, 200);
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
    // eine Zeile im Gesprächsverlauf
    sag(wer, text, art) {
      const z = $('p', { class: 'zeile' + (art ? ' ' + art : '') }, $('b', { text: wer + ': ' }), art === 'stumm' ? $('i', { text }) : $('span', { text }));
      this.elBlase.append(z); this.elBlase.scrollTop = this.elBlase.scrollHeight;
    }
    // Rede in Anführungszeichen (schon vorhandene »…« nicht doppelt); eine Regieangabe in Klammern erscheint kursiv ohne Namen
    zitat(wer, text, art) {
      const t = String(text).replace(/^† ?/, '').replace(/ ?†$/, '');
      if (/^\(.*\)$/.test(t)) { this.elBlase.append($('p', { class: 'zeile regie' }, $('i', { text: t.slice(1, -1) }))); this.elBlase.scrollTop = this.elBlase.scrollHeight; }
      else this.sag(wer, `„${t.replace(/^[»„]([^»«„“]*)[«“]$/, '$1').replace(/[„»]/g, '‚').replace(/[“«]/g, '‘')}“`, art);
    }
    rechnen() {
      if (this.ctx.pausiert) return;
      const kette = this.sd.runden[this.runde].rechnung; let i = 0;
      const box = $('div', { class: 'rechnung' });
      this.elKarten.replaceChildren(box);
      const naechste = () => {
        if (i >= kette.length) { this.gesperrt = false; this.rad = null; this.ctx.meldung('Beweiskarte freigeschaltet'); this.zeigeKarten(); return; }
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
      clearInterval(this.uhr);
      this.elBlase.querySelectorAll('.bedenkzeit').forEach(e => e.remove());
      const wer = sprecher(this.sd, this.ctx);
      const buchwort = (wer) => richtig.stumm ? this.sag(wer, richtig.stumm, 'stumm') : this.zitat(wer, richtig.text, 'buch');
      if (k.richtig) {
        this.wert++; this.zeichneLeiste();
        buchwort(wer);
      } else {
        this.wert = Math.max(0, this.wert - 1); this.zeichneLeiste();
        this.zitat('Du', k.text, 'falsch');
        this.sag(this.sd.gegenueber, k.reaktion || this.sd.reaktion || '…', 'reaktion');
        this.ctx.fehler();
        buchwort(wer + ' (wie im Buch)');
      }
      if (r.antwort && !wieder(r.antwort, this.sd.runden[this.runde + 1])) this.zitat(this.sd.gegenueber, r.antwort);
      // Erst weiter, wenn man gelesen hat
      const letzte = this.runde + 1 >= this.sd.runden.length;
      this.elKarten.replaceChildren($('button', { class: 'haupt duell-weiter', text: letzte ? 'Gespräch beenden ▸' : 'Weiter ▸', onclick: () => {
        if (this.ctx.pausiert) return;
        this.runde++;
        if (this.runde < this.sd.runden.length) this.starteRunde(); else this.ctx.fertig();
      } }));
    }
    get kannTipp2() { return !this.gespielt && !(this.rad && !this.rad.kannTipp2); }
    stopp() { clearInterval(this.uhr); }
    tipp2() {
      if (this.rad) { this.rad.tipp2(); return; } // in der Rechnung: eine Ziffer richtig stellen
      const r = this.sd.runden[this.runde]; this.gesperrt = false;
      this.spielen(r.karten.find(x => x.richtig));
    }
  }

  Spiel.mechaniken['ueberzeugen'] = Ueberzeugen;
})();
