/* Spieltester – spielt Buchlevel über die sichtbaren Bedienelemente (nicht über den Tipp).
   T.level(lv, art): perfekt | fehler (ein Fehler) | verloren (Fehler bis zum Neubeginn) | tipp (nur mit Tipps) | sprung (überspringen) */
(function () {
  'use strict';
  const T = window.T, W = T.warte;
  const ohne = t => String(t).replace(/^† ?/, '').replace(/ ?†/g, '');
  const lauf = () => Spiel._lauf();
  const q = s => document.querySelector('#spiel ' + s), qa = s => [...document.querySelectorAll('#spiel ' + s)];
  const mitText = (sel, t) => qa(sel).find(e => e.textContent === ohne(t)) || qa(sel).find(e => e.textContent.includes(ohne(t)));

  // kürzester Weg durch alle Wegpunkte ohne Kreuzung (Tiefensuche mit wachsender Grenze)
  function kursWeg(m) {
    const wp = m.sd.wegpunkte, W_ = m.w, H = m.h, k = (x, y) => y * W_ + x, sperre = new Set(m.sd.sperren.map(s => k(s.x, s.y))), pn = new Map(wp.map((p, i) => [k(p.x, p.y), i]));
    const rest = i => { let s = 0; for (let j = i; j < wp.length - 1; j++) s += Math.abs(wp[j].x - wp[j + 1].x) + Math.abs(wp[j].y - wp[j + 1].y); return s; };
    let zaehler = 0;
    function suche(x, y, ziel, tiefe, max, da, pfad) {
      if (++zaehler > 3e6) return null;
      const z = wp[ziel]; if (tiefe + Math.abs(x - z.x) + Math.abs(y - z.y) + rest(ziel) > max) return null;
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        const a = x + dx, b = y + dy, kk = k(a, b); if (a < 0 || b < 0 || a >= W_ || b >= H || da.has(kk) || sperre.has(kk)) continue;
        const i = pn.get(kk); if (i != null && i !== ziel) continue;
        pfad.push([a, b]); if (i === ziel && ziel === wp.length - 1) return pfad;
        da.add(kk); const r = suche(a, b, i === ziel ? ziel + 1 : ziel, tiefe + 1, max, da, pfad); if (r) return r; da.delete(kk); pfad.pop();
      }
      return null;
    }
    for (let max = rest(0); max < W_ * H; max++) { const r = suche(wp[0].x, wp[0].y, 1, 0, max, new Set([k(wp[0].x, wp[0].y)]), [[wp[0].x, wp[0].y]]); if (r) return r; if (zaehler > 3e6) return null; }
    return null;
  }
  async function rad(sd, falsch) {
    let soll = String(sd.loesung).padStart(sd.stellen || String(sd.loesung).length, '0');
    if (falsch) soll = [...soll].map((c, i) => i === soll.length - 1 ? (+c + 5) % 10 : c).join('');
    [...soll].forEach((c, i) => { const hoch = qa('.rad button')[i * 2], runter = qa('.rad button')[i * 2 + 1], ist = +qa('.ziffer')[i].textContent, d = (+c - ist + 10) % 10; for (let j = 0; j < Math.min(d, 10 - d); j++) T.tipp(d <= 5 ? hoch : runter); });
    if (sd.toleranz && falsch) return false;
    T.tipp(T.knopf('Prüfen')); return true;
  }
  // je Mechanik: loese(m, sd) spielt richtig zu Ende; falsch(m, sd) macht genau einen Fehler (false = hier nicht möglich)
  const M = {
    'sortieren-a': {
      async loese(m, sd) { while (m.akt) { const f = sd.faecher.find(x => x.id === m.akt.fach); if (!f) return T.melde('Rätsel', `Karte ohne Fach: ${m.akt.text}`); T.schirm(); T.tipp(T.knopf('Fach ' + ohne(f.name))); await W(1); } },
      async falsch(m, sd) { const f = sd.faecher.find(x => x.id !== m.akt.fach); T.tipp(T.knopf('Fach ' + ohne(f.name))); }
    },
    'sortieren-b': {
      async loese(m, sd) { while (m.hand.length) { const k = m.hand[0], p = m.passt(k)[0]; T.tipp(qa('.hand .karte')[0]); T.tipp(q(`.tafel[data-tafel="${p ? p.tafel : '_nirgends'}"]`)); if (m.hand[0] === k) return T.melde('Rätsel', `Karte lässt sich nicht ablegen: ${k.text}`); await W(1); } T.schirm(); },
      async falsch(m, sd) { for (let i = 0; i < m.hand.length; i++) { const k = m.hand[i], ok = m.passt(k).map(p => p.tafel), t = m.alleTafeln.find(t => t.id === '_nirgends' ? ok.length : !ok.includes(t.id)); if (t) { T.tipp(qa('.hand .karte')[i]); T.tipp(q(`.tafel[data-tafel="${t.id}"]`)); return; } } return false; }
    },
    'sortieren-c': {
      async loese(m, sd) { for (const p of sd.plaetze) { if (m.fest.has(p.id)) continue; const k = sd.karten.find(k => k.platz === p.id); if (!k) return T.melde('Rätsel', `Platz ohne Karte: ${p.label}`); const i = m.hand.indexOf(k); if (i < 0) continue; T.tipp(qa('.hand .karte')[i]); T.tipp(q(`.ablage[data-platz="${p.id}"]`)); } await W(1); T.schirm(); T.tipp(q('.pruefen')); },
      async falsch(m, sd) { const offen = sd.plaetze.filter(p => !m.fest.has(p.id)); if (offen.length < 2) return false; const ks = offen.map(p => sd.karten.find(k => k.platz === p.id)); ks.push(ks.shift()); offen.forEach((p, i) => { T.tipp(qa('.hand .karte')[m.hand.indexOf(ks[i])]); T.tipp(q(`.ablage[data-platz="${p.id}"]`)); }); T.tipp(q('.pruefen')); }
    },
    kurs: {
      async loese(m, sd) {
        const w = kursWeg(m); if (!w) return T.melde('Rätsel', 'Kurs: kein Weg gefunden');
        if (sd.minZuege != null && w.length - 1 !== sd.minZuege) T.melde('Rätsel', `Kurs: minZuege ${sd.minZuege}, kürzester Weg ${w.length - 1}`);
        const mitte = ([x, y]) => T.mitte(m.zellen[x + ',' + y]);
        T.ziehen(m.elRaster, w.map(mitte)); if (m.ziel < sd.wegpunkte.length) T.melde('Rätsel', 'Kurs: Weg wurde nicht angenommen');
      },
      async falsch(m, sd) { const w = kursWeg(m) || []; for (let i = 0; i < w.length - 1; i++) { const [x, y] = w[i], s = sd.sperren.find(s => Math.abs(s.x - x) + Math.abs(s.y - y) === 1); if (s) { T.ziehen(m.elRaster, [...w.slice(0, i + 1), [s.x, s.y]].map(([a, b]) => T.mitte(m.zellen[a + ',' + b]))); return; } } return false; }
    },
    weichenkurs: {
      async loese(m) { for (const c of m.loesung) { const k = c.x + ',' + c.y, t = m.kacheln[k]; for (let i = 0; i < 4 && !(t.typ === 'gerade' ? t.rot % 2 === t.soll % 2 : t.rot === t.soll); i++) T.tipp(m.zellen[k]); } T.tipp(T.knopf('Volle Fahrt!')); },
      async falsch() { T.tipp(T.knopf('Volle Fahrt!')); }
    },
    zahlenrad: { async loese(m, sd) { await rad(sd); }, async falsch(m, sd) { return rad(sd, true); } },
    ueberzeugen: {
      async loese(m, sd) {
        for (let r = m.runde; r < sd.runden.length; r++) {
          const rd = sd.runden[r], k = rd.karten.find(x => x.richtig); if (!k) return T.melde('Rätsel', `Wortduell Runde ${r + 1} ohne richtige Karte`);
          if (!m.gespielt) {
            if (m.gesperrt) { T.tipp(q('.antwort.gesperrt')); for (const kt of rd.rechnung) { T.schirm(); await rad(kt); const alt = m.rad; await T.bis(() => m.rad !== alt || !q('.rad')); } }
            T.schirm(); T.tipp(qa('.antwort')[m.karten.indexOf(k)]);
          }
          const w = await T.bis(() => q('.duell-weiter')); T.schirm(); T.tipp(w); await W(1);
        }
      },
      async falsch(m) { const k = m.karten.find(x => !x.richtig); if (!k || m.gespielt) { const w = q('.duell-weiter'); if (!w || m.runde + 1 >= m.sd.runden.length) return false; T.tipp(w); return this.falsch(m); } T.tipp(qa('.antwort')[m.karten.indexOf(k)]); }
    },
    auswahl: {
      async loese(m, sd) { if (!m.fertigGefragt) { T.schirm(); T.tipp(T.knopf('Ich habe es mir gemerkt')); } T.schirm(); const r = sd.optionen.filter(o => o.richtig); if (r.length !== 1) return T.melde('Rätsel', `Auswahl mit ${r.length} richtigen Antworten`); T.tipp(qa('.auswahl .option')[m.optionen.indexOf(r[0])]); },
      async falsch(m, sd) { if (!m.fertigGefragt) T.tipp(T.knopf('Ich habe es mir gemerkt')); const o = m.optionen.find(o => !o.richtig && !m.weg.has(o)); if (!o) return false; T.tipp(qa('.auswahl .option')[m.optionen.indexOf(o)]); }
    },
    entziffern: {
      async loese(m, sd) { while (m.nr < sd.schritte.length) { T.tipp(qa('.entziffern-frage .option')[sd.schritte[m.nr].richtig]); T.schirm(); T.tipp(T.knopf('Weiter')); await W(1); } T.schirm(); T.tipp(T.knopf('Weiter')); },
      async falsch(m, sd) { const st = sd.schritte[m.nr], i = st.optionen.findIndex((_, j) => j !== st.richtig && !m.weg.has(j)); if (i < 0) return false; T.tipp(qa('.entziffern-frage .option')[i]); }
    },
    wahl: { async loese(m, sd) { T.tipp(qa('.wahl button')[0]); T.schirm(); T.tipp(T.knopf('Weiter')); }, async falsch() { return false; } },
    weichen: {
      async loese(m, sd) { while (!m.fertig) { const w = sd.weichen[m.nr]; T.schirm(); T.tipp(qa('.ausgaenge button')[w.ausgaenge.findIndex(a => a.richtig)]); await W(1); } },
      async falsch(m, sd) { T.tipp(qa('.ausgaenge button')[sd.weichen[m.nr].ausgaenge.findIndex(a => !a.richtig)]); }
    },
    bahnenplan: {
      async loese(m, sd) { for (let r = 0; r < 2; r++) { T.tipp(qa('.rolle')[r]); sd.bloecke.forEach((_, i) => sd.bahnen.forEach((b, j) => { if (((i + j) % 2) === r && m.plan[`${b.id}|${i}`] !== sd.rollen[r].id) T.tipp(q(`[data-zelle="${b.id}|${i}"]`)); })); } T.schirm(); T.tipp(q('.pruefen')); },
      async falsch(m, sd) { T.tipp(qa('.rolle')[0]); sd.bloecke.forEach((_, i) => sd.bahnen.forEach(b => { if (m.plan[`${b.id}|${i}`] !== sd.rollen[0].id) T.tipp(q(`[data-zelle="${b.id}|${i}"]`)); })); T.tipp(q('.pruefen')); }
    },
    abfolge: {
      async loese(m, sd) { while (m.runde < sd.runden.length) { if (!await T.bis(() => !m.sperre, 20000)) return T.melde('Rätsel', 'Abfolge startet nicht'); const n = m.laenge; T.schirm(); for (let i = 0; i < n; i++) T.tipp(m.el(i)); await W(1); } },
      async falsch(m) { if (!await T.bis(() => !m.sperre, 20000)) return false; const b = m.sd.bewegungen, i = b.findIndex(t => t !== b[m.eingabe]); T.tipp(m.el(i)); }
    },
    blitzbild: {
      async loese(m, sd) { while (m.phase !== 'fertig') { if (m.phase === 'blitz') { T.schirm(); T.tipp(T.knopf('Gemerkt')); T.schirm(); } else if (!m.sperre) { const k = m.karten[m.nr]; if (!k) { T.melde('Rätsel', `Blitzbild: Durchgang ${m.runde + 1} hat zu wenige Karten`); return; } T.tipp(q(`[data-fach="${k.fach}"]`)); } await W(3); } },
      async falsch(m) { if (m.phase === 'blitz') T.tipp(T.knopf('Gemerkt')); if (!await T.bis(() => !m.sperre)) return false; const f = m.sd.faecher.find(f => f.id !== m.karten[m.nr].fach); T.tipp(q(`[data-fach="${f.id}"]`)); }
    },
    suchbild: {
      punkt(m, px, py) { const r = m.elBild.getBoundingClientRect(), a = m.a; return [r.left + (px - a.x) / a.w * r.width, r.top + (py - a.y) / a.h * r.height]; },
      tipp(m, px, py, was) { const [x, y] = this.punkt(m, px, py), o = document.elementFromPoint(x, y); if (was && !(o && m.elBild.contains(o))) T.melde('Rätsel', `Suchbild: „${was}“ liegt nicht im sichtbaren Bild`); (o && m.elBild.contains(o) ? o : m.elBild).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: x, clientY: y, pointerId: 1 })); },
      async loese(m, sd) {
        await T.bis(() => m.elBild.style.width && m.elBild.clientHeight > 50); const br = m.elBild.clientWidth; if (br < 150) T.melde('Layout', `Suchbild nur ${br} px breit`);
        for (const z of sd.ziele) { if (m.gefunden.has(z.id)) continue; const f = z.flaechen && z.flaechen[0], x = f ? f.x + f.w / 2 : z.x, y = f ? f.y + f.h / 2 : z.y; this.tipp(m, x, y, z.name); if (!m.gefunden.has(z.id)) { T.melde('Rätsel', `Suchbild: Tipp auf „${z.name}“ zählt nicht (überlappt mit ${[...m.gefunden].pop()}?)`); this.tipp(m, x, y, z.name); if (!m.gefunden.has(z.id)) m.finden(z); } await W(1); }
        T.schirm();
      },
      async falsch(m, sd) { await T.bis(() => m.elBild.style.width && m.elBild.clientHeight > 50); const tol = 14 / m.elBild.clientWidth * m.a.w + 1; await W(80); for (let y = m.a.y + 2; y < m.a.y + m.a.h; y += 4) for (let x = m.a.x + 2; x < m.a.x + m.a.w; x += 4) if (!sd.ziele.some(z => m.abstand(z, x, y) <= tol) && !(sd.freiflaechen || []).some(f => x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h)) { m.sperreBis = 0; this.tipp(m, x, y); return; } return false; }
    }
  };

  async function zurAufgabe(lv) {
    Spiel.reise(lv); const k = await T.bis(() => { const b = T.knopf('Zur Aufgabe'), x = q('.text'); return b && x && x.style.height ? b : null; }); if (!k) { T.melde('Ablauf', 'Szene öffnet nicht'); return false; } await new Promise(r => requestAnimationFrame(() => r()));
    return k;
  }
  const ergebnis = async () => { const d = await T.bis(() => { const x = T.dialog(); return x && /Gelöst|Übersprungen|Fassung verloren/.test(x.getAttribute('aria-label')) ? x : null; }, 6000); return d; };
  async function schritteSpielen(vorher) { // alle Schritte bis zum Ergebnis
    for (let n = 0; n < 12; n++) {
      const l = lauf(); if (!l || l.vorbei) return;
      const sd = l.aktSchritt, m = l.mech, nr = l.schrittNr, me = M[sd.mechanik]; if (!me) return T.melde('Rätsel', 'Tester kennt Mechanik nicht: ' + sd.mechanik);
      T.schirm(); if (vorher) await vorher(me, m, sd, nr);
      if (l.vorbei) return;
      if (l.mech === m) await me.loese(m, sd);
      if (!await T.bis(() => l.vorbei || l.mech !== m, 6000)) return T.melde('Ablauf', `Schritt ${nr + 1} (${sd.mechanik}) endet nicht`);
    }
  }
  const lies = d => { const t = d.textContent; return { sterne: (t.match(/★/g) || []).length, perlen: +((/\+(\d+) Perlen/.exec(t) || [])[1] ?? (/hast du schon/.test(t) ? 0 : NaN)), ms: [...t.matchAll(/Meilenstein:.*?\+(\d+) Perlen/g)].reduce((a, m) => a + +m[1], 0) }; };

  T.level = async (lv, art) => {
    T.wo = `${lv.id} ${art}`;
    const st = () => Spiel._stand(), k = await zurAufgabe(lv); if (!k) return;
    if (art === 'perfekt') { await W(20); T.schirm(); }
    T.tipp(k); await W(1);
    const p0 = st().perlen, s0 = st().sterne[lv.id] || 0, ep0 = Spiel.konto.buch(lv.buchId).ep; let fehl = 0, kosten = 0, zu = 0;
    if (art === 'perfekt') { T.tipp(T.knopf('Szene nachlesen')); await W(1); T.schirm(); T.tipp(T.knopf('Zurück zum Rätsel')); await schritteSpielen(); }
    else if (art === 'fehler') await schritteSpielen(async (me, m, sd) => { if (!fehl && !sd.bonus && await me.falsch(m, sd) !== false) fehl = 1; });
    else if (art === 'verloren') {
      await schritteSpielen(async (me, m, sd) => { for (let i = 0; i < 6 && !lauf().vorbei && !sd.bonus; i++) { if (await me.falsch(m, sd) === false) break; fehl = lauf().fehler; await W(10); } });
      if (fehl < 3) return 'nicht möglich';
      const d = await ergebnis(); if (!d || !/verloren/.test(d.getAttribute('aria-label'))) return T.melde('Ablauf', '3 Fehler, aber kein „Fassung verloren“');
      T.schirm(); if (st().perlen !== p0) T.melde('Konto', `Verlorenes Level ändert Perlen um ${st().perlen - p0}`);
      const alt = lauf(); T.tipp(T.knopf('Neu beginnen', d)); if (lauf() === alt || lauf().fassung !== 3) T.melde('Ablauf', 'Neu beginnen startet nicht frisch');
      return;
    } else if (art === 'tipp') { // jeden Schritt nur mit „Einen Schritt lösen“
      for (let n = 0; n < 160 && !lauf().vorbei; n++) {
        const l = lauf(), m = l.mech; if (l.aktSchritt.bonus || l.aktSchritt.keinTipp) { await M[l.aktSchritt.mechanik].loese(m, l.aktSchritt); await T.bis(() => l.vorbei || l.mech !== m); continue; }
        const vor = st().perlen; T.tipp(T.knopf('Tipp')); if (n === 0) T.schirm(); const d = T.dialog(), b = d && [...d.querySelectorAll('button')].find(b => /^Einen Schritt/.test(b.textContent)); if (!b) return T.melde('Ablauf', 'Tipp-Menü öffnet nicht');
        if (b.disabled) { T.tipp(T.knopf('Abbrechen', d)); const w = q('.duell-weiter') || T.knopf('Gemerkt') || (l.aktSchritt.mechanik === 'entziffern' && T.knopf('Weiter')); if (w) T.tipp(w); await W(8); if (++zu > 2 && lauf().mech === m && !l.vorbei && !(/abfolge/.test(l.aktSchritt.mechanik) && m.sperre)) { zu = 0; await M[l.aktSchritt.mechanik].loese(m, l.aktSchritt); await T.bis(() => l.vorbei || l.mech !== m); } continue; }
        zu = 0;
        const vorher = q('.feld').innerHTML + l.schrittNr; T.tipp(b); await W(1); kosten += l.vorbei ? 4 : vor - st().perlen; // schließt der Schritt das Level ab, ist die Belohnung schon dabei
        if (q('.feld') && q('.feld').innerHTML + l.schrittNr === vorher && !l.vorbei && !/abfolge|suchbild/.test(l.aktSchritt.mechanik) && !(l.aktSchritt.mechanik === 'auswahl' && !m.fertigGefragt)) { await W(60); if (lauf() === l && !l.vorbei && l.mech === m && q('.feld').innerHTML + l.schrittNr === vorher) { T.melde('Tipp', `„Einen Schritt lösen“ kostet Perlen, ändert aber nichts (${l.aktSchritt.mechanik})`); await M[l.aktSchritt.mechanik].loese(m, l.aktSchritt); } }
        if (l.aktSchritt.mechanik === 'kurs' || l.aktSchritt.mechanik === 'weichenkurs') { if (l.aktSchritt.mechanik === 'weichenkurs' && n > 60) { T.tipp(T.knopf('Volle Fahrt!')); } }
        await W(3); if (await T.bis(() => l.mech !== m || l.vorbei, 90)) continue;
      }
    } else if (art === 'sprung') {
      T.tipp(T.knopf('Tipp')); const d = T.dialog(), b = [...d.querySelectorAll('button')].find(b => /überspringen/.test(b.textContent)); if (!b) return T.melde('Ablauf', 'kein Überspringen'); T.tipp(b); kosten = 12;
    }
    const d = await ergebnis(); if (!d) return T.melde('Ablauf', 'kein Ergebnis');
    T.schirm(); const e = lies(d), soll = { perfekt: 3, fehler: fehl ? 2 : 3, tipp: kosten ? 2 : 3, sprung: 1 }[art];
    if (/verloren/.test(d.getAttribute('aria-label'))) return T.melde('Ablauf', 'unerwartet verloren');
    if (e.sterne !== soll) T.melde('Wertung', `${e.sterne} statt ${soll} Sterne (${d.querySelectorAll('p')[0].textContent})`);
    const diff = st().perlen - p0 + kosten; if (diff !== e.perlen + e.ms) T.melde('Konto', `Perlen +${diff}, angezeigt +${e.perlen} und Meilenstein +${e.ms}`);
    if (!s0) { const min = lv.belohnung.perlen + (soll - 1) * 2; if (e.perlen < min || e.perlen > min + 12) T.melde('Konto', `Belohnung ${e.perlen}, erwartet ab ${min}`); if (Spiel.konto.buch(lv.buchId).ep - ep0 !== lv.belohnung.ep) T.melde('Konto', 'EP stimmen nicht'); }
    T.konto(); if (T.konto().gespeichert !== st().perlen) T.melde('Konto', 'Stand nach dem Level nicht gespeichert');
    if (art !== 'perfekt') return;
    T.tipp(T.knopf('Weiter', d)); await W(20); T.schirm(); T.tipp(q('.griff')); await W(1); T.tipp(q('.griff'));
    if (!q('.text') || q('.text .vl-text').textContent.trim().length < 20) T.melde('Text', 'Auflösung fehlt oder ist sehr kurz');
    T.tipp(T.knopf('Nächstes Level') || T.knopf('Zur Übersicht'));
  };
  // Ein Werk durchspielen; je Level zuerst die Nebenwege (mit zurückgesetztem Stand), dann richtig
  // von/bis: nur ein Teil der Level (die davor gelten als mit 3 Sternen gelöst)
  T.buch = async (id, arten, von = 0, bis = 1e9) => {
    Buecher.waehlen(id); Spiel.uebersicht(); T.wo = id + ' Übersicht'; T.schirm(); Regal.buchseite(id); T.wo = id + ' Buchseite'; T.schirm();
    const lvs = Spiel.levels();
    for (const l of lvs.slice(0, von)) Spiel._stand().sterne[l.id] = 3;
    Spiel.konto.buch(id).ep = 0; Spiel.konto.meilensteine(id);
    for (const lv of lvs.slice(von, bis)) {
      if (!Spiel.freigeschaltet(lv)) { T.wo = lv.id; T.melde('Ablauf', 'Level ist nach dem vorigen nicht frei'); }
      for (const art of arten) {
        const vor = JSON.stringify(Spiel._stand());
        try { if (art !== 'perfekt') Spiel._stand().perlen = 5000; await T.level(lv, art); } catch (e) { T.melde('Programmfehler', `${e.message} ${String(e.stack).split('\n')[1] || ''}`.replace(/http:\/\/[^/]+\//, '')); }
        if (art !== 'perfekt') { Spiel.uebersicht(); Spiel.konto.ersetzen(JSON.parse(vor)); }
      }
    }
    if (bis < lvs.length) return { level: bis - von };
    T.wo = id + ' Ende';
    const p = Spiel.konto.fortschritt(id), b = Spiel.konto.buch(id); if (p !== 100) T.melde('Ablauf', `Fortschritt am Ende ${p} %`); if ((b.meilensteine || []).length !== 4) T.melde('Konto', `Meilensteine ${b.meilensteine}`);
    if (lvs.some(l => Spiel._stand().sterne[l.id] !== 3)) T.melde('Wertung', 'nicht alle Level mit 3 Sternen');
    Spiel.uebersicht(); T.schirm(); for (const r of ['leser', 'sammlung', 'logbuch', 'statistik']) { T.wo = `${id} Kabinett ${r}`; Kabinett.zeigen(null, r); T.schirm(); }
    return { level: lvs.length - von, perlen: Spiel._stand().perlen, ep: b.ep };
  };
})();
