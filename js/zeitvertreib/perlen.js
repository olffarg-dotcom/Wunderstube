/* Zeitvertreib: Perlenzucht (Merge, 3 gleiche) †. Jeder Zug bringt einen Fund; liegen 3+ gleiche zusammenhängend (waagerecht/senkrecht),
   verschmelzen sie an der zuletzt belegten Stelle zur nächsten Stufe – auch als Kette. Seeigel blockieren; eine Verschmelzung
   daneben vertreibt sie. Ein Vorratsfach erlaubt Tauschen. Runde endet, wenn das Riff voll ist. */
(function () {
  'use strict';
  const N = 6;
  const STUFEN = [ // † Eigenentwurf
    ['🟡', 'Sandkorn'], ['🌿', 'Seegras'], ['🐚', 'Muschel'], ['🦪', 'Perlmuschel'], ['⚪', 'Perle'],
    ['📿', 'Perlenschnur'], ['👑', 'Perlenkrone'], ['💎', 'Riffschatz']
  ];
  const IGEL = 'igel';
  const wert = t => 10 * Math.pow(3, t - 1); // Punkte für das Entstehen von Stufe t

  Zeitvertreib.registrieren({
    id: 'perlen', titel: 'Perlenzucht', sym: '🦪', art: 'endlos', sternPunkte: [1500, 5000, 12000],
    kurz: 'Drei gleiche Funde verschmelzen – vom Sandkorn zum Riffschatz',
    regeln: 'Lege den Fund (oben links) auf ein freies Feld des Riffs.\n' +
      'Liegen danach 3 oder mehr gleiche Funde zusammenhängend (waagerecht oder senkrecht), verschmelzen sie an dieser Stelle zur nächsten Stufe – das kann eine Kette auslösen.\n' +
      'Stufen: Sandkorn → Seegras → Muschel → Perlmuschel → Perle → Perlenschnur → Perlenkrone → Riffschatz.\n' +
      'Seeigel 🦔 lassen sich nicht verschmelzen. Eine Verschmelzung direkt daneben vertreibt sie.\n' +
      'Das Vorratsfach: Antippen tauscht den Fund mit dem Fach.\n' +
      'Die Runde endet, wenn das Riff voll ist. Sterne ab 1500 / 5000 / 12000 Punkten.',
    starten(feld, ctx) {
      const { $ } = ctx, rnd = ctx.zufall;
      const g = Array.from({ length: N * N }, () => null); // {t} oder {igel:true}
      let punkte = 0, zug = 0, vorrat = null, vorbei = false;

      function ziehen() {
        zug++;
        const r = rnd(), igelAnteil = Math.min(0.12, zug / 400);
        if (zug > 8 && r < igelAnteil) return { igel: true };
        const r2 = rnd();
        return { t: r2 < 0.62 ? 0 : r2 < 0.88 ? 1 : r2 < 0.97 ? 2 : 3 };
      }
      const nb = p => { const x = p % N, y = Math.floor(p / N), o = []; if (x > 0) o.push(p - 1); if (x < N - 1) o.push(p + 1); if (y > 0) o.push(p - N); if (y < N - 1) o.push(p + N); return o; };
      function gruppe(p) {
        const s = g[p]; if (!s || s.igel) return [];
        const seen = new Set([p]), q = [p];
        while (q.length) { const a = q.pop(); for (const b of nb(a)) if (!seen.has(b) && g[b] && !g[b].igel && g[b].t === s.t) { seen.add(b); q.push(b); } }
        return [...seen];
      }
      // Startbelegung: ein paar Funde ohne Dreiergruppe
      for (let i = 0; i < 7; i++) { const p = Math.floor(rnd() * N * N); if (!g[p]) g[p] = { t: rnd() < 0.7 ? 0 : 1 }; }
      for (let p = 0; p < g.length; p++) if (g[p] && gruppe(p).length >= 3) g[p] = null;
      let fund = ziehen();

      function setzen(p) {
        if (vorbei || g[p]) return;
        g[p] = fund;
        if (!fund.igel) {
          let kette = 0;
          while (g[p].t < STUFEN.length - 1) {
            const gr = gruppe(p); if (gr.length < 3) break;
            const neu = g[p].t + 1;
            for (const q of gr) g[q] = null;
            // Seeigel um die Gruppe vertreiben
            for (const q of gr) for (const b of nb(q)) if (g[b] && g[b].igel) { g[b] = null; punkte += 25; }
            g[p] = { t: neu, neu: true };
            kette++;
            const plus = Math.round(wert(neu) * (1 + 0.5 * (gr.length - 3)) * kette);
            punkte += plus;
            ctx.meldung(`${STUFEN[neu][0]} ${STUFEN[neu][1]} +${plus}${kette > 1 ? ` (Kette ×${kette})` : ''}`, 1100);
          }
        }
        fund = ziehen();
        zeichnen();
        if (g.every(Boolean)) { vorbei = true; setTimeout(() => ctx.runde(punkte, 'Das Riff ist voll.'), 500); }
      }
      function tauschen() {
        if (vorbei) return;
        if (!vorrat) { vorrat = fund; fund = ziehen(); } else { [vorrat, fund] = [fund, vorrat]; }
        zeichnen();
      }
      const elFund = $('div', { class: 'pz-fund' }), elVorrat = $('button', { class: 'pz-vorrat', 'aria-label': 'Vorratsfach – tauschen', onclick: tauschen });
      const riff = $('div', { class: 'pz-riff', style: `grid-template-columns:repeat(${N},1fr)` });
      feld.append($('div', { class: 'pz-kopf' }, $('div', { class: 'pz-box' }, $('small', { text: 'Fund' }), elFund),
        $('div', { class: 'pz-box' }, $('small', { text: 'Vorrat' }), elVorrat)), riff);
      const sym = s => s ? (s.igel ? '🦔' : STUFEN[s.t][0]) : '';
      const name = s => s ? (s.igel ? 'Seeigel' : STUFEN[s.t][1]) : 'frei';
      function zeichnen() {
        ctx.anzeige(`${punkte} Punkte`);
        ctx.aufgabe(`Fund: ${name(fund)}. Lege ihn so, dass drei gleiche zusammenliegen.`);
        elFund.textContent = sym(fund); elFund.className = 'pz-fund' + (fund.igel ? ' igel' : ` t${fund.t}`);
        elVorrat.textContent = vorrat ? sym(vorrat) : '–';
        riff.replaceChildren(...g.map((s, p) => {
          const z = $('button', { class: 'pz-feld' + (s ? (s.igel ? ' igel' : ` t${s.t}`) : ' frei') + (s && s.neu ? ' neu' : ''),
            'aria-label': name(s), onclick: () => setzen(p) }, sym(s));
          if (s) delete s.neu;
          // Vorschau: würde hier verschmolzen?
          if (!s && !fund.igel) { g[p] = { t: fund.t }; if (gruppe(p).length >= 3) z.classList.add('treffer'); g[p] = null; }
          return z;
        }));
      }
      zeichnen();
      return { stopp() { vorbei = true; } };
    }
  });
})();
