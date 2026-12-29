/* Einstellungen → Speicherplatz: je Buch sehen, was auf dem Gerät liegt und offline läuft; laden oder löschen.
   Vier Zeilen je Buch: Geschichte (Kapiteltexte und Bilder), Hörbuch zum Spiel, Original-Hörbuch, Buch zum Lesen (Text; Bilder zählen zur Geschichte).
   Die Zwischenspeicher gehören zum Paket (js/speicherteil.js, z. B. buch-nautilus-original). Ein Paket kann mehrere
   Bücher enthalten (Nautilus Teil I und II), deshalb wird hier immer über die Dateiliste des Buches gezählt und gelöscht.
   Dateigrößen: buecher/<paket>/groessen.json (tools/bundle.mjs). Beim Hören bleiben nur die vorgeladenen nächsten Abschnitte liegen (js/hoerbuch.js), das laufende Audio selbst kommt als Teilabruf (sw.js).
   Der Spielstand liegt getrennt (localStorage) und bleibt beim Löschen immer erhalten. */
(function () {
  'use strict';
  const $ = (...a) => Spiel.hilfen.$(...a);
  const TEILE = ['spiel', 'hoerbuch', 'original', 'lesen'];
  const NAMEN = { spiel: 'Geschichte mit Bildern', hoerbuch: 'Hörbuch zum Spiel', original: 'Original-Hörbuch', lesen: 'Buch zum Lesen' };
  const NENNENSWERT = 100 * 1024; // darunter „nichts geladen“: einzelne Textdateien, die das Spiel ohnehin mitbringt
  const zahl = (n, stellen) => n.toFixed(stellen).replace('.', ',');
  const mb = b => { const m = b / 1048576; return m >= 1024 ? `${zahl(m / 1024, 1)} GB` : m >= 10 ? `${Math.round(m)} MB` : `${zahl(m, 1)} MB`; };
  const BASIS = new URL('./', location.href).href;
  const andereGroesse = u => (/\/klein\/[^/]+$/.test(u) ? u.replace(/\/klein\/([^/]+)$/, '/$1') : u.replace(/\/([^/]+)$/, '/klein/$1'));

  // ---------- Was gehört zu einem Buch? ----------
  const originalFrei = buch => { const st = Spiel.konto.stand(); return !!(st.originalFrei || {})[buch.id] || (buch.levels.length > 0 && buch.levels.every(l => (st.sterne[l.id] || 0) > 0)); };
  // Je Kapitel eine Dateiliste: [{ dateien, ids }]; ids = Level bzw. Abschnitte, um die Hörstelle zu finden
  function kapitelListen(buch, teil) {
    if (teil === 'original') return (buch.original || []).map(k => ({ ids: k.teile,
      dateien: [`buecher/${buch.paket}/original/${k.id}.js`, ...k.teile.map(t => (buch.originalAudio || {})[t]).filter(Boolean)] }))
      .filter(k => k.dateien.length > 1);
    if (teil === 'lesen') return ((buch.lesen || {}).kapitel || []).map(k => ({ ids: [k.id], dateien: [`buecher/${buch.paket}/lesen/${k.id}.js`] }));
    const kap = new Map();
    for (const l of buch.levels) {
      if (!kap.has(l.kapitel)) kap.set(l.kapitel, { ids: [], dateien: teil === 'spiel' ? [Buecher.pfad(buch.id, l.kapitel)] : [] });
      const k = kap.get(l.kapitel); k.ids.push(l.id);
      k.dateien.push(...(teil === 'spiel' ? [l.bild, l.bildLoesung].filter(b => b && !/\.svg$/.test(b)) : Object.values((buch.audio || {})[l.id] || {})));
    }
    return [...kap.values()].filter(k => k.dateien.length);
  }
  // Reihenfolge beim Laden: ab der gemerkten Hörstelle, danach der Rest. Die kleinen Textdateien des Originals zuerst,
  // weil das Hörbuch beim Start die Texte aller folgenden Kapitel braucht.
  function ladeliste(buch, teil) {
    let kap = kapitelListen(buch, teil);
    const pos = teil === 'lesen' ? null : ((Spiel.konto.stand().hoerPos || {})[(teil === 'original' ? 'original:' : 'spiel:') + buch.id] || {}).pos;
    const ab = teil !== 'spiel' && pos ? kap.findIndex(k => k.ids.includes(pos.split(':')[0])) : 0;
    if (ab > 0) kap = [...kap.slice(ab), ...kap.slice(0, ab)];
    const alle = [...new Set(kap.flatMap(k => k.dateien))];
    return [...alle.filter(u => /\.js$/.test(u)), ...alle.filter(u => !/\.js$/.test(u))];
  }

  // ---------- Was liegt auf dem Gerät? ----------
  const groessen = {}; // Paket → Promise { Datei: Bytes }
  function groessenVon(paket) {
    if (!groessen[paket]) groessen[paket] = fetch(`buecher/${paket}/groessen.json`).then(r => { if (!r.ok) throw 0; return r.json(); })
      .catch(() => { delete groessen[paket]; return {}; });
    return groessen[paket];
  }
  async function vorhandeneDateien() {
    const da = new Set();
    for (const name of await caches.keys()) {
      if (!name.startsWith('buch-')) continue;
      for (const k of await (await caches.open(name)).keys()) da.add(k.url.replace(BASIS, '').replace(/[?#].*$/, ''));
    }
    return da;
  }
  async function bytes(liste, karte) {
    let summe = 0;
    for (const u of liste) {
      if (karte[u] != null) { summe += karte[u]; continue; }
      const r = await caches.match(u); if (r) summe += (await r.blob()).size; // Größe unbekannt: nachmessen
    }
    return summe;
  }
  async function standVon(buch, teil, da) {
    const karte = await groessenVon(buch.paket), kap = kapitelListen(buch, teil), alle = [...new Set(kap.flatMap(k => k.dateien))];
    const hier = alle.filter(u => da.has(u)), fehlt = alle.filter(u => !da.has(u));
    const andere = teil === 'spiel' ? alle.map(andereGroesse).filter(u => da.has(u) && !alle.includes(u)) : [];
    const belegt = await bytes(hier, karte), belegtAndere = await bytes(andere, karte);
    // Hörbuch zählt erst mit einer Aufnahme: Die Texte des Originals lädt das Spiel schon beim Hören
    const merklich = belegt + belegtAndere >= NENNENSWERT && (teil === 'spiel' || teil === 'lesen' || hier.some(u => !/\.js$/.test(u)));
    return { alle, fehlt, andere, da: merklich, summe: merklich ? belegt + belegtAndere : 0, belegtAndere, kapitel: kap.length, fertig: kap.filter(k => k.dateien.every(u => da.has(u))).length,
      offen: fehlt.every(u => karte[u] != null) ? fehlt.reduce((s, u) => s + karte[u], 0) : 0 };
  }
  async function loeschen(dateien) {
    const jeTopf = {};
    for (const u of dateien) (jeTopf[SpeicherTeil.von(u).cache] = jeTopf[SpeicherTeil.von(u).cache] || []).push(u);
    for (const [name, liste] of Object.entries(jeTopf)) {
      if (!(await caches.has(name))) continue;
      const c = await caches.open(name);
      await Promise.all(liste.map(u => c.delete(u, { ignoreSearch: true })));
      if (!(await c.keys()).length) await caches.delete(name);
    }
  }

  // ---------- Laden (läuft weiter, wenn man die Einstellungen verlässt) ----------
  const laeufe = new Map(); // „buchId:teil“ → { text, stopp, anzeige }
  const meldungen = new Map(); // Ergebnis des letzten Ladens
  async function laden(buch, teil, neu) {
    const key = buch.id + ':' + teil, lauf = { text: 'Wird geladen…', stopp: false, anzeige: null };
    if (laeufe.has(key)) return;
    laeufe.set(key, lauf); meldungen.delete(key); neu();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    let sperre = null; // Bildschirm anlassen: bei dunklem Bildschirm hält das Handy das Laden an
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(s => { if (laeufe.get(key) === lauf) sperre = s; else s.release(); }).catch(() => {});
    let fehler = 0, voll = false;
    try {
      const karte = await groessenVon(buch.paket), da = await vorhandeneDateien();
      const liste = ladeliste(buch, teil).filter(u => !da.has(u)), ziel = liste.reduce((s, u) => s + (karte[u] || 0), 0);
      let n = 0, geladen = 0, naechste = 0;
      const arbeiter = async () => {
        while (naechste < liste.length && !lauf.stopp && !voll) {
          const u = liste[naechste++];
          try {
            const r = await fetch(u); if (!r.ok) throw new Error('nicht geladen');
            await (await caches.open(SpeicherTeil.von(u).cache)).put(u, r);
            geladen += karte[u] || 0;
          } catch (e) { fehler++; if (e && e.name === 'QuotaExceededError') voll = true; }
          n++; lauf.text = ziel ? `${mb(geladen)} von ${mb(ziel)} geladen…` : `${n} von ${liste.length} Dateien geladen…`;
          if (lauf.anzeige) lauf.anzeige.textContent = lauf.text;
        }
      };
      await Promise.all([arbeiter(), arbeiter(), arbeiter()]);
    } catch (e) { fehler++; }
    laeufe.delete(key); if (sperre) sperre.release().catch(() => {});
    if (voll) meldungen.set(key, 'Der Speicher des Geräts ist voll. Lösche etwas und lade dann weiter.');
    else if (fehler) meldungen.set(key, 'Es fehlt noch etwas. Prüfe das Internet und tippe noch einmal auf Laden.');
    else if (!lauf.stopp && window.Klang) Klang.ereignis('erfolg');
    neu();
  }
  function frage(text, ja) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Bestätigen' },
      $('div', { class: 'karton' }, $('p', { text }),
        $('button', { class: 'haupt', text: 'Ja, löschen', onclick: () => { o.remove(); ja(); } }),
        $('button', { text: 'Abbrechen', onclick: () => o.remove() })));
    document.getElementById('spiel').append(o);
  }

  // ---------- Anzeige ----------
  const offeneBuecher = new Set();
  const p = (t, k = 'hinweis-klein') => $('p', { class: k, text: t });
  function zeile(buch, teil, s, neu) {
    const key = buch.id + ':' + teil, lauf = laeufe.get(key), ton = teil === 'hoerbuch' || teil === 'original';
    const gesperrt = (teil === 'original' || teil === 'lesen') && !originalFrei(buch), belegt = s.summe, da = s.da;
    const text = !s.fehlt.length ? `✓ Vollständig auf dem Gerät · ${mb(belegt)}`
      : da ? `${s.fertig ? `${s.fertig} von ${s.kapitel} Kapiteln` : 'Ein Teil'} auf dem Gerät · ${mb(belegt)}`
        : gesperrt ? '🔒 Noch nicht freigeschaltet: erst die Geschichte durchspielen. Antippen, um einen Code einzugeben.'
          : ton ? 'Nicht auf diesem Gerät. Beim Hören kommt es aus dem Internet.' : `Noch nichts auf diesem Gerät. Wird beim ${teil === 'lesen' ? 'Lesen' : 'Spielen'} geladen.`;
    const stand = p(lauf ? lauf.text : text); if (lauf) lauf.anzeige = stand;
    if (gesperrt && buch.originalCodeHash) stand.addEventListener('click', () => Hoerbuch.codeFenster(buch, neu));
    const knoepfe = lauf ? [$('button', { class: 'klein', text: 'Anhalten', onclick: e => { lauf.stopp = true; e.target.disabled = true; } })] : [
      s.fehlt.length && !gesperrt ? $('button', { class: 'klein', 'aria-label': `${NAMEN[teil]} laden`, text: `⤓ ${da ? 'Rest laden' : 'Laden'}${s.offen ? ` (${mb(s.offen)})` : ''}`, onclick: () => laden(buch, teil, neu) }) : null,
      da ? $('button', { class: 'klein', 'aria-label': `${NAMEN[teil]} löschen`, text: 'Löschen', onclick: () => frage(`${NAMEN[teil]} von „${buch.titel}“ vom Gerät löschen (${mb(belegt)})? Dein Spielstand bleibt.`,
        () => { meldungen.delete(key); loeschen([...s.alle, ...s.andere]).then(neu); }) }) : null].filter(Boolean);
    return $('div', { class: 'speicher-teil' }, $('b', { text: NAMEN[teil] }), stand,
      meldungen.has(key) ? p(meldungen.get(key)) : null, knoepfe.length ? $('div', { class: 'speicher-knoepfe' }, ...knoepfe) : null);
  }
  function bereich() {
    if (!('caches' in window) || location.protocol === 'file:') return $('div', {}, p('Den Speicherplatz verwaltet das Spiel nur in der installierten App bzw. über die Internetadresse.'));
    const box = $('div', { class: 'speicher' }, p('Wird berechnet…'));
    let nr = 0;
    async function neu() {
      const meine = ++nr, da = await vorhandeneDateien();
      const buecher = await Promise.all(Buecher.alle().map(async buch => ({ buch, teile: await Promise.all(TEILE.map(t => standVon(buch, t, da))) })));
      const schaetzung = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate().catch(() => null) : null;
      if (meine !== nr) return; // inzwischen neuer gezeichnet
      const karten = buecher.map(({ buch, teile }) => {
        const summe = teile.reduce((a, s) => a + s.summe, 0);
        const karte = $('details', { class: 'speicher-buch', open: offeneBuecher.has(buch.id) },
          $('summary', {}, $('h3', { text: buch.titel }), $('span', { class: 'speicher-belegt' + (summe ? '' : ' leer'), text: summe ? `${mb(summe)} auf diesem Gerät` : 'Nichts auf diesem Gerät' })),
          ...TEILE.map((t, i) => (teile[i].alle.length ? zeile(buch, t, teile[i], neu) : null)));
        karte.addEventListener('toggle', () => { if (karte.open) offeneBuecher.add(buch.id); else offeneBuecher.delete(buch.id); });
        return karte;
      });
      // Bildgröße (gilt für alle Bücher mit Handy-Bildern); nach einem Wechsel bleiben die alten Bilder liegen
      const g = Buecher.bildGroesse(), wahl = (wert, text) => $('label', { class: 'einst-wahl' },
        $('input', { type: 'radio', name: 'bildgroesse', checked: g === wert, onchange: () => Buecher.setzeBildGroesse(wert) }), $('span', { text }));
      const alte = buecher.flatMap(b => b.teile[0].andere), alteBytes = buecher.reduce((a, b) => a + b.teile[0].belegtAndere, 0);
      box.replaceChildren(...[
        schaetzung && schaetzung.usage ? p(`Das ganze Spiel belegt auf diesem Gerät ${mb(schaetzung.usage)}${schaetzung.quota ? `, frei sind noch etwa ${mb(Math.max(0, schaetzung.quota - schaetzung.usage))}` : ''}.`, 'speicher-gesamt') : null,
        p('Handy und Tablet speichern getrennt: Hier steht nur, was auf diesem Gerät liegt. Beim Spielen und Hören bleibt ein Teil davon gespeichert. Für unterwegs lade ein Buch vorher ganz. Hörbücher laden ab deiner Hörstelle, du kannst jederzeit anhalten.'),
        ...karten,
        $('div', { class: 'speicher-wahl' }, $('b', { text: 'Bildgröße' }),
          wahl('klein', 'Sparsam, für Handys'), wahl('gross', 'Hoch, für Tablets (etwa dreimal so viel Platz)'),
          alteBytes >= NENNENSWERT ? $('button', { text: `Bilder in der anderen Größe löschen (${mb(alteBytes)})`, onclick: () => loeschen(alte).then(neu) }) : null)
      ].filter(Boolean));
    }
    neu().catch(() => box.replaceChildren(p('Der Speicherplatz lässt sich gerade nicht berechnen.')));
    return box;
  }
  // ---------- Geändertes nachladen ----------
  // Neu aufgenommene oder berichtigte Dateien behalten ihren Namen, und gespeichertes Audio kommt immer aus dem Zwischenspeicher (sw.js).
  // Deshalb beim Start die gespeicherte Größe mit groessen.json vergleichen und Abweichendes ersetzen. Die alte Datei
  // bleibt liegen, bis die neue vollständig da ist (ohne Netz ändert sich nichts). cache: 'reload' geht am Service Worker vorbei.
  async function groesseVon(r) {
    const n = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length');
    return n || (await r.blob()).size;
  }
  // Je Zwischenspeicher merken, mit welcher Größenliste er schon verglichen wurde: Alles Nachmessen bei jedem Start wäre bei Stunden von Audio zu viel.
  const GEPRUEFT = 'wunderstube-frisch';
  const kennung = k => { let h = 5381; for (const z of JSON.stringify(k)) h = (h * 33 ^ z.charCodeAt(0)) >>> 0; return h; };
  let frischt = false;
  async function auffrischen() {
    if (frischt || !window.caches || navigator.onLine === false || !/^http/.test(location.protocol)) return;
    frischt = true; let ersetzt = 0, geprueft = {};
    try { geprueft = JSON.parse(localStorage.getItem(GEPRUEFT)) || {}; } catch (e) { /* von vorn */ }
    try {
      for (const name of await caches.keys()) {
        const m = name.match(/^buch-(.+)-(bilder|hoerbuch|original)$/); if (!m) continue;
        const karte = await groessenVon(m[1]), jetzt = kennung(karte); if (geprueft[name] === jetzt) continue;
        const c = await caches.open(name); let offen = 0;
        for (const k of await c.keys()) {
          const u = k.url.replace(BASIS, '').replace(/[?#].*$/, ''), soll = karte[u];
          if (!soll || /\.js$/.test(u)) continue; // Textdateien überträgt der Server gepackt, sie werden ohnehin frisch geholt
          const alt = await c.match(k); if (!alt || await groesseVon(alt) === soll) continue;
          const lauf = window.Hoerbuch && Hoerbuch._lauf;
          if (lauf && lauf.ton && lauf.ton.src === k.url) { offen++; continue; } // läuft gerade: beim nächsten Start
          try {
            const r = await fetch(u, { cache: 'reload' }); if (r.status !== 200) { offen++; continue; }
            const b = await r.blob(); if (b.size !== soll) { offen++; continue; } // Server oder Liste noch nicht auf demselben Stand
            await c.put(k, new Response(b, { headers: { 'content-type': r.headers.get('content-type') || b.type, 'content-length': String(b.size) } })); ersetzt++;
          } catch (e) { offen++; /* kein Netz oder Speicher voll: alte Fassung bleibt */ }
        }
        if (!offen) try { geprueft[name] = jetzt; localStorage.setItem(GEPRUEFT, JSON.stringify(geprueft)); } catch (e) { /* dann beim nächsten Start noch einmal */ }
      }
    } catch (e) { /* Zwischenspeicher nicht lesbar */ }
    frischt = false; window.Speicher.aufgefrischt = { ersetzt };
  }
  window.addEventListener('load', () => setTimeout(auffrischen, 2000));
  window.addEventListener('online', () => setTimeout(auffrischen, 2000));
  window.Speicher = { bereich, auffrischen };
})();
