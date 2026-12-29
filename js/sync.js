/* Spielstand sichern und abgleichen.
   1) Als Datei sichern / laden (funktioniert immer, auch ohne Internet).
   2) Google-Synchronisation über den versteckten App-Ordner in Google Drive (Bereich drive.appdata, laut Google „nicht sensibel“).
      Einmal verbinden, danach läuft alles von selbst (Florian 29.12.2026): Die Dauer-Erlaubnis liegt verschlüsselt in einem Cookie,
      das nur die Serverfunktion functions/api/google/[aktion].js lesen kann. Sie gibt dem Spiel daraus kurze Erlaubnisse (rund 1 Stunde).
      Der Spielstand geht direkt vom Gerät zu Google Drive. Einrichtung: LIESMICH.md, Abschnitt Google-Synchronisation.
   Regel beim Abgleich: Es gilt der zuletzt geänderte Stand. Haben sich seit dem letzten Abgleich beide Seiten geändert, wird gefragt. */
(function () {
  'use strict';
  const DIENST = '/api/google/'; // Serverfunktion
  const ORTE = ['wunderstube.fabelfunk.de', 'localhost']; // nur hier kennt Google die Rückkehr-Adresse
  const DATEI = 'spielstand.json';
  const META = 'geschichten-spiel.sync.v1'; // { an, letzter (Zeitpunkt), stand (geaendert beim letzten Abgleich), dateiId, getrennt (Google verlangt neue Verbindung), geraet (Name dieses Geräts), online: { geaendert, geraet } }
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;

  let meta = {};
  try { meta = JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { meta = {}; }
  const merken = () => { try { localStorage.setItem(META, JSON.stringify(meta)); } catch (e) { /* privat */ } };
  const eingerichtet = () => /^https?:$/.test(location.protocol) && ORTE.includes(location.hostname);
  const zeit = t => new Date(t).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' });
  function geraetVermutet() {
    const ua = navigator.userAgent || '';
    if (/iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iPad';
    if (/iPhone/.test(ua)) return 'iPhone';
    if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'Android-Handy' : 'Android-Tablet';
    return /Windows/.test(ua) ? 'Windows-PC' : /Mac/.test(ua) ? 'Mac' : 'PC';
  }
  const geraet = () => meta.geraet || geraetVermutet();

  // ---------- Datei ----------
  function alsDatei() {
    const st = K.stand(), text = JSON.stringify(st, null, 1);
    const a = $('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: `wunderstube-spielstand-${new Date().toLocaleDateString('sv')}.json` });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function ausDatei(danach) {
    const inp = $('input', { type: 'file', accept: 'application/json,.json', style: 'display:none' });
    inp.addEventListener('change', async () => {
      const f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
      let neu = null; try { neu = JSON.parse(await f.text()); } catch (e) { /* ungültig */ }
      if (!neu || neu.version !== 1 || !neu.sterne || typeof neu.sterne !== 'object') { melden('Diese Datei ist kein Spielstand.', 3000); return; }
      frage('Spielstand laden?', [`In der Datei: ${zusammenfassung(neu)}`, `Auf diesem Gerät: ${zusammenfassung(K.stand())}`, 'Der Stand auf diesem Gerät wird ersetzt.'],
        [['Laden', () => { K.ersetzen(neu); melden('Spielstand geladen'); danach && danach(); }, true], ['Abbrechen', null]]);
    });
    document.body.append(inp); inp.click();
  }
  // Eigene Meldung statt Spiel.meldung: hängt nicht am Schirm, den der Start noch einmal neu zeichnet
  function melden(text, ms = 1800) {
    const m = $('div', { class: 'meldung', role: 'status', text });
    document.body.append(m); setTimeout(() => m.remove(), ms);
  }
  function zusammenfassung(st) {
    const sterne = Object.values(st.sterne || {}).reduce((a, b) => a + b, 0);
    const zv = Object.values(st.zv || {}).reduce((a, d) => a + Object.values(d.sterne || {}).reduce((x, y) => x + y, 0), 0);
    const wann = st.geaendert ? zeit(st.geaendert) : 'unbekannt';
    return `${sterne} ★ Geschichte, ${zv} ★ Wunderstube, ${st.perlen || 0} Perlen (Stand ${wann})`;
  }
  function frage(titel, zeilen, knoepfe) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': titel },
      $('div', { class: 'karton' }, $('h2', { text: titel }), zeilen.map(z => $('p', { text: z })),
        knoepfe.map(([t, f, haupt]) => $('button', { class: haupt ? 'haupt' : '', text: t, onclick: () => { o.remove(); f && f(); } }))));
    document.body.append(o); // nicht in #spiel: ein Schirmwechsel darf eine offene Frage nicht wegwischen
  }

  // ---------- Google ----------
  let token = null, tokenBis = 0, holt = null;
  const tokenGueltig = () => token && Date.now() < tokenBis - 60000;
  const verbunden = () => eingerichtet() && meta.an && !meta.getrennt;
  const dienst = aktion => fetch(DIENST + aktion, { method: 'POST', headers: { 'X-Requested-With': 'Wunderstube' } });
  const verbinden = () => { location.href = DIENST + 'verbinden'; }; // ganze Seite statt Fenster: klappt auch in der Android-App
  // Kurze Erlaubnis still erneuern, ohne Anmeldefenster
  function tokenHolen() {
    if (tokenGueltig()) return Promise.resolve();
    return holt || (holt = (async () => {
      const r = await dienst('erneuern');
      let j = {}; try { j = await r.json(); } catch (e) { /* keine Serverfunktion */ }
      if (r.status === 401 && j.fehler === 'neu_verbinden') { meta.getrennt = true; merken(); const e = new Error('Bitte einmal neu mit Google verbinden'); e.neu = true; throw e; }
      if (!r.ok || !j.token) throw new Error('Verbindung zu Google gerade nicht möglich');
      token = j.token; tokenBis = Date.now() + j.gueltig * 1000;
    })().finally(() => { holt = null; }));
  }
  async function api(pfad, opt = {}) {
    const r = await fetch('https://www.googleapis.com' + pfad, Object.assign({}, opt, { headers: Object.assign({ Authorization: 'Bearer ' + token }, opt.headers || {}) }));
    if (r.status === 401) { token = null; throw new Error('Anmeldung abgelaufen'); }
    if (!r.ok) throw new Error('Google Drive: Fehler ' + r.status);
    return r;
  }
  async function dateiFinden() {
    const r = await api(`/drive/v3/files?spaces=appDataFolder&fields=files(id,modifiedTime)&q=${encodeURIComponent(`name='${DATEI}'`)}`);
    const j = await r.json(); return (j.files && j.files[0]) || null;
  }
  async function hochladen() {
    const st = K.stand(), wann = st.geaendert || 0; // Zeitpunkt vor dem Senden merken: Änderungen während des Sendens gelten danach als neu
    const text = JSON.stringify(Object.assign({}, st, { geraet: geraet() })), keepalive = text.length < 50000; // darf nach dem Schließen zu Ende laufen
    if (meta.dateiId) {
      try { await api(`/upload/drive/v3/files/${meta.dateiId}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text, keepalive }); return fertig(wann, geraet()); }
      catch (e) { if (!/404/.test(e.message)) throw e; meta.dateiId = null; } // Datei gelöscht → neu anlegen
    }
    const grenze = 'ws' + Math.random().toString(36).slice(2);
    const body = `--${grenze}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name: DATEI, parents: ['appDataFolder'] })}\r\n--${grenze}\r\nContent-Type: application/json\r\n\r\n${text}\r\n--${grenze}--`;
    const r = await api('/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${grenze}` }, body });
    meta.dateiId = (await r.json()).id; fertig(wann, geraet());
  }
  // von: Gerät, von dem der Online-Stand stammt
  function fertig(wann, von) { meta.letzter = Date.now(); meta.stand = wann; meta.online = { geaendert: wann, geraet: von || null }; merken(); }

  // Abgleich: neuerer Stand gewinnt; bei Änderungen auf beiden Seiten fragen. danach(geaendert) zeichnet neu.
  // still: von selbst ausgelöst. Dann keine Erfolgsmeldung fürs Hochladen, und mitten im Spiel vor dem Übernehmen fragen.
  let laeuft = null; // nie zwei Abgleiche gleichzeitig
  function abgleichen(danach, still) {
    if (laeuft) return laeuft;
    return (laeuft = abgleichenEchter(danach, still).finally(() => { laeuft = null; }));
  }
  async function abgleichenEchter(danach, still) {
    await tokenHolen();
    const datei = await dateiFinden();
    if (!datei) { meta.dateiId = null; await hochladen(); return danach && danach(false); }
    meta.dateiId = datei.id;
    const fern = await (await api(`/drive/v3/files/${datei.id}?alt=media`)).json();
    const von = fern.geraet; delete fern.geraet;
    const lokal = K.stand(), lg = lokal.geaendert || 0, fg = fern.geaendert || 0, basis = meta.stand || 0;
    meta.online = { geaendert: fg, geraet: von || null }; merken();
    if (fg === lg) { fertig(lg, von); return danach && danach(false); }
    const lokalNeu = lg > basis, fernNeu = fg > basis;
    const nehmen = () => {
      if (!K.ersetzen(fern)) throw new Error('Der Online-Stand ist beschädigt');
      fertig(fg, von); melden('Spielstand aus Google übernommen'); danach && danach(true);
    };
    const behalten = async () => { await hochladen(); if (!still) melden('Spielstand in Google gesichert'); danach && danach(false); };
    if (fernNeu && !lokalNeu) {
      if (!still || document.querySelector('#spiel .bibliothek, #spiel .startseite')) return nehmen();
      return new Promise(ok => frage('Neuerer Spielstand gefunden', [`Online${von ? ` (${von})` : ''}: ${zusammenfassung(fern)}`, `Dieses Gerät: ${zusammenfassung(lokal)}`, 'Beim Übernehmen geht es auf der Startseite weiter.'],
        [['Übernehmen', () => ok(wagen(nehmen)), true], ['Später', () => ok()]]));
    }
    if (lokalNeu && !fernNeu) return behalten();
    // beide geändert (oder erster Abgleich mit vorhandenem Stand)
    // Erst nach der Wahl weitermachen (sonst würde das Neuzeichnen die Frage wegwischen)
    return new Promise(ok => frage('Welchen Spielstand behalten?', [`Google${von ? ` (${von})` : ''}: ${zusammenfassung(fern)}`, `Dieses Gerät: ${zusammenfassung(lokal)}`],
      [['Google-Stand nehmen', () => ok(wagen(nehmen)), fg > lg], ['Diesen Gerätestand behalten', () => ok(wagen(behalten)), lg >= fg]]));
  }
  const wagen = async f => { try { await f(); } catch (e) { fehlerZeigen(e); } };
  const fehlerZeigen = e => melden('Synchronisation: ' + (e && e.message || 'Fehler'), 3500);

  // Von selbst: beim Start, bei der Rückkehr in die App, 8 s nach jeder Änderung, sobald das Netz wieder da ist, beim Verlassen.
  // Ohne Netz bleibt alles still; der nächste Anlass holt es nach (der Stand auf dem Gerät ist immer gespeichert).
  let wartet = null, abgeglichen = false; // abgeglichen: seit Start bzw. Rückkehr einmal mit dem Online-Stand verglichen
  function vonSelbst() {
    if (!verbunden() || navigator.onLine === false) return Promise.resolve();
    return abgleichen(neu => { if (neu && window.Menue) Menue.start(); }, true).then(() => { abgeglichen = true; })
      .catch(e => { if (e.neu) melden('Google-Verbindung abgelaufen. Unter Einstellungen → Spielstand neu verbinden.', 6000); });
  }
  function geaendert() {
    if (!verbunden()) return;
    clearTimeout(wartet); wartet = setTimeout(() => { wartet = null; vonSelbst(); }, 8000);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { vonSelbst(); return; }
    // Beim Verlassen zählt jede Sekunde: ohne neuen Vergleich senden, aber nur, wenn seit der Rückkehr schon verglichen wurde
    if (wartet && abgeglichen && !laeuft && tokenGueltig() && verbunden()) { clearTimeout(wartet); wartet = null; hochladen().catch(() => {}); }
    abgeglichen = false;
  });
  window.addEventListener('online', () => vonSelbst());

  // Rückkehr von der Google-Anmeldung (/#google=…), sonst normaler Start. Erst nach DOMContentLoaded: vorher läuft Spiel.start() noch nicht.
  const rueckkehr = (/^#google=([a-z-]+)$/.exec(location.hash) || [])[1];
  if (rueckkehr) history.replaceState(null, '', location.pathname + location.search);
  if (rueckkehr === 'verbunden' && eingerichtet()) { meta.an = true; meta.getrennt = false; merken(); }
  document.addEventListener('DOMContentLoaded', () => {
    if (rueckkehr) melden({ verbunden: 'Mit Google verbunden. Ab jetzt wird von selbst gesichert.', abgebrochen: 'Anmeldung abgebrochen',
      'ohne-ordner': 'Bitte bei Google den Haken für die App-Daten setzen, sonst kann nichts gesichert werden.' }[rueckkehr] || 'Verbindung mit Google fehlgeschlagen. Bitte noch einmal versuchen.', 5000);
    vonSelbst();
  });

  // ---------- Bereich in den Einstellungen ----------
  function bereich(neuZeichnen) {
    const hinweis = text => $('p', { class: 'hinweis-klein', text });
    const status = $('p', { style: 'white-space:pre-line' });
    const zeichnen = () => { status.textContent = ['☁ Google-Synchronisation ist an. Es wird von selbst gesichert.',
      meta.online && meta.online.geaendert ? `Online-Stand: ${zeit(meta.online.geaendert)} Uhr${meta.online.geraet ? `, von „${meta.online.geraet}“` : ''}` : '',
      meta.letzter ? `Letzter Abgleich: ${zeit(meta.letzter)} Uhr` : ''].filter(Boolean).join('\n'); };
    zeichnen();
    if (verbunden()) vonSelbst().then(() => { if (meta.getrennt && status.isConnected) neuZeichnen(); else zeichnen(); }); // Anzeige auffrischen
    const aus = () => { dienst('trennen').catch(() => {}); token = null; meta.an = false; meta.getrennt = false; merken(); neuZeichnen(); };
    const g = !eingerichtet()
      ? [hinweis('Google-Synchronisation gibt es nur unter wunderstube.fabelfunk.de und in der App.')]
      : !meta.an
        ? [hinweis('Einmal mit deinem Google-Konto verbinden, danach wird dein Spielstand von selbst gesichert, auch für Handy, Tablet und PC zugleich. Gespeichert wird er in einem versteckten Ordner deines eigenen Google Drive.'),
           $('button', { class: 'haupt', text: 'Mit Google verbinden', onclick: verbinden })]
        : meta.getrennt
          ? [$('p', { text: 'Die Verbindung zu Google ist nicht mehr gültig. Bitte einmal neu verbinden. Dein Spielstand auf diesem Gerät ist sicher.' }),
             $('button', { class: 'haupt', text: 'Neu mit Google verbinden', onclick: verbinden }),
             $('button', { text: 'Synchronisation ausschalten', onclick: aus })]
          : [status,
             $('label', { class: 'hinweis-klein' }, 'Name dieses Geräts',
               $('input', { type: 'text', class: 'name-feld', maxlength: 30, value: geraet(), 'aria-label': 'Name dieses Geräts',
                 onchange: e => { meta.geraet = e.target.value.trim(); merken(); e.target.value = geraet(); } })),
             $('button', { class: 'haupt', text: 'Jetzt abgleichen', onclick: () => abgleichen(() => neuZeichnen()).then(() => melden('Abgeglichen')).catch(e => { fehlerZeigen(e); if (e.neu) neuZeichnen(); }) }),
             $('button', { text: 'Synchronisation ausschalten', onclick: aus })];
    return $('div', { class: 'sync google' }, g,
      $('div', { class: 'knopf-zeile' },
        $('button', { text: '⤓ Als Datei sichern', onclick: alsDatei }),
        $('button', { text: '⤒ Aus Datei laden', onclick: () => ausDatei(neuZeichnen) })),
      $('button', { class: 'gefahr', text: 'Spiel von vorn beginnen …', onclick: () => frage('Wirklich von vorn beginnen?',
        ['Alle Sterne, Perlen und Wunderstube-Level auf diesem Gerät werden gelöscht. Tipp: vorher „Als Datei sichern“.'],
        [['Ja, alles löschen', () => Spiel._zuruecksetzen()], ['Abbrechen', null, true]]) }));
  }

  window.Sync = { geaendert, bereich, abgleichen, alsDatei, ausDatei, _meta: () => meta, eingerichtet };
})();
