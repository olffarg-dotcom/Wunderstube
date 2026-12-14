/* Einstellungen → Speicherplatz: je Buch sehen, wie viel Texte, Bilder und Hörbücher belegen; einzeln laden oder löschen.
   Der Spielstand liegt getrennt (localStorage) und bleibt beim Löschen immer erhalten.
   Kapitel 1 und die Buchübersicht bleiben auch nach „Buch entfernen“, damit das Spiel offline startet. */
(function () {
  'use strict';
  const $ = (...a) => Spiel.hilfen.$(...a);
  const NAMEN = { daten: 'Texte und Rätsel', bilder: 'Bilder', hoerbuch: 'Hörbuch (Spieltexte)', original: 'Original-Hörbuch' };
  const mb = b => b < 100 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(b < 10485760 ? 1 : 0).replace('.', ',')} MB`;
  const behalten = url => /\/buecher\/[^/]+\/(?:buch\.js|kapitel\/k01\.js)$/.test(new URL(url).pathname);

  async function groesse(name) {
    if (!(await caches.has(name))) return { n: 0, bytes: 0 };
    const c = await caches.open(name), keys = await c.keys(); let bytes = 0, audio = 0;
    for (const k of keys) {
      if (/\.(m4a|mp3|ogg|opus)$/.test(k.url)) audio++;
      const r = await c.match(k); if (!r) continue;
      const l = +(r.headers.get('content-length') || 0);
      bytes += l || (await r.clone().blob()).size;
    }
    return { n: keys.length, bytes, audio };
  }
  async function loeschen(name) {
    if (!(await caches.has(name))) return;
    if (!/-daten$/.test(name)) { await caches.delete(name); return; } // ganzer Topf weg: gibt den Platz am schnellsten frei
    const c = await caches.open(name);
    for (const k of await c.keys()) if (!behalten(k.url)) await c.delete(k);
  }
  // Alles, was ein Buch zum Offline-Spielen braucht: Kapiteldateien + Szenen- und Lösungsbilder
  function dateienFuerUnterwegs(buch) {
    const s = new Set();
    for (const l of buch.levels) {
      s.add(Buecher.pfad(buch.id, l.kapitel));
      for (const b of [l.bild, l.bildLoesung]) if (b && !/\.svg$/.test(b)) s.add(b);
    }
    return [...s];
  }
  const hoerDateien = buch => Object.values(buch.audio || {}).flatMap(a => Object.values(a));
  const originalDateien = buch => Object.values(buch.originalAudio || {});
  const originalFrei = buch => !!((Spiel.konto.stand().originalFrei || {})[buch.id]) ||
    (Spiel.levels().length > 0 && buch.levels.every(l => (Spiel.konto.stand().sterne[l.id] || 0) > 0));
  async function laden(liste, status) {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    let n = 0, fehler = 0;
    for (const u of liste) {
      try {
        const c = await caches.open(SpeicherTeil.von(u).cache);
        if (!(await c.match(u))) { const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); }
      } catch (e) { fehler++; }
      n++; if (n % 5 === 0 || n === liste.length) status.textContent = `${n} von ${liste.length} geladen${fehler ? `, ${fehler} fehlgeschlagen` : ''}…`;
    }
    return fehler;
  }
  function frage(text, ja) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Bestätigen' },
      $('div', { class: 'karton' }, $('p', { text }),
        $('button', { class: 'haupt', text: 'Ja, löschen', onclick: () => { o.remove(); ja(); } }),
        $('button', { text: 'Abbrechen', onclick: () => o.remove() })));
    document.getElementById('spiel').append(o);
  }

  const offeneBuecher = new Set();
  // neu(): Einstellungen neu zeichnen (nach Löschen/Laden)
  function bereich(neu) {
    const p = (t, k = 'hinweis-klein') => $('p', { class: k, text: t });
    if (!('caches' in window) || location.protocol === 'file:') return $('div', {}, p('Den Speicherplatz verwaltet das Spiel nur in der installierten App bzw. über die Internetadresse.'));
    const gesamt = p('Wird berechnet…'), kern = p('');
    const box = $('div', { class: 'speicher' }, gesamt, p('Der Spielstand bleibt beim Löschen immer erhalten. Gelöschtes wird bei Bedarf neu geladen (dafür braucht es Internet).'));
    (async () => {
      if (navigator.storage && navigator.storage.estimate) {
        const e = await navigator.storage.estimate();
        const fest = navigator.storage.persisted ? await navigator.storage.persisted() : false;
        gesamt.textContent = `Belegt: ${mb(e.usage || 0)}${e.quota ? ` · erlaubt bis ca. ${mb(Math.max(0, e.quota - e.usage))}` : ''}${fest ? ' · dauerhaft gesichert' : ''}`;
      } else gesamt.textContent = '';
      const k = await groesse(SpeicherTeil.KERN); kern.textContent = `Programm und Wunderstube-Spiele: ${mb(k.bytes)}`;
    })().catch(() => { gesamt.textContent = ''; });
    box.append(kern);
    // Bildgröße wählen (gilt für alle Bücher mit Handy-Bildern)
    const g = Buecher.bildGroesse(), wahl = (wert, text) => $('label', { class: 'einst-wahl' },
      $('input', { type: 'radio', name: 'bildgroesse', checked: g === wert, onchange: () => Buecher.setzeBildGroesse(wert) }), $('span', { text }));
    box.append($('div', { class: 'speicher-wahl' }, $('b', { text: 'Bildgröße' }),
      wahl('klein', 'Sparsam – Handy (ca. 25 MB je Buch)'), wahl('gross', 'Hoch – Tablet (ca. 75 MB je Buch)'),
      p('Nach dem Wechsel werden Bilder in der neuen Größe geladen; die alten kannst du unter „Bilder löschen“ entfernen.')));
    for (const buch of Buecher.alle()) {
      const zeilen = $('div', { class: 'speicher-teile' }), status = p('');
      // Jedes Buch klappt einzeln auf; Größe steht schon in der Kopfzeile. Offen bleibt offen nach dem Neuzeichnen.
      const kopfGroesse = $('span', { class: 'hinweis-klein' });
      const karte = $('details', { class: 'speicher-buch', open: offeneBuecher.has(buch.id) },
        $('summary', {}, $('h3', { text: buch.titel }), kopfGroesse), zeilen);
      karte.addEventListener('toggle', () => { if (karte.open) offeneBuecher.add(buch.id); else offeneBuecher.delete(buch.id); });
      (async () => {
        let summe = 0;
        for (const teil of SpeicherTeil.TEILE) {
          const name = SpeicherTeil.cacheName(buch.id, teil), g = await groesse(name);
          summe += g.bytes;
          // Hörbücher: geladene Aufnahmen von allen zählen; ohne Aufnahmen „nicht geladen, ca. … MB“
          const alle = teil === 'hoerbuch' ? hoerDateien(buch).length : teil === 'original' ? originalDateien(buch).length : 0;
          if (!g.n && !alle && teil !== 'daten' && teil !== 'bilder') continue;
          let wert = g.n ? mb(g.bytes) : '–';
          if (alle) {
            const gesamt = (buch.audioGroesse || {})[teil] || 0;
            wert = g.audio ? `${mb(g.bytes)} · ${g.audio} von ${alle} Teilen geladen` : `nicht geladen${gesamt ? ` (ca. ${mb(gesamt)})` : ''}`;
          }
          zeilen.append($('div', { class: 'speicher-zeile' },
            $('span', { text: `${NAMEN[teil]}: ${wert}` }),
            g.n && teil !== 'daten' ? $('button', { class: 'klein', text: 'Löschen', onclick: () => frage(`${NAMEN[teil]} von „${buch.titel}“ löschen?`, () => loeschen(name).then(neu)) }) : null));
        }
        zeilen.append($('div', { class: 'speicher-zeile summe' }, $('b', { text: `Zusammen: ${mb(summe)}` })));
        kopfGroesse.textContent = `${mb(summe)} auf dem Gerät`;
      })().catch(() => {});
      const laden1 = $('button', { class: 'haupt', text: '⤓ Für unterwegs laden', onclick: async () => {
        laden1.disabled = true; const f = await laden(dateienFuerUnterwegs(buch), status);
        status.textContent = f ? `Fertig, aber ${f} Dateien fehlen (Internet prüfen und erneut tippen).` : 'Fertig: Das Buch ist komplett auf dem Gerät.';
        laden1.disabled = false; if (window.Klang && !f) Klang.ereignis('erfolg'); setTimeout(neu, 1500);
      } });
      const weg = $('button', { text: 'Buch vom Gerät entfernen', onclick: () => frage(`Bilder, Texte und Hörbücher von „${buch.titel}“ vom Gerät löschen? Kapitel 1 und dein Spielstand bleiben.`,
        () => Promise.all(SpeicherTeil.TEILE.map(t => loeschen(SpeicherTeil.cacheName(buch.id, t)))).then(neu)) });
      const hd = hoerDateien(buch);
      const laden2 = hd.length ? $('button', { text: `⤓ Hörbuch laden (${hd.length} Teile${(buch.audioGroesse || {}).hoerbuch ? `, ca. ${mb(buch.audioGroesse.hoerbuch)}` : ''})`, onclick: async () => {
        laden2.disabled = true; const f = await laden(hd, status);
        status.textContent = f ? `Fertig, aber ${f} Teile fehlen (Internet prüfen und erneut tippen).` : 'Fertig: Das Hörbuch ist auf dem Gerät und läuft auch ohne Internet.';
        laden2.disabled = false; setTimeout(neu, 1500);
      } }) : null;
      const od = originalFrei(buch) ? originalDateien(buch) : [];
      const laden3 = od.length ? $('button', { text: `⤓ Original-Hörbuch laden (${od.length} Teile${(buch.audioGroesse || {}).original ? `, ca. ${mb(buch.audioGroesse.original)}` : ''})`, onclick: async () => {
        laden3.disabled = true; const f = await laden(od, status);
        status.textContent = f ? `Fertig, aber ${f} Teile fehlen (Internet prüfen und erneut tippen).` : 'Fertig: Das Original-Hörbuch ist auf dem Gerät und läuft auch ohne Internet.';
        laden3.disabled = false; setTimeout(neu, 1500);
      } }) : null;
      karte.append(p(`Komplett ca. ${mb(Object.values(buch.kapitelGroesse || {}).reduce((a, b) => a + b, 0) + dateienFuerUnterwegs(buch).filter(u => !/buecher\//.test(u)).length * (Buecher.bildGroesse() === 'klein' && buch.bilderKlein ? 125 : 360) * 1024)} (geschätzt, ohne Hörbücher)`), ...[laden1, laden2, laden3, weg, status].filter(Boolean));
      box.append(karte);
    }
    return box;
  }
  window.Speicher = { bereich, groesse, loeschen, mb };
})();
