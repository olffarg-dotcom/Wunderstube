/* Wunderstube, Spiele ohne Punkte: Zauberwürfel †, nach Florians App Wohlzeit, mit Farben UND Symbolen (Wunsch 30.12.2026).
   Alle sechs Symbole sehen nach jeder Vierteldrehung gleich aus: Das Modell kennt nur Farben, gedrehte Mitten dürfen also nicht auffallen.
   Regeln und Löser: wuerfel-kern.js. */
(function () {
  'use strict';
  const { CB, CBS } = window.WUERFEL, SEITEN = 'URFDLB', TINTE = '#2a2118';
  // je Fläche: [Farbe, Symbol mit Artikel im Dativ, Farbname]
  const FLAECHE = [['#e3b740', 'der Sonne', 'gelb'], ['#b23a34', 'dem Rubin', 'rot'], ['#4f8a3c', 'dem Kleeblatt', 'grün'], ['#f3ecdc', 'der Kompassrose', 'weiß'], ['#e08432', 'dem Steuerrad', 'orange'], ['#2f62a0', 'dem Schneestern', 'blau']];
  const SCHRITTE = ['Kreuz der Kompassrose', 'Ecken der Kompassrose', 'Kanten in der mittleren Reihe', 'Kreuz der Sonne', 'Kanten der Sonne', 'Ecken der Sonne an ihren Platz', 'Ecken der Sonne drehen'];
  const NAME = f => FLAECHE[f][1].split(' ')[1], STEIN = f => f.map(NAME).join(' + ');
  const ZIEL = ['Ziel: unten ein Kreuz aus Kompassrosen, und jede Kante passt auch zu ihrer Seite. Darauf baut alles Weitere auf.', 'Ziel: die vier Ecken unten einsetzen. Dann ist die unterste Reihe fertig.', 'Ziel: die vier Kanten der mittleren Reihe einsetzen. Dann fehlt nur noch oben.',
    'Ziel: oben ein Kreuz aus Sonnen. Ob die Kanten zu ihren Seiten passen, ist noch egal.', 'Ziel: Die vier Kanten des Sonnenkreuzes sollen zu ihren Seiten passen.', 'Ziel: Jede obere Ecke kommt an ihren Platz. Verdreht darf sie noch sein.', 'Ziel: die oberen Ecken an Ort und Stelle drehen, bis überall die Sonne oben liegt.'];
  // Je Teil des Lösungswegs: [Überschrift, warum gerade jetzt]. Die Aussagen prüft tools/wunderstube/wuerfel.mjs.
  const KREUZ = { punkt: 'Oben liegt erst die Mitte richtig. Das Muster macht daraus einen Winkel, danach eine Linie, danach das Kreuz.', winkel: 'Die Sonnenkanten bilden einen Winkel, er muss hinten links liegen. Das Muster macht daraus eine Linie.', linie: 'Die Sonnenkanten bilden eine Linie, sie muss quer liegen. Das Muster macht daraus das Kreuz.' };
  const SINN = {
    kreuz: t => [`Kante holen: ${STEIN(t.f)}`, 'Hier gibt es kein festes Muster. Das ist ein kurzer Weg, der diese Kante an ihren Platz bringt und fertige Kanten am Ende heil lässt.'],
    eckeRaus: t => [`Ecke herausholen: ${STEIN(t.f)}`, 'Sie steckt unten falsch. Das Muster hebt sie nach oben, von dort wird sie neu eingesetzt.'],
    eckeHin: t => [`Oben drehen für die Ecke ${STEIN(t.f)}`, 'So kommt sie über ihren Platz. Dabei dreht sich nur die obere Reihe, unten bleibt alles heil.'],
    eckeRein: t => [`Ecke einsetzen: ${STEIN(t.f)}`, 'Jede Runde holt die Ecke heraus, dreht sie ein Stück und setzt sie wieder ein. Nach jeder Runde ist das übrige Fertige unten wieder heil.'],
    kanteRaus: t => [`Kante herausholen: ${STEIN(t.f)}`, 'Sie steckt in der mittleren Reihe falsch. Das Muster bringt sie nach oben, von dort wird sie neu eingesetzt.'],
    kanteHin: t => [`Oben drehen für die Kante ${STEIN(t.f)}`, 'So steht ihr vorderes Symbol über der passenden Mitte. Erst dann passt das nächste Muster.'],
    kanteRechts: t => [`Kante nach rechts einsetzen: ${STEIN(t.f)}`, 'Das Muster holt kurz die Ecke darunter heraus, verbindet sie mit der Kante und setzt beide zusammen ein. Unten ist danach alles wieder heil.'],
    kanteLinks: t => [`Kante nach links einsetzen: ${STEIN(t.f)}`, 'Das Muster holt kurz die Ecke darunter heraus, verbindet sie mit der Kante und setzt beide zusammen ein. Unten ist danach alles wieder heil.'],
    kreuzOben: t => ['Sonnenkreuz bauen', KREUZ[t.lage]],
    sonneHin: () => ['Oben drehen', 'So liegen die Kanten richtig für das nächste Muster.'],
    sonneKante: () => ['Drei Sonnenkanten tauschen', 'Das Muster lässt drei Kanten im Kreis die Plätze tauschen. Das Kreuz und die unteren Reihen bleiben heil.'],
    sonneEnde: () => ['Oben drehen', 'Die Reihenfolge stimmt schon. Jetzt dreht sich das Kreuz nur noch passend zu den Seiten.'],
    eckenTausch: () => ['Drei Ecken tauschen', 'Die Ecke vorne rechts oben bleibt stehen, die drei anderen tauschen im Kreis die Plätze.'],
    eckeDrehen: t => [`Ecke drehen: ${STEIN(t.f)}`, 'Je zwei Runden drehen die Ecke vorne rechts oben um ein Drittel. Unten gerät dabei etwas durcheinander, das ordnet sich am Ende von selbst.'],
    naechsteEcke: () => ['Oben drehen zur nächsten Ecke', 'Nur die obere Reihe dreht sich, bis die nächste verdrehte Ecke vorne rechts steht. Den ganzen Würfel dabei nicht drehen.'],
    ende: () => ['Oben zurechtdrehen', 'Alle Ecken stimmen. Die obere Reihe muss nur noch zu den Seiten passen.']
  };
  // Symbole in einem Feld 48 × 48 um die Mitte (0,0): [Pfad, Füllung, Linie, Linienstärke]
  const strahlen = (n, innen, aussen, ab = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + ab, c = Math.cos(a), s = Math.sin(a); return `M${(c * innen).toFixed(1)} ${(s * innen).toFixed(1)}L${(c * aussen).toFixed(1)} ${(s * aussen).toFixed(1)}`; }).join('');
  const vier = f => [0, 1, 2, 3].map(f).join('');
  const dreh = (i, x, y) => { for (let k = 0; k < i; k++) [x, y] = [-y, x]; return `${x} ${y}`; };
  const kreis = r => `M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`;
  const SYMBOL = [
    [[strahlen(8, 11, 17), null, TINTE, 3], [kreis(8), '#fff3c4', TINTE, 2.2]],
    [['M0 -17L17 0L0 17L-17 0Z', '#f2b3a6', TINTE, 2.2], ['M0 -8L8 0L0 8L-8 0Z', '#fbe0d6', TINTE, 1.6], [strahlen(4, 8, 17), null, TINTE, 1.6]],
    [[vier(i => `M0 0C${dreh(i, -14, -6)} ${dreh(i, -10, -19)} ${dreh(i, 0, -13)}C${dreh(i, 10, -19)} ${dreh(i, 14, -6)} 0 0Z`), '#d3e8ab', TINTE, 2]],
    [[vier(i => `M0 0L${dreh(i, 4.5, -4.5)}L${dreh(i, 0, -18)}Z`), TINTE, TINTE, 1.4], [vier(i => `M0 0L${dreh(i, -4.5, -4.5)}L${dreh(i, 0, -18)}Z`), '#c9a24a', TINTE, 1.4]],
    [[strahlen(8, 3, 18), null, TINTE, 3.6], [kreis(11), null, TINTE, 6], [kreis(11), null, '#ffe3b8', 2.6], [kreis(4), '#ffe3b8', TINTE, 2]],
    [[strahlen(8, 0, 17) + vier(i => `M${dreh(i, -4.5, -16)}L${dreh(i, 0, -11)}L${dreh(i, 4.5, -16)}`), null, '#e4f0fb', 2.8]]
  ].map(t => t.map(([p, f, l, b]) => ({ p: new Path2D(p), f, l, b })));

  // Drehmatrizen (zeilenweise 3×3) und Züge aus Wohlzeit: 'R',"R'",'R2' Fläche; 'm'+Achse+'+'|'-' Mittelscheibe
  const M = {
    dreh(ax, a) { const c = Math.cos(a), s = Math.sin(a); return ax === 0 ? [1, 0, 0, 0, c, -s, 0, s, c] : ax === 1 ? [c, 0, s, 0, 1, 0, -s, 0, c] : [c, -s, 0, s, c, 0, 0, 0, 1]; },
    mal(A, B) { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]); return o; },
    auf: (A, p) => [A[0] * p[0] + A[1] * p[1] + A[2] * p[2], A[3] * p[0] + A[4] * p[1] + A[5] * p[2], A[6] * p[0] + A[7] * p[1] + A[8] * p[2]],
    glatt(A) { const n = v => { const l = Math.hypot(...v); return v.map(q => q / l); }, a = n(A.slice(0, 3)); let b = A.slice(3, 6); const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; b = n(b.map((q, i) => q - d * a[i])); return [...a, ...b, a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  };
  const ANSICHT = (k = 0) => M.mal(M.mal(M.dreh(0, 0.52), M.dreh(1, -0.62)), M.dreh(1, -k * Math.PI / 2)); // k: welche Seite (F R B L) vorne liegt
  const umkehr = m => m[0] === 'm' ? 'm' + m[1] + (m[2] === '+' ? '-' : '+') : m[1] === '2' ? m : m[1] === "'" ? m[0] : m + "'";
  // Mittelscheibe = beide Außenschichten entgegen + ganzer Würfel
  function scheibe(m) {
    const ax = +m[1], s = m[2] === '-' ? -1 : 1;
    return { ax, s, aussen: Object.keys(CB.FACE).filter(f => CB.FACE[f][0] === ax).map(f => (-s === CB.FACE[f][2] ? f : f + "'")), W: M.dreh(ax, s * Math.PI / 2) };
  }
  function anwenden(st, m) {
    if (m[0] === 'm') { const q = scheibe(m); st.c = CB.run(st.c, q.aussen); st.vm = M.glatt(M.mal(st.vm, q.W)); } else st.c = CB.mv(st.c, m);
  }
  const geloest = c => c.every((v, i) => v === CB.ST[i].f);
  const lageVon = (vm, f) => { const n = M.auf(vm, CB.N[f]), a = n.map(Math.abs), i = a.indexOf(Math.max(...a)); return [n[0] > 0 ? 'rechts' : 'links', n[1] > 0 ? 'oben' : 'unten', n[2] > 0 ? 'vorne' : 'hinten'][i]; };

  Zeitvertreib.registrieren({
    id: 'wuerfel', titel: 'Zauberwürfel', sym: '🎲', art: 'frei',
    kurz: 'Sechs Seiten, sechs Symbole, viele Wege',
    regeln: 'Jede Seite gehört einem Symbol: Sonne, Rubin, Kleeblatt, Kompassrose, Steuerrad und Schneestern. Ordne den Würfel so, dass auf jeder Seite nur ein Symbol liegt.\n' +
      'Wisch über den Würfel, um eine Reihe oder Spalte zu drehen. Wisch daneben auf der freien Fläche, um ihn von allen Seiten anzusehen.\n' +
      '„Hilfe“ zeigt dir den aktuellen Schritt, das Muster der Züge und wozu es gut ist. „Ausrichten“ dreht den Würfel dazu so, wie das Muster ihn braucht. „Anleitung“ erklärt den ganzen Lösungsweg.\n' +
      'Du kannst jederzeit aufhören: Der Würfel bleibt, wie er ist.',
    stand(d) { return [d.spiel && d.spiel.gemischt ? 'angefangen' : '', d.geloest ? `${d.geloest}-mal gelöst` : ''].filter(Boolean).join(' · ') || 'noch nicht gelöst'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      const zahl = [0, 1, 2, 3, 4, 5], sp = d.spiel;
      // Gespeichert: { c 54 Ziffern, zuege, hist 'R U\' m1+ …', gemischt, hilfe, vm }
      const gut = sp && typeof sp.c === 'string' && /^[0-5]{54}$/.test(sp.c) && zahl.every(f => sp.c.split(String(f)).length === 10 && +sp.c[f * 9 + 4] === f);
      const st = { c: gut ? Int8Array.from(sp.c, Number) : CB.solved(), zuege: gut ? Math.max(0, sp.zuege | 0) : 0, hist: gut && typeof sp.hist === 'string' ? sp.hist.split(' ').filter(m => /^([URFDLB][2']?|m[012][+-])$/.test(m)) : [],
        gemischt: !!(gut && sp.gemischt), hilfe: !!(gut && sp.hilfe), vm: gut && Array.isArray(sp.vm) && sp.vm.length === 9 && sp.vm.every(Number.isFinite) ? M.glatt(sp.vm) : ANSICHT() };
      const sichern = () => ctx.merken({ c: Array.from(st.c).join(''), zuege: st.zuege, hist: st.hist.slice(-300).join(' '), gemischt: st.gemischt, hilfe: st.hilfe, vm: st.vm.map(v => Math.round(v * 1000) / 1000) });

      const cv = $('canvas', { class: 'zw-bild', role: 'img', 'aria-label': 'Zauberwürfel' }), x = cv.getContext('2d'), kasten = $('div', { class: 'zw-kasten' }, cv);
      const tafel = $('div', { class: 'zw-hilfe', hidden: true });
      const knHilfe = $('button', { text: 'Hilfe', 'aria-pressed': 'false', onclick: () => { hilfeOffen = !hilfeOffen; hilfeZeigen(); kopf(); } });
      feld.append(kasten, tafel, $('div', { class: 'fr-knoepfe' },
        $('button', { class: 'haupt', text: 'Mischen', onclick: () => neu() }), knHilfe, $('button', { text: 'Anleitung', onclick: anleitung }),
        $('button', { text: 'Ausrichten', onclick: () => { if (beschaeftigt() || mischt) return; if (!geloest(st.c)) hilfeOffen = true; hilfeZeigen(); kopf(); ausrichten(stelle ? stelle.t.k : 0); } })));

      // ---------- Anzeige ----------
      let W = 0, H = 0, S0 = 1, aktiv = null, reihe = [], leucht = -1, leuchtT = 0, flaechen = [], bild = 0, letzte = 0, an = true, hilfeOffen = false, plan = null, stelle = null, blick = null, mischt = false;
      const beschaeftigt = () => !!aktiv || !!blick || reihe.length > 0;
      const plus = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
      const AUFKLEBER = CB.ST.map((s, a) => ({ a, c: s.c.map(Math.round), n: s.n })), STEINE = [];
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (i || j || k) STEINE.push({ c: [i, j, k], s: AUFKLEBER.filter(t => t.c[0] === i && t.c[1] === j && t.c[2] === k) });
      const RICHTUNG = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
      const quer = n => [0, 1, 2].filter(i => !n[i]).map(i => [0, 1, 2].map(k => (k === i ? 1 : 0)));
      const sicht = p => M.auf(st.vm, p), D = 10;
      const bildpunkt = p => { const f = D / (D - p[2]); return [W / 2 + p[0] * S0 * f, H / 2 - p[1] * S0 * f]; };
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return;
        W = b; H = h; cv.width = Math.round(b * dpr); cv.height = Math.round(h * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineJoin = x.lineCap = 'round'; S0 = Math.min(W, H, 620) / 5.5; malen();
      }
      const viereck = q => { x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); };
      function malen() {
        x.clearRect(0, 0, W, H); flaechen = [];
        x.fillStyle = 'rgba(0,0,0,.28)'; x.beginPath(); x.ellipse(W / 2, Math.min(H - 8, H / 2 + S0 * 2.45), S0 * 1.9, S0 * 0.3, 0, 0, 7); x.fill();
        const A = aktiv, w = A ? A.s * A.winkel * (1 - Math.pow(1 - Math.min(1, A.t), 2)) : 0, RM = A && M.dreh(A.ax, w);
        const mit = (cb, p) => (A && cb.c[A.ax] === A.l ? M.auf(RM, p) : p);
        const lagen = A ? [-1, 0, 1].map(l => { const e = [0, 0, 0]; e[A.ax] = l; return { z: sicht(e)[2], s: STEINE.filter(cb => cb.c[A.ax] === l) }; }).sort((p, q) => p.z - q.z).map(q => q.s) : [STEINE];
        for (const lage of lagen) for (const { cb } of lage.map(cb => ({ cb, z: sicht(mit(cb, cb.c))[2] })).sort((p, q) => p.z - q.z)) for (const n of RICHTUNG) {
          const nv = sicht(mit(cb, n)), mitte = plus(cb.c, n, 0.5), mv = sicht(mit(cb, mitte));
          if (nv[0] * -mv[0] + nv[1] * -mv[1] + nv[2] * (D - mv[2]) <= 0) continue; // vom Auge weg
          const [t1, t2] = quer(n), eck = k => [[-k, -k], [k, -k], [k, k], [-k, k]].map(([a, b]) => bildpunkt(sicht(mit(cb, plus(plus(mitte, t1, a), t2, b)))));
          const q1 = eck(0.5); viereck(q1); x.fillStyle = '#3a281a'; x.fill(); x.lineWidth = 1; x.strokeStyle = '#1c130b'; x.stroke();
          const kl = cb.s.find(t => t.n[0] === n[0] && t.n[1] === n[1] && t.n[2] === n[2]); if (!kl) continue;
          const q = eck(0.44), f = st.c[kl.a]; viereck(q); x.fillStyle = FLAECHE[f][0]; x.fill();
          x.save(); const L = 48; x.transform((q[1][0] - q[0][0]) / L, (q[1][1] - q[0][1]) / L, (q[3][0] - q[0][0]) / L, (q[3][1] - q[0][1]) / L, (q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2);
          for (const t of SYMBOL[f]) { if (t.f) { x.fillStyle = t.f; x.fill(t.p); } if (t.l) { x.strokeStyle = t.l; x.lineWidth = t.b; x.stroke(t.p); } } x.restore();
          viereck(q); x.fillStyle = `rgba(20,10,0,${(0.22 * (1 - Math.max(0, nv[2] * 0.6 + nv[1] * 0.55))).toFixed(3)})`; x.fill(); x.lineWidth = 1.4; x.strokeStyle = '#1c130b'; x.stroke();
          if (leucht >= 0 && CB.ST[kl.a].f === leucht && Math.sin(leuchtT * 14) > -0.3) { x.lineWidth = 4; x.strokeStyle = '#fff6d0'; x.stroke(); }
          if (!A) flaechen.push({ a: kl.a, q: q1 }); // ganzes Feld samt Rand greift
        }
      }
      function zerlegen(m) {
        if (m[0] === 'm') { const q = scheibe(m); return { m, ax: q.ax, l: 0, s: q.s, winkel: Math.PI / 2 }; }
        const f = CB.FACE[m[0]]; return { m, ax: f[0], l: f[1], s: f[2] * (m[1] === "'" ? -1 : 1), winkel: m[1] === '2' ? Math.PI : Math.PI / 2 };
      }
      function drehen(m, danach, dauer) { reihe.push({ m, danach, dauer: dauer || (m[1] === '2' ? 0.34 : 0.22) }); if (!bild) { letzte = 0; bild = requestAnimationFrame(takt); } }
      // Ganzen Würfel weich drehen, bis Seite k vorne liegt (ist kein Zug)
      function ausrichten(k) {
        const ziel = ANSICHT(k), gleich = ziel.reduce((a, v, i) => a + v * st.vm[i], 0); if (gleich > 2.999) return; // 3 = schon richtig, −1 = genau umgedreht: dann über die Nachbarseite
        blick = { von: st.vm, t: 0, ziele: gleich < 0 ? [ANSICHT(k + 1), ziel] : [ziel] }; if (!bild) { letzte = 0; bild = requestAnimationFrame(takt); }
      }
      function takt(t) {
        bild = 0; if (!an) return; const dt = letzte ? Math.min(0.1, (t - letzte) / 1000) : 0.016; letzte = t;
        if (leuchtT > 0) { leuchtT -= dt; if (leuchtT <= 0) leucht = -1; }
        if (blick) {
          blick.t += WsFx.ruhig ? 1 : dt / 0.3; const w = Math.min(1, blick.t), e = w * w * (3 - 2 * w), z = blick.ziele[0]; st.vm = M.glatt(blick.von.map((v, i) => v + (z[i] - v) * e));
          if (w >= 1) { st.vm = z; blick.ziele.shift(); if (blick.ziele.length) { blick.von = z; blick.t = 0; } else { blick = null; sichern(); if (hilfeOffen) hilfeZeigen(); } }
        }
        if (!aktiv && !blick && reihe.length && leuchtT <= 0) { const z = reihe.shift(); aktiv = Object.assign(zerlegen(z.m), z, { t: 0 }); }
        if (aktiv) { aktiv.t += WsFx.ruhig ? 1 : dt / aktiv.dauer; if (aktiv.t >= 1) { const A = aktiv; aktiv = null; anwenden(st, A.m); if (A.danach) A.danach(A.m); } }
        malen();
        if (!bild && (beschaeftigt() || leuchtT > 0)) bild = requestAnimationFrame(takt);
      }

      // ---------- Spiel ----------
      function kopf() {
        ctx.anzeige(st.gemischt || st.zuege ? `${st.zuege} ${st.zuege === 1 ? 'Zug' : 'Züge'}` : '');
        ctx.aufgabe(hilfeOffen ? '' : mischt ? 'Der Würfel wird gemischt …' : geloest(st.c) ? 'Geordnet. Tippe auf „Mischen“.' : 'Auf dem Würfel wischen dreht eine Reihe, daneben den ganzen Würfel.' + (d.best && d.best.zuege ? ` Bestwert ${d.best.zuege} Züge.` : ''));
        ctx.rueck(rueck, st.hist.length > 0 && !mischt);
      }
      function nachZug(m, zurueck) {
        if (zurueck) st.zuege = Math.max(0, st.zuege - 1); else { st.hist.push(m); st.zuege++; }
        WsFx.ton('drehen');
        if (st.gemischt && geloest(st.c)) return gewonnen();
        sichern(); kopf(); if (hilfeOffen) hilfeZeigen();
      }
      function rueck() { if (beschaeftigt() || mischt || !st.hist.length) return; drehen(umkehr(st.hist.pop()), m => nachZug(m, true)); }
      function gewonnen() {
        st.gemischt = false; st.hist = []; d.geloest = (d.geloest || 0) + 1; const mitHilfe = st.hilfe, z = st.zuege;
        const neuBest = !mitHilfe && ctx.bestwert('zuege', z, 'min'); sichern(); hilfeOffen = false; hilfeZeigen(); kopf();
        WsFx.ton('fertig'); WsFx.funkenAn(cv, '#e3b740', 26, 130);
        setTimeout(() => { if (an) ctx.schluss('Der Würfel ist geordnet!', [`${z} Züge${neuBest ? ' – neuer Bestwert!' : d.best && d.best.zuege ? ` (Bestwert ${d.best.zuege})` : ''}`, mitHilfe ? 'Der Bestwert zählt nur ohne Hilfe.' : '', `Insgesamt ${d.geloest}-mal gelöst.`], [['Neu mischen', () => neu(true), true], ['Würfel ansehen', null], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]); }, WsFx.ruhig ? 300 : 1000);
      }
      function neu(sofort) {
        if (beschaeftigt() || mischt) return;
        const los = () => {
          mischt = true; hilfeOffen = false; hilfeZeigen(); kopf(); let vor = -1; const folge = [];
          for (let i = 0; i < 24; i++) { let f; do f = Math.floor(Math.random() * 6); while (f === vor || f === (vor + 3) % 6); vor = f; folge.push(SEITEN[f] + ['', "'", '2'][Math.floor(Math.random() * 3)]); }
          st.gemischt = true; st.hilfe = false; st.zuege = 0; st.hist = [];
          folge.forEach((m, i) => drehen(m, () => { if (i % 3 === 0) WsFx.ton('drehen'); if (i === folge.length - 1) { mischt = false; sichern(); kopf(); } }, 0.07));
        };
        if (sofort || !st.gemischt || !st.zuege) los(); else ctx.overlay('Neu mischen?', [$('p', { text: 'Dein angefangener Würfel ist dann weg.' })], [['Neu mischen', los, true], ['Abbrechen', null]]);
      }

      // ---------- Hilfe ----------
      const zugText = m => { const f = SEITEN.indexOf(m[0]); return `Seite mit ${FLAECHE[f][1]} (${FLAECHE[f][2]}, ${lageVon(st.vm, f)}) ${m[1] === '2' ? 'halb herum' : m[1] === "'" ? 'gegen den Uhrzeigersinn' : 'im Uhrzeigersinn'}`; };
      const VORN = ['F', 'R', 'B', 'L'].map(f => SEITEN.indexOf(f)), richtig = k => lageVon(st.vm, VORN[k]) === 'vorne' && lageVon(st.vm, VORN[(k + 1) % 4]) === 'rechts' && lageVon(st.vm, 0) === 'oben';
      function hilfeZeigen() {
        knHilfe.setAttribute('aria-pressed', String(hilfeOffen));
        if (!hilfeOffen || geloest(st.c)) { hilfeOffen = false; knHilfe.setAttribute('aria-pressed', 'false'); tafel.hidden = true; return; }
        const k = st.c.join('');
        // Der Weg bleibt stehen, solange der Würfel irgendwo auf ihm liegt: auch beim eigenen Wischen, nach halben Drehungen und nach ↺
        // Kommt ein Stand zweimal vor (O, dann O’), gilt der weiter vorne liegende, sonst liefe die Hilfe im Kreis
        const fern = o => (o.i > plan.i ? o.i - plan.i : plan.i - o.i + 1.01);
        let da = plan && plan.orte.filter(o => o.k === k).sort((p, q) => fern(p) - fern(q))[0];
        if (!da) { try { plan = wegPlanen(); da = plan.orte[0]; } catch (e) { plan = stelle = null; tafel.hidden = true; return; } }
        plan.i = da.i; stelle = da; const { t, n, m } = da, L = t.muster.length, runde = Math.floor(n / L), [titel, warum] = SINN[t.art](t), fest = L > 3 && t.art !== 'kreuz', teile = plan.weg.filter(q => q.st === t.st);
        const zeichen = t.muster.map((z, i) => $('span', { class: i < n % L ? 'war' : i === n % L ? 'jetzt' : '', text: CBS.buchstabe(i === n % L ? m : z, t.k) }));
        tafel.hidden = false;
        tafel.replaceChildren(...[
          $('div', { class: 'zw-text' }, [$('b', { text: `Schritt ${t.st + 1} von 7: ${SCHRITTE[t.st]}` }), $('span', { class: 'zw-ziel', text: ZIEL[t.st] }),
          $('div', { class: 'zw-muster' }, [$('b', { text: titel }), $('small', { text: [`Teil ${teile.indexOf(t) + 1} von ${teile.length}`, t.mal > 1 ? `Runde ${runde + 1} von ${t.mal}` : ''].filter(Boolean).join(' · ') }), $('div', { class: 'zw-zuege', role: 'img', 'aria-label': 'Zugfolge ' + t.muster.map(z => CBS.buchstabe(z, t.k)).join(' ') }, zeichen)]),
          $('span', { text: warum })]), $('span', { class: 'zw-jetzt', text: `Jetzt ${CBS.buchstabe(m, t.k)}: ${zugText(m)}.${richtig(t.k) ? '' : ' Damit die Buchstaben passen, tippe auf „Ausrichten“.'}` }),
          $('div', { class: 'zw-machen' }, [$('button', { class: 'haupt', text: 'Diesen Zug machen', onclick: () => machen(1) }), L - n % L > 1 ? $('button', { text: fest ? (t.mal > 1 ? 'Ganze Runde' : 'Ganzes Muster') : 'Alle Züge', onclick: () => machen(L - n % L) }) : null].filter(Boolean))]);
      }
      // Weg mit allen Ständen dazwischen: orte = [{ k Stand, i laufende Nummer, t Teil, n Zug im Teil, m was jetzt zu drehen ist }]
      function wegPlanen() {
        const weg = CBS.weg(Int8Array.from(st.c)), orte = []; let c = Int8Array.from(st.c), i = 0;
        for (const t of weg) t.m.forEach((m, n) => {
          orte.push({ k: c.join(''), i, t, n, m }); if (m[1] === '2') for (const h of [m[0], m[0] + "'"]) orte.push({ k: CB.mv(c, h).join(''), i: i + 0.5, t, n, m: h }); c = CB.mv(c, m); i++;
        });
        return { weg, orte, i: 0 };
      }
      function machen(anzahl) {
        if (beschaeftigt() || mischt || !stelle) return; const { t, n, m } = stelle; st.hilfe = true;
        if (n === 0) ausrichten(t.k); // zu Beginn eines Teils so halten, dass die Buchstaben stimmen
        leucht = SEITEN.indexOf(m[0]); leuchtT = WsFx.ruhig ? 0.1 : 0.8;
        for (let i = 0; i < anzahl; i++) drehen(i ? t.m[n + i] : m, z => nachZug(z), anzahl > 1 ? 0.5 : 0);
      }
      function anleitung() {
        const A = [['Vorbereitung', 'Halte den Würfel mit der Sonne oben und der Kompassrose unten. Die Mitten bewegen sich nie: Sie bestimmen, welches Symbol auf ihre Seite gehört.\nIn den Zugfolgen steht O für oben, U für unten, R für rechts, L für links, V für vorne, H für hinten. Der Buchstabe allein heißt: eine Vierteldrehung im Uhrzeigersinn, von außen auf die Seite gesehen. Ein Strich (R’) heißt gegen den Uhrzeigersinn, eine 2 (V2) eine halbe Drehung.'],
          [SCHRITTE[0], 'Sammle die vier Kanten mit der Kompassrose zuerst oben rund um die Sonne. Dreh dann oben, bis das zweite Symbol einer Kante über seiner Mitte steht, und dreh diese Seite halb herum (V2). Die Kante landet unten richtig.'],
          [SCHRITTE[1], 'Such oben eine Ecke mit Kompassrose. Dreh oben, bis sie über ihrem Platz vorne rechts unten steht. Dann wiederhole R O R’ O’, bis sie richtig sitzt, höchstens sechsmal. Steckt eine Ecke falsch unten, holt dieselbe Folge sie heraus.'],
          [SCHRITTE[2], 'Such oben eine Kante ohne Sonne. Dreh oben, bis ihr vorderes Symbol zur vorderen Mitte passt. Muss sie nach rechts: O R O’ R’ O’ V’ O V. Muss sie nach links: O’ L’ O L O V O’ V’.'],
          [SCHRITTE[3], 'V R O R’ O’ V’. Siehst du nur einen Punkt, mach es einmal, dann entsteht ein Winkel. Halte ihn hinten links und mach es noch einmal, dann entsteht eine Linie. Halte sie waagerecht und mach es ein letztes Mal.'],
          [SCHRITTE[4], 'Dreh oben, bis mindestens zwei Kanten zu ihren Mitten passen. Liegen sie hinten und rechts: R O R’ O R O2 R’ und danach O. Liegen sie gegenüber, mach die Folge einmal, dann liegen zwei nebeneinander.'],
          [SCHRITTE[5], 'Such eine Ecke, die schon am richtigen Platz ist (verdreht ist erlaubt), und halte sie vorne rechts oben. Mach O R O’ L’ O R’ O’ L, bis alle stimmen. Stimmt keine, mach die Folge einmal von irgendwo.'],
          [SCHRITTE[6], 'Halte eine verdrehte Ecke vorne rechts oben. Wiederhole R’ U’ R U, bis ihre Sonne oben liegt. Dreh dann nur oben (O), bis die nächste verdrehte Ecke dort steht, und mach weiter. Unten sieht es dabei durcheinander aus, das ordnet sich am Ende von selbst.']];
        ctx.overlay('So löst du den Würfel', [$('div', { class: 'nachlesen zw-anleitung' }, A.map(([t, s], i) => [$('h3', { text: i ? `${i}. ${t}` : t }), s.split('\n').map(p => $('p', { text: p }))]))], [['Schließen', null, true]]);
      }

      // ---------- Bedienung: auf dem Würfel Reihen drehen, daneben die Ansicht ----------
      const innen = (p, q) => { let s = 0; for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4], k = Math.sign((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])); if (k) { if (s && k !== s) return false; s = k; } } return true; };
      const treffer = p => { for (let i = flaechen.length - 1; i >= 0; i--) if (innen(p, flaechen[i].q)) return flaechen[i].a; return -1; };
      function wischZug(a, dx, dy) { // Wischrichtung auf einem Aufkleber → Zug
        const { p, n, c: ort } = CB.ST[a], c = ort.map(Math.round), p0 = bildpunkt(sicht(p)); let best = null;
        for (const t of quer(n)) { const p1 = bildpunkt(sicht(plus(p, t, 0.6))), sx = p1[0] - p0[0], sy = p1[1] - p0[1], w = (dx * sx + dy * sy) / (Math.hypot(sx, sy) || 1); if (!best || Math.abs(w) > Math.abs(best.w)) best = { t, w }; }
        const r = best.t.map(v => v * Math.sign(best.w)), k = [0, 1, 2].find(i => !n[i] && !best.t[i]), e = [0, 1, 2].map(i => (i === k ? 1 : 0));
        const v = [e[1] * p[2] - e[2] * p[1], e[2] * p[0] - e[0] * p[2], e[0] * p[1] - e[1] * p[0]], s = Math.sign(v[0] * r[0] + v[1] * r[1] + v[2] * r[2]) || 1;
        if (!c[k]) return 'm' + k + (s > 0 ? '+' : '-');
        const f = Object.keys(CB.FACE).find(f => CB.FACE[f][0] === k && CB.FACE[f][1] === c[k]); return s === CB.FACE[f][2] ? f : f + "'";
      }
      let zieh = null;
      const punkt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      cv.addEventListener('pointerdown', e => { if (zieh) return; const p = punkt(e); zieh = { id: e.pointerId, p, l: p, a: beschaeftigt() ? -2 : treffer(p), los: false }; try { cv.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ } });
      cv.addEventListener('pointermove', e => {
        if (!zieh || e.pointerId !== zieh.id) return; const p = punkt(e), dx = p[0] - zieh.p[0], dy = p[1] - zieh.p[1];
        if (zieh.a >= 0) { if (!zieh.los && Math.hypot(dx, dy) > 14) { zieh.los = true; if (!beschaeftigt() && !mischt) drehen(wischZug(zieh.a, dx, dy), m => nachZug(m)); } return; }
        if (zieh.a === -1 && !aktiv) { st.vm = M.glatt(M.mal(M.dreh(0, (p[1] - zieh.l[1]) * 0.011), M.mal(M.dreh(1, (p[0] - zieh.l[0]) * 0.011), st.vm))); zieh.l = p; zieh.los = true; malen(); }
      });
      const auf = e => { if (!zieh || e.pointerId !== zieh.id) return; if (zieh.a === -1 && zieh.los) { sichern(); if (hilfeOffen) hilfeZeigen(); } zieh = null; };
      cv.addEventListener('pointerup', auf); cv.addEventListener('pointercancel', auf);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      messen(); kopf();
      return {
        neu,
        stopp() { if (!an) return; an = false; cancelAnimationFrame(bild); if (mischt) { [aktiv, ...reihe].filter(Boolean).forEach(z => anwenden(st, z.m)); mischt = false; sichern(); } if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        _test: { st, stelle: () => stelle, drehen: m => drehen(m, z => nachZug(z)), beschaeftigt: () => beschaeftigt() || mischt, plan: () => { hilfeOffen = true; hilfeZeigen(); return tafel; }, setze(c) { st.c = Int8Array.from(c); st.gemischt = true; malen(); kopf(); }, wischZug, treffer }
      };
    }
  });
})();
