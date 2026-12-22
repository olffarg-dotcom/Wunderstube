/* Spieltester – spielt die Level der Wunderstube über die sichtbare Bedienung.
   Lösungen kommen aus den Leveldaten bzw. aus Lösern/Bots (Spielkerne). T.mini(id, nr, opt) */
(function () {
  'use strict';
  const T = window.T, W = T.warte;
  const q = s => document.querySelector('#spiel ' + s), qa = s => [...document.querySelectorAll('#spiel ' + s)];
  const spiel = () => Zeitvertreib._laufend(), t = () => spiel()._test;
  const mitte = T.mitte;
  // Punkt im Raster (Spalte, Zeile) eines Elements mit B×H Feldern
  const feld = (el, x, y, B, H) => { const r = el.getBoundingClientRect(); return [r.left + (x + .5) / B * r.width, r.top + (y + .5) / H * r.height]; };
  const ende = () => T.dialog() && /Geschafft|Meisterstück|Knapp daneben/.test(T.dialog().getAttribute('aria-label')) ? T.dialog() : null;

  // Schlossknacken: Breitensuche über Stellungen (Vorgänger merken)
  function schloss(L) {
    const N = 6, w = L.wagen, start = w.map(v => v.h ? v.x : v.y), mauer = new Set(L.mauern.map(([x, y]) => y * N + x));
    const key = p => p.join(''), vor = new Map([[key(start), null]]); let e = [start];
    while (e.length) { const nx = []; for (const p of e) {
      const g = new Int8Array(36).fill(-1); mauer.forEach(m => { g[m] = 99; }); w.forEach((v, i) => { for (let k = 0; k < v.l; k++) g[v.h ? v.y * N + p[i] + k : (p[i] + k) * N + v.x] = i; });
      for (let i = 0; i < w.length; i++) for (const d of [-1, 1]) for (let s = 1; ; s++) {
        const a = p[i] + d * s, rand = d < 0 ? a : a + w[i].l - 1; if (rand < 0 || rand >= N || g[w[i].h ? w[i].y * N + rand : rand * N + w[i].x] !== -1) break;
        const n = p.slice(); n[i] = a; const k = key(n); if (vor.has(k)) continue; vor.set(k, [key(p), i, a]);
        if (n[0] === N - 2) { const z = []; let kk = k; while (vor.get(kk)) { const [v, j, b] = vor.get(kk); z.unshift([j, b]); kk = v; } return z; }
        nx.push(n);
      } } e = nx; }
    return null;
  }
  // Truhe: exakte Überdeckung
  function packen(L) {
    const B = L.b, H = L.h, frei = new Set(); for (let i = 0; i < B * H; i++) if (!L.sperr.includes(i)) frei.add(i);
    const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]); };
    const formen = L.teile.map(c => { const f = []; let a = c; for (let r = 0; r < (L.drehen ? 4 : 1); r++) { f.push({ r, c: a }); a = norm(a.map(([x, y]) => [-y, x])); } return f; });
    const nutz = new Set(), aus = [];
    (function s() { if (nutz.size === formen.length) return true; let p = Infinity; for (const f of frei) if (f < p) p = f; if (p === Infinity) return false; const px = p % B, py = p / B | 0;
      for (let i = 0; i < formen.length; i++) { if (nutz.has(i)) continue; for (const { r, c } of formen[i]) {
        const oben = c.reduce((a, b) => b[1] < a[1] || (b[1] === a[1] && b[0] < a[0]) ? b : a), ox = px - oben[0], oy = py - oben[1], zs = c.map(([x, y]) => [ox + x, oy + y]);
        if (!zs.every(([x, y]) => x >= 0 && y >= 0 && x < B && y < H && frei.has(y * B + x))) continue;
        zs.forEach(([x, y]) => frei.delete(y * B + x)); nutz.add(i); aus.push([i, r, ox, oy]); if (s()) return true; aus.pop(); nutz.delete(i); zs.forEach(([x, y]) => frei.add(y * B + x)); } }
      return false; })();
    return aus.length === formen.length ? aus : null;
  }
  // Zaubertränke: Bestensuche; liefert irgendeine gute Lösung
  function traenke(L) {
    const H = L.h, key = f => f.map(a => a.join('.')).sort().join('|'), voll = f => f.length === H && f.every(x => x === f[0]);
    const h = fl => fl.reduce((s, f) => { let k = 0; for (let i = 1; i < f.length; i++) if (f[i] !== f[i - 1]) k++; return s + k; }, 0) + (() => { const u = {}; fl.forEach(f => { if (f.length) u[f[0]] = (u[f[0]] || 0) + 1; }); return Object.values(u).reduce((a, b) => a + b - 1, 0); })();
    const fertig = fl => fl.every(f => !f.length || voll(f)), st = L.fl.map(f => f.slice());
    const eimer = []; const rein = (o, w) => { (eimer[w] = eimer[w] || []).push(o); }; const da = new Set([key(st)]); rein({ fl: st, v: null, g: 0 }, 0); let n = 0;
    for (let w = 0; w < eimer.length; w++) { while (eimer[w] && eimer[w].length) {
      const o = eimer[w].pop(); if (++n > 150000) return null;
      if (fertig(o.fl)) { const z = []; let c = o; while (c.v) { z.unshift(c.z); c = c.v; } return z; }
      const zu = i => i === L.siegel && !o.fl.some(voll);
      for (let a = 0; a < o.fl.length; a++) { const f = o.fl[a]; if (!f.length || voll(f) || zu(a)) continue; const c = f[f.length - 1]; let leer = false;
        for (let b = 0; b < o.fl.length; b++) { const g = o.fl[b]; if (a === b || g.length >= H || zu(b) || (g.length && g[g.length - 1] !== c)) continue; if (!g.length) { if (leer || f.every(x => x === c)) continue; leer = true; }
          const nf = o.fl.slice(), x = f.slice(), y = g.slice(); while (x.length && x[x.length - 1] === c && y.length < H) y.push(x.pop()); nf[a] = x; nf[b] = y; const k = key(nf); if (da.has(k)) continue; da.add(k);
          const ng = o.g + 1; let nw = ng + 2 * h(nf); if (nw < w) nw = w; rein({ fl: nf, v: o, z: [a, b], g: ng }, nw); } } } }
    return null;
  }
  // Schatzkammer: Tiefensuche mit Zufall nach den Spielregeln
  function schatz(L) {
    const K = SchatzKern; for (let v = 0; v < 1500; v++) { const rnd = K.zufall(v * 7 + 1), z = K.neu(L), aus = [];
      for (;;) { if (K.geloest(z)) return aus; let m = K.zuege(z);
        if (m.length) { const auf = i => z.geo.auf.reduce((s, l, j) => s + (!z.weg[j] && l.includes(i) ? 1 : 0), 0); m = m.map(x => [auf(x[1]) + auf(x[2]) + rnd() * 3 + (x[0] === 'a' ? 3 : 0), x]).sort((a, b) => b[0] - a[0]); const x = m[0][1]; K.ziehen(z, x); aus.push(x); continue; }
        if (!K.kannParken(z)) break; const f = K.freie(z.geo, z.weg); if (!f.length) break; const x = ['z', f[Math.floor(rnd() * f.length)]]; K.ziehen(z, x); aus.push(x); } }
    return null;
  }
  const S = {
    async brunnen(L) { const m = L.start.slice(), f = qa('.br-feld'), dreh = x => ((x << 1) | (x >> 3)) & 15; for (let p = 0; p < m.length; p++) while (!L.felsen.includes(p) && m[p] !== L.loesung[p]) { m[p] = dreh(m[p]); T.tipp(f[p]); } },
    async burghof(L) { const z = schloss(L); if (!z) return T.melde('Level', 'nicht lösbar'); if (z.length !== L.min) T.melde('Level', `Mindestzüge ${L.min}, möglich ${z.length}`);
      for (const [i, p] of z) { const hof = q('.bh-hof'), el = qa('.bh-wagen')[i], w = t().wagen[i], [x, y] = mitte(el), g = hof.getBoundingClientRect().width / 6, d = (p - (w.h ? w.x : w.y)) * g; T.ziehen(el, [[x, y], w.h ? [x + d / 2, y] : [x, y + d / 2], w.h ? [x + d, y] : [x, y + d]]); await W(1); } },
    async drachen(L) { const zf = qa('.dh-zelle'), dr = new Set(L.d); T.tipp(zf[L.start]); for (let p = 0; p < zf.length; p++) if (!dr.has(p) && !zf[p].classList.contains('offen')) { T.tipp(zf[p]); } },
    async edelsteine(L) { const z = t().z, EK = EdelsteinKern; for (let n = 0; n < 200 && !EK.geschafft(z) && z.zuege > 0; n++) { const k = EK.besteKette(z, 9), b = q('.wd-brett'), vor = z.zuege, zieh = () => { if (z.zuege === vor) T.ziehen(q('.wd-brett'), k.map(([x, y]) => feld(q('.wd-brett'), x, y, EK.SP, EK.ZE))); return z.zuege !== vor; }; if (!await T.bis(zieh, 3000)) return T.melde('Bedienung', 'Kette wird nicht angenommen'); } }, // läuft noch eine Bewegung, wird der Zug wiederholt
    async erinnerung(L) { const ks = t().karten; const gs = [...new Set(ks.map(k => k.g))]; T.tipp(ks[0].el); const bei = ks[0].g; for (const g of [bei, ...gs.filter(x => x !== bei)]) for (const k of ks.filter(k => k.g === g)) if (!k.auf) T.tipp(k.el); },
    async goldschmied(L) { const z = t().z, G = GoldschmiedKern; for (let n = 0; n < 500 && !G.geschafft(z) && z.rest > 0 && !G.voll(z); n++) { const p = G.botZug(z), r = z.rest; T.tipp(qa('.pz-feld')[p]); if (z.rest !== r - 1) { await W(3); n--; if (++z._h > 400) return T.melde('Bedienung', 'Feld nimmt Fund nicht an'); z._h = z._h || 1; continue; } await T.bis(() => ende() || !qa('.pz-riff .neu').length && qa('.pz-feld').every((e, i) => !!z.g[i] === !!e.innerHTML), 2000); } },
    async hof(L) { const K = HofKern; for (let n = 0; n < 60; n++) { const pos = t().pos, raus = K.raus(pos); if (pos.every(p => p < 0)) return; let zug = null;
        for (let i = 0; i < pos.length && !zug; i++) if (K.beweglich(L, pos, i)) { const p = K.erreichbar(L, pos, i).find(p => K.torFuer(L, i, p, raus) >= 0); if (p != null) zug = [i, p]; }
        if (!zug) { const l = K.loesen(L, pos.slice(), 400000); if (!l || !l.weg.length) return T.melde('Level', 'nicht lösbar'); zug = l.weg[0]; }
        const [i, p] = zug, el = qa('.hf-karren')[i], r = q('.hf-hof').getBoundingClientRect(), [x, y] = mitte(el), dx = (p % L.b - pos[i] % L.b) * r.width / L.b, dy = ((p / L.b | 0) - (pos[i] / L.b | 0)) * r.height / L.h;
        T.ziehen(el, [[x, y], [x + dx, y + dy]]); await T.bis(() => !q('.hinaus')); } },
    async runen(L) { const n = L.n; for (let v = 0; v < n; v++) { T.tipp(qa('.rn-rune')[v]); if (!qa('.rn-rune')[v].classList.contains('aktiv')) T.tipp(qa('.rn-rune')[v]); for (let p = 0; p < n * n; p++) if (L.g[p] === '.' && +L.l[p] === v) T.tipp(qa('.rn-zelle')[p]); } },
    async spiegel(L) { const lich = lauf(L); if (!lich) return T.melde('Level', 'nicht lösbar'); if (lich.length !== L.min) T.melde('Level', `Mindestgriffe ${L.min}, möglich ${lich.length}`); for (const p of lich) { T.tipp(qa('.sp-zelle')[p]); await W(1); }
      function lauf(L) { // Strahlen verfolgen; nur getroffene, lose Spiegel verändern (wachsende Tiefe)
        const B = L.b, sp = new Map(L.spiegel.map(([x, y, s, f]) => [y * B + x, { s, f }])), ma = new Set(L.mauern.map(([x, y]) => y * B + x)), li = new Set(L.lichter.map(([x, y]) => y * B + x)), zi = new Map(L.ziele.map(([x, y, f]) => [y * B + x, f])), R = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        const strahl = () => { const an = new Set(), tr = new Set(); for (const [lx, ly, d0, f] of L.lichter) { let x = lx, y = ly, d = R[d0].slice(); for (let i = 0; i < 200; i++) { x += d[0]; y += d[1]; const p = y * B + x; if (x < 0 || y < 0 || x >= B || y >= L.h || ma.has(p) || li.has(p)) break; if (zi.has(p)) { if (zi.get(p) === f) an.add(p); break; } if (sp.has(p)) { const m = sp.get(p); if (!m.f) tr.add(p); d = m.s === 0 ? [-d[1], -d[0]] : [d[1], d[0]]; } } } return { an, tr }; };
        const weg = []; let n = 0; const such = (tiefe, fest) => { const { an, tr } = strahl(); if (an.size === zi.size) return true; if (!tiefe || ++n > 400000) return false; const neu = [...tr].filter(p => !fest.has(p)), f2 = new Set(fest); for (const p of neu) { f2.add(p); const m = sp.get(p); m.s = 1 - m.s; weg.push(p); if (such(tiefe - 1, f2)) return true; weg.pop(); m.s = 1 - m.s; } return false; };
        for (let k = 0; k <= L.min; k++) if (such(k, new Set())) return weg; return null; } },
    async schatzkammer(L) { const z = t().z, w = L.loesung || schatz(L); if (!w) return T.melde('Level', 'Tester findet keine Lösung (nur Hinweis)'); const n = z.pos.length;
      for (const [art, a, b] of w) { const st = qa('.sk-stein'), abl = i => qa('.sk-platz').find(e => e._obj === i), el = i => abl(i) || st[i]; T.tipp(el(a), { frei: false }); if (art === 'z') T.tipp(q('.sk-platz.leer')); else T.tipp(el(b)); await T.bis(() => ende() || (art === 'z' ? z.weg[a] : z.weg[b] && st[b].hidden), 2000); await T.bis(() => ende() || !document.getAnimations().some(x => x.playState === 'running'), 1500); await W(6); } },
    async traenke(L) { const z = traenke(L); if (!z) return T.melde('Level', 'Tester findet keine Lösung (nur Hinweis)'); for (const [a, b] of z) { const vor = t().fl().map(f => f.length).join(); T.tipp(qa('.tr-flasche')[a]); T.tipp(qa('.tr-flasche')[b]); if (t().fl().map(f => f.length).join() === vor) return T.melde('Bedienung', `Gießen ${a + 1}→${b + 1} geht nicht`); await W(1); } },
    async truhe(L) { const z = packen(L); if (!z) return T.melde('Level', 'nicht lösbar'); const B = L.b; for (const [i, r, ox, oy] of z) {
        const teil = () => qa('.tt-fach .tt-teil')[t().teile.filter(x => !x.ort).findIndex(x => x.i === i)]; for (let k = 0; k < r; k++) T.tipp(teil());
        const c = t().teile[i].c, w = Math.max(...c.map(p => p[0])) + 1, h = Math.max(...c.map(p => p[1])) + 1; T.tippPruefen = 1; const el = teil(); el.scrollIntoView({ block: 'nearest' }); const rr = q('.tt-truhe').getBoundingClientRect(), g = rr.width / B;
        T.ziehen(el, [mitte(el), [rr.left, rr.top], [rr.left + ox * g + w * g / 2, rr.top + oy * g + h * g + 30]]); if (!t().teile[i].ort) return T.melde('Bedienung', `Teil ${i + 1} lässt sich nicht ablegen`); } },
    async woerter(L) { const n = L.n, ta = q('.wz-tafel'); for (const [w, x, y, dx, dy] of L.w) { const k = [...w].length - 1; T.ziehen(ta, [feld(ta, x, y, n, n), feld(ta, x + dx * k, y + dy * k, n, n)]); } }
  };
  T.mini = async (id, nr) => {
    const sp = Zeitvertreib.spiele.find(s => s.id === id), L = WUNDERSTUBE_LEVEL[id][nr - 1], st = () => Spiel._stand(), d = st().zv[id]; T.wo = `${id} ${nr}`;
    Zeitvertreib.starten(id, nr); const start = T.dialog(); if (start) { T.schirm(); T.tipp(start.querySelector('button.haupt')); }
    await W(1); T.schirm(); const p0 = st().perlen, s0 = d.sterne[nr] || 0;
    await S[id](L); const e = await T.bis(ende, 5000); if (!e) return T.befunde.some(b => b.wo === T.wo && /Hinweis/.test(b.text)) ? null : T.melde('Ablauf', 'Level endet nicht');
    await T.bis(() => !document.getAnimations().some(x => x.playState === 'running'), 600); T.schirm(); const titel = e.getAttribute('aria-label'), txt = e.textContent, s = (txt.match(/★/g) || []).length || +(/(\d) von 3/.exec((e.querySelector('.grosse-sterne') || { getAttribute() { return ''; } }).getAttribute('aria-label')) || [])[1] || 0;
    if (/Knapp/.test(titel)) { if (st().perlen !== p0) T.melde('Konto', 'verlorenes Level ändert Perlen'); return 0; }
    const lohn = +((/\+(\d+) Perlen/.exec(e.querySelector('.ws-lohn').textContent) || [])[1]); if (st().perlen - p0 !== lohn) T.melde('Konto', `Perlen +${st().perlen - p0}, angezeigt +${lohn}`);
    const stern = +/(\d) von 3/.exec(e.querySelector('.grosse-sterne').getAttribute('aria-label'))[1]; if (lohn < stern * (nr % 10 ? 1 : 2) || lohn > stern * (nr % 10 ? 1 : 2) + 1) T.melde('Konto', `Lohn ${lohn} bei ${stern} Sternen`);
    if (d.sterne[nr] !== Math.max(s0, stern)) T.melde('Konto', 'Sterne nicht gespeichert'); T.konto();
    return stern;
  };
  T.minis = async (id, von, bis) => { const aus = []; const d = (Spiel._stand().zv = Spiel._stand().zv || {}); Zeitvertreib.pfad(id); Spiel._stand().zv[id].level = von;
    for (let nr = von; nr <= bis; nr++) { let s = null; try { s = await T.mini(id, nr); if (s === 0) { T.verloren = (T.verloren || []).concat(nr); Spiel._stand().zv[id].level = Math.max(Spiel._stand().zv[id].level, nr + 1); } else if (s && Spiel._stand().zv[id].level !== nr + 1) T.melde('Ablauf', 'nächstes Level nicht frei'); else if (s == null) Spiel._stand().zv[id].level = nr + 1; } catch (e) { T.melde('Programmfehler', (e.message + String(e.stack).split('\n')[1]).replace(/http:\/\/[^/]+\//, '')); Spiel._stand().zv[id].level = nr + 1; } aus.push(s); }
    T.wo = id + ' Pfad'; Zeitvertreib.pfad(id); T.schirm(); return aus; };
})();
