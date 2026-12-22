/* Spielstand sichern und abgleichen.
   1) Als Datei sichern / laden (funktioniert immer, auch ohne Internet).
   2) Google-Synchronisation über den versteckten App-Ordner in Google Drive (Bereich drive.appdata,
      Google stuft ihn als „nicht sensibel“ ein). Anmeldung mit Google Identity Services (Token im Browser, kein eigener Server).
      Eingeschaltet erst, wenn unten GOOGLE_CLIENT_ID eingetragen ist (OAuth-Client „Webanwendung“ in der Google Cloud Console,
      autorisierter JavaScript-Ursprung https://olffarg-dotcom.github.io). Anleitung: LIESMICH.md, Abschnitt Google-Synchronisation.
   Regel beim Abgleich: Es gilt der zuletzt geänderte Stand. Haben sich seit dem letzten Abgleich beide Seiten geändert, wird gefragt. */
(function () {
  'use strict';
  const GOOGLE_CLIENT_ID = '891249767746-gh4boaidggb433q0q95atbf4rr683mtq.apps.googleusercontent.com'; // z. B. '1234567890-abc123.apps.googleusercontent.com'
  const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
  const DATEI = 'spielstand.json';
  const META = 'geschichten-spiel.sync.v1'; // { an, letzter (Zeitpunkt), stand (geaendert beim letzten Abgleich), dateiId }
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;

  let meta = {};
  try { meta = JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { meta = {}; }
  const merken = () => { try { localStorage.setItem(META, JSON.stringify(meta)); } catch (e) { /* privat */ } };
  const eingerichtet = () => !!GOOGLE_CLIENT_ID;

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
      if (!neu || neu.version !== 1 || !neu.sterne || typeof neu.sterne !== 'object') { Spiel.meldung('Diese Datei ist kein Spielstand.', 3000); return; }
      frage('Spielstand laden?', [`In der Datei: ${zusammenfassung(neu)}`, `Auf diesem Gerät: ${zusammenfassung(K.stand())}`, 'Der Stand auf diesem Gerät wird ersetzt.'],
        [['Laden', () => { K.ersetzen(neu); Spiel.meldung('Spielstand geladen'); danach && danach(); }, true], ['Abbrechen', null]]);
    });
    document.body.append(inp); inp.click();
  }
  function zusammenfassung(st) {
    const sterne = Object.values(st.sterne || {}).reduce((a, b) => a + b, 0);
    const zv = Object.values(st.zv || {}).reduce((a, d) => a + Object.values(d.sterne || {}).reduce((x, y) => x + y, 0), 0);
    const wann = st.geaendert ? new Date(st.geaendert).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' }) : 'unbekannt';
    return `${sterne} ★ Geschichte, ${zv} ★ Wunderstube, ${st.perlen || 0} Perlen (Stand ${wann})`;
  }
  function frage(titel, zeilen, knoepfe) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': titel },
      $('div', { class: 'karton' }, $('h2', { text: titel }), zeilen.map(z => $('p', { text: z })),
        knoepfe.map(([t, f, haupt]) => $('button', { class: haupt ? 'haupt' : '', text: t, onclick: () => { o.remove(); f && f(); } }))));
    document.getElementById('spiel').append(o);
  }

  // ---------- Google ----------
  let token = null, tokenBis = 0, client = null, gisLaedt = null;
  const tokenGueltig = () => token && Date.now() < tokenBis - 60000;
  function gisLaden() {
    if (window.google && google.accounts && google.accounts.oauth2) return Promise.resolve();
    if (gisLaedt) return gisLaedt;
    return (gisLaedt = new Promise((ok, fehler) => {
      const s = $('script', { src: 'https://accounts.google.com/gsi/client', async: true });
      s.onload = () => ok(); s.onerror = () => { gisLaedt = null; fehler(new Error('Google-Anmeldung nicht erreichbar')); };
      document.head.append(s);
    }));
  }
  // Token holen. Muss aus einer Berührung heraus aufgerufen werden (sonst blockt der Browser das Anmeldefenster).
  function anmelden(erstmals) {
    return gisLaden().then(() => new Promise((ok, fehler) => {
      client = client || google.accounts.oauth2.initTokenClient({ client_id: GOOGLE_CLIENT_ID, scope: SCOPE, callback: () => {} });
      client.callback = r => {
        if (r.error) return fehler(new Error(r.error));
        if (!google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) return fehler(new Error('Zugriff auf den App-Ordner nicht erlaubt'));
        token = r.access_token; tokenBis = Date.now() + (r.expires_in || 3600) * 1000; ok();
      };
      client.error_callback = e => fehler(new Error(e && e.type === 'popup_closed' ? 'Anmeldung abgebrochen' : 'Anmeldung fehlgeschlagen'));
      client.requestAccessToken({ prompt: erstmals ? 'consent' : '' });
    }));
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
    const text = JSON.stringify(K.stand());
    if (meta.dateiId) {
      try { await api(`/upload/drive/v3/files/${meta.dateiId}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text }); return; }
      catch (e) { if (!/404/.test(e.message)) throw e; meta.dateiId = null; } // Datei gelöscht → neu anlegen
    }
    const grenze = 'ws' + Math.random().toString(36).slice(2);
    const body = `--${grenze}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name: DATEI, parents: ['appDataFolder'] })}\r\n--${grenze}\r\nContent-Type: application/json\r\n\r\n${text}\r\n--${grenze}--`;
    const r = await api('/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${grenze}` }, body });
    meta.dateiId = (await r.json()).id; merken();
  }
  function fertig(st) { meta.letzter = Date.now(); meta.stand = st.geaendert || 0; merken(); }

  // Abgleich: neuerer Stand gewinnt; bei Änderungen auf beiden Seiten fragen. danach(geaendert) zeichnet neu.
  let laeuft = null; // nie zwei Abgleiche gleichzeitig
  function abgleichen(danach) {
    if (laeuft) return laeuft;
    return (laeuft = abgleichenEchter(danach).finally(() => { laeuft = null; }));
  }
  async function abgleichenEchter(danach) {
    if (!tokenGueltig()) await anmelden(false);
    const datei = await dateiFinden();
    const lokal = K.stand();
    if (!datei) { await hochladen(); fertig(lokal); return danach && danach(false); }
    meta.dateiId = datei.id;
    const fern = await (await api(`/drive/v3/files/${datei.id}?alt=media`)).json();
    const lg = lokal.geaendert || 0, fg = fern.geaendert || 0, basis = meta.stand || 0;
    if (fg === lg) { fertig(lokal); return danach && danach(false); }
    const lokalNeu = lg > basis, fernNeu = fg > basis;
    const nehmen = () => { K.ersetzen(fern); fertig(fern); Spiel.meldung('Spielstand aus Google übernommen'); danach && danach(true); };
    const behalten = async () => { await hochladen(); fertig(K.stand()); Spiel.meldung('Spielstand in Google gesichert'); danach && danach(false); };
    if (fernNeu && !lokalNeu) return nehmen();
    if (lokalNeu && !fernNeu) return behalten();
    // beide geändert (oder erster Abgleich mit vorhandenem Stand)
    // Erst nach der Wahl weitermachen (sonst würde das Neuzeichnen die Frage wegwischen)
    return new Promise(ok => frage('Welchen Spielstand behalten?', [`Google: ${zusammenfassung(fern)}`, `Dieses Gerät: ${zusammenfassung(lokal)}`],
      [['Google-Stand nehmen', () => ok(nehmen()), fg > lg], ['Diesen Gerätestand behalten', () => ok(behalten().catch(fehlerZeigen)), lg >= fg]]));
  }
  const fehlerZeigen = e => Spiel.meldung('Synchronisation: ' + (e && e.message || 'Fehler'), 3500);

  // Nach jedem Speichern: verzögert hochladen, solange die Anmeldung gilt (kein Anmeldefenster ohne Berührung).
  let wartet = null;
  function geaendert() {
    if (!eingerichtet() || !meta.an) return;
    clearTimeout(wartet);
    wartet = setTimeout(() => { wartet = null; if (tokenGueltig()) hochladen().then(() => fertig(K.stand())).catch(() => {}); }, 8000);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && wartet && tokenGueltig()) { clearTimeout(wartet); wartet = null; hochladen().then(() => fertig(K.stand())).catch(() => {}); }
  });
  // Beim Start: erste Berührung holt still ein neues Token und gleicht ab (nur wenn eingeschaltet).
  let startAbgleich = false;
  document.addEventListener('pointerup', () => {
    if (startAbgleich) return;
    startAbgleich = true; // nur die erste Berührung nach dem Start
    if (!eingerichtet() || !meta.an) return;
    abgleichen(neu => { if (neu && window.Menue) Menue.start(); }).catch(() => { /* still: später in den Einstellungen */ });
  }, { capture: true });

  if (eingerichtet() && meta.an) gisLaden().catch(() => {});

  // ---------- Bereich in den Einstellungen ----------
  function bereich(neuZeichnen) {
    if (eingerichtet()) gisLaden().catch(() => {}); // vorladen, damit das Anmeldefenster direkt aus der Berührung öffnet
    const letzter = meta.letzter ? new Date(meta.letzter).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' }) : null;
    const g = !eingerichtet()
      ? [$('p', { class: 'hinweis-klein', text: 'Google-Synchronisation: in dieser Version noch nicht freigeschaltet.' })]
      : meta.an
        ? [$('p', { text: `☁ Google-Synchronisation ist an.${letzter ? ` Letzter Abgleich: ${letzter}.` : ''}` }),
           $('button', { class: 'haupt', text: 'Jetzt abgleichen', onclick: () => abgleichen(() => neuZeichnen()).then(() => Spiel.meldung('Abgeglichen')).catch(fehlerZeigen) }),
           $('button', { text: 'Synchronisation ausschalten', onclick: () => {
             if (token && window.google) try { google.accounts.oauth2.revoke(token, () => {}); } catch (e) { /* egal */ }
             token = null; meta.an = false; merken(); neuZeichnen();
           } })]
        : [$('p', { class: 'hinweis-klein', text: 'Mit deinem Google-Konto kannst du auf Handy, Tablet und PC mit demselben Spielstand spielen. Gespeichert wird nur der Spielstand, in einem versteckten Ordner deines Google Drive.' }),
           $('button', { class: 'haupt', text: 'Mit Google verbinden', onclick: () => anmelden(true)
             .then(() => { meta.an = true; merken(); return abgleichen(() => neuZeichnen()); })
             .then(() => neuZeichnen()).catch(fehlerZeigen) })];
    return $('div', { class: 'sync' }, g,
      $('div', { class: 'knopf-zeile' },
        $('button', { text: '⤓ Als Datei sichern', onclick: alsDatei }),
        $('button', { text: '⤒ Aus Datei laden', onclick: () => ausDatei(neuZeichnen) })),
      $('button', { class: 'gefahr', text: 'Spiel von vorn beginnen …', onclick: () => frage('Wirklich von vorn beginnen?',
        ['Alle Sterne, Perlen und Wunderstube-Level auf diesem Gerät werden gelöscht. Tipp: vorher „Als Datei sichern“.'],
        [['Ja, alles löschen', () => Spiel._zuruecksetzen()], ['Abbrechen', null, true]]) }));
  }

  window.Sync = { geaendert, bereich, abgleichen, alsDatei, ausDatei, _meta: () => meta, eingerichtet };
})();
