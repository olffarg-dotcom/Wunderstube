/* Solitär: Spielregeln (Klondike, eine Karte ziehen) ohne Anzeige; auch für tools/wunderstube/solitaer.mjs.
   Karte = Zahl 0–51 (Farbe = Karte/13: 0 Anker, 1 Krone, 2 Kelch, 3 Schlüssel; Krone und Kelch sind rot. Rang = Karte%13: 0 Ass … 12 König).
   Zug = 3 Zeichen: „zzz“ Stapel aufdecken/umdrehen, sonst Quelle (0–6 Spalte, w Ablage, a–d Zielstapel), Ziel (0–6 oder f), Anzahl (1–d).
   Gespeichert werden nur Spielnummer und Züge; der Stand entsteht durch Nachspielen. */
(function (g) {
  'use strict';
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', ZIEL = 'abcd';
  const farbe = k => Math.floor(k / 13), rang = k => k % 13, rot = k => farbe(k) === 1 || farbe(k) === 2;
  function geben(texte, nr) {
    const k = [...texte.slice((nr - 1) * 52, nr * 52)].map(c => ABC.indexOf(c)), t = [], zu = [];
    let p = 0; for (let i = 0; i < 7; i++) { t.push(k.slice(p, p + i + 1)); zu.push(i); p += i + 1; }
    return { nr, t, zu, f: [[], [], [], []], stapel: k.slice(28).reverse(), ablage: [], zuege: [] }; // zu[i] = verdeckte Karten in Spalte i
  }
  const quelle = (S, q) => q === 'w' ? S.ablage : ZIEL.includes(q) ? S.f[ZIEL.indexOf(q)] : S.t[+q];
  const passtZiel = (S, k) => S.f[farbe(k)].length === rang(k);
  const passtSpalte = (S, k, i) => { const p = S.t[i]; if (!p.length) return rang(k) === 12; const o = p[p.length - 1]; return rang(o) === rang(k) + 1 && rot(o) !== rot(k); };
  function erlaubt(S, z) {
    if (z === 'zzz') return S.stapel.length + S.ablage.length > 0;
    if (typeof z !== 'string' || !/^[0-6wa-d][0-6f][1-9a-d]$/.test(z)) return false;
    const q = z[0], n = parseInt(z[2], 14), p = quelle(S, q);
    if (q === z[1] || p.length < n || (/\d/.test(q) ? p.length - n < S.zu[+q] : n !== 1)) return false;
    if (z[1] === 'f') return n === 1 && !ZIEL.includes(q) && passtZiel(S, p[p.length - 1]);
    return passtSpalte(S, p[p.length - n], +z[1]);
  }
  function ziehen(S, z) {
    if (!erlaubt(S, z)) return false;
    if (z === 'zzz') { if (S.stapel.length) S.ablage.push(S.stapel.pop()); else { S.stapel = S.ablage.reverse(); S.ablage = []; } }
    else {
      const q = z[0], p = quelle(S, q), k = p.splice(p.length - parseInt(z[2], 14));
      if (z[1] === 'f') S.f[farbe(k[0])].push(k[0]); else S.t[+z[1]].push(...k);
      if (/\d/.test(q) && S.t[+q].length && S.zu[+q] >= S.t[+q].length) S.zu[+q] = S.t[+q].length - 1; // oberste Karte aufdecken
    }
    S.zuege.push(z); return true;
  }
  // Spielstand aus Nummer und Zügen; null, wenn etwas nicht stimmt
  function nachspielen(texte, nr, zuege) {
    if (!Number.isInteger(nr) || nr < 1 || nr * 52 > texte.length || typeof zuege !== 'string' || zuege.length % 3) return null;
    const S = geben(texte, nr);
    for (let i = 0; i < zuege.length; i += 3) if (!ziehen(S, zuege.slice(i, i + 3))) return null;
    return S;
  }
  const fertig = S => S.f.every(f => f.length === 13);
  const allesOffen = S => S.zu.every(n => n === 0);
  // Nächster Zug, wenn alles offen liegt (führt dann immer zum Ende)
  function restZug(S) {
    for (let i = 0; i < 7; i++) if (S.t[i].length && passtZiel(S, S.t[i][S.t[i].length - 1])) return i + 'f1';
    if (S.ablage.length && passtZiel(S, S.ablage[S.ablage.length - 1])) return 'wf1';
    return 'zzz';
  }
  // Antippen: Zielstapel zuerst, sonst eine passende Spalte (belegte vor leeren)
  function vonSelbst(S, q, n) {
    if (n === 1 && erlaubt(S, q + 'f1')) return q + 'f1';
    const ziele = [0, 1, 2, 3, 4, 5, 6].sort((a, b) => (S.t[b].length ? 1 : 0) - (S.t[a].length ? 1 : 0));
    for (const i of ziele) { const z = q + i + n.toString(14); if (!S.t[i].length && /\d/.test(q) && S.t[+q].length === n) continue; if (erlaubt(S, z)) return z; }
    return null;
  }
  g.SOLITAER = { geben, erlaubt, ziehen, nachspielen, fertig, allesOffen, restZug, vonSelbst, farbe, rang, rot };
})(typeof window !== 'undefined' ? window : globalThis);
