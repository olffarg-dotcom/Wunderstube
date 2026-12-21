/* Geschichten-Spiel – Kern: Speicherstand, Übersicht, Szene, Level-Rahmen, Wertung, Auflösung.
   Regeln: konzept-v0.1 Abschn. 3a, mechaniken-v0.1 Abschn. 0. Zahlen mit † sind Startwerte ohne Buchgrundlage. */
(function () {
  'use strict';

  const REGELN = {
    fassung: 3,            // Fassungspunkte je Level
    startPerlen: 10,       // † Startguthaben
    tippPreis: [2, 4, 12], // † Perlen für Tipp: Hinweis / einen Schritt lösen / ganze Aufgabe überspringen
    perlenProExtraStern: 2, // † Zusatzperlen je Stern über 1
    // Reisepunkte (konzept-v0.1 Abschn. 8): Energie, lädt sich auf; der erste Start eines Story-Levels kostet sie.
    rpMax: 10,             // † (Grundwert; Ausdauer erhöht ihn) Maximum durch Aufladen
    rpMinuten: 30,         // † +1 Reisepunkt je 30 Minuten (nur bis zum Maximum)
    rpLevel: 1,            // † Kosten für den ersten Start eines Story-Levels (Wiederholen frei)
    rpTagZeitvertreib: 10, // † höchstens so viele Reisepunkte am Tag aus dem Zeitvertreib
    ohneReisepunkte: true  // seit 18.12.2026: Lesen ohne Grenze (Werte oben nur noch für alte Stände)
  };
  const SPEICHER = 'geschichten-spiel.stand.v1';

  // ---------- Hilfen ----------
  // † markiert in den Leveldaten Inhalte ohne Buchgrundlage; im Spiel wird das Zeichen nicht angezeigt
  // (sonst verriete es z. B. falsche Antwortkarten).
  const ohneDolch = t => String(t).replace(/^† ?/, '').replace(/ ?†/g, '');
  const $ = (tag, attrs = {}, ...kinder) => {
    const el = tag.nodeType ? tag : document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = ohneDolch(v);
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kinder.flat()) if (k != null) el.append(k.nodeType ? k : document.createTextNode(ohneDolch(k)));
    return el;
  };
  const mischen = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const zeit = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const sterneText = (n, max = 3) => '★'.repeat(n) + '☆'.repeat(max - n);
  // Ziehen mit Finger/Maus; ohne Bewegung zählt es als Antippen. ziel(e) liefert das Zielelement unter dem Finger.
  function ziehbar(el, { zielSelektor, beiAblage, beiTippen }) {
    let start = null, geist = null, letztesZiel = null;
    const unter = e => { const x = document.elementFromPoint(e.clientX, e.clientY); return x && x.closest ? x.closest(zielSelektor) : null; };
    el.addEventListener('pointerdown', e => { start = { x: e.clientX, y: e.clientY }; try { el.setPointerCapture(e.pointerId); } catch (_) {} });
    el.addEventListener('pointermove', e => {
      if (!start) return;
      if (!geist && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) {
        geist = el.cloneNode(true); geist.classList.add('geist'); geist.style.width = el.offsetWidth + 'px'; document.body.append(geist);
      }
      if (geist) {
        geist.style.left = (e.clientX - el.offsetWidth / 2) + 'px'; geist.style.top = (e.clientY - 24) + 'px';
        const z = unter(e);
        if (z !== letztesZiel) { letztesZiel && letztesZiel.classList.remove('ziel'); z && z.classList.add('ziel'); letztesZiel = z; }
      }
    });
    const ende = (e, abbruch) => {
      if (!start) return; start = null;
      letztesZiel && letztesZiel.classList.remove('ziel'); letztesZiel = null;
      if (geist) { geist.remove(); geist = null; const z = !abbruch && unter(e); if (z) beiAblage(z); }
      else if (!abbruch) beiTippen();
    };
    el.addEventListener('pointerup', e => ende(e, false));
    el.addEventListener('pointercancel', e => ende(e, true));
  }
  // Begriffe im Text antippbar machen (js/begriffe.js). Gibt Knoten zurück; jeder Begriff einmal je Aufruf.
  function mitBegriffen(text, schon = new Set()) {
    const B = window.BEGRIFFE || {}, namen = Object.keys(B).filter(n => !schon.has(n)).sort((a, b) => b.length - a.length);
    const t = ohneDolch(text); if (!namen.length) return [t];
    // nur ganze Wörter (Endungen wie -n, -en, -s, -es erlaubt)
    const re = new RegExp('(?<!\\p{L})(' + namen.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?=(?:e?n|e?s|e)?(?!\\p{L}))', 'gu');
    const out = []; let i = 0, m;
    while ((m = re.exec(t))) {
      if (schon.has(m[1])) continue;
      schon.add(m[1]); out.push(t.slice(i, m.index));
      const n = m[1];
      out.push($('button', { class: 'begriff', 'aria-label': `${n}: Erklärung`, text: n, onclick: e => { e.stopPropagation(); meldung(`${n}: ${B[n]}`, 4500); } }));
      i = m.index + n.length;
    }
    out.push(t.slice(i)); return out;
  }
  const absaetze = (text, schon = new Set()) => String(text).split(/\n\n+/).map(p => $('p', {}, mitBegriffen(p, schon)));
  const warte = ms => new Promise(r => setTimeout(r, ms));
  const vibrieren = ms => { if (navigator.vibrate && !(window.Einst && Einst.wert('vibration') === false)) navigator.vibrate(ms); };
  const KOMPASS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 2.5 14 12 12 21.5 10 12Z" fill="currentColor"/><path d="M2.5 12 12 10 21.5 12 12 14Z" fill="currentColor" opacity=".6"/></svg>';

  // ---------- Speicherstand ----------
  // Aufbau: für alle Bücher gemeinsam sind Perlen, Reisepunkte, Wunderstube (zv), Tagesrätsel, Einstellungen.
  // Je Buch (stand.buecher[buchId]) sind Erfahrung (ep), Leser/Avatar (Name, Eigenschaften, getragener Titel) und offene Kapitel.
  // Sterne, Käufe (bezahlt), Gegenstände und Titel hängen an Level-IDs bzw. werden über die Level des Buches gefiltert.
  const ERSTES_BUCH = 'nautilus'; // der Stand vor der Aufteilung gehört zu 20.000 Meilen
  let stand = laden();
  function laden() {
    let roh = null;
    try { roh = localStorage.getItem(SPEICHER); const s = JSON.parse(roh); if (s && s.version === 1) return umziehen(s); } catch (e) { /* neu */ }
    // Unlesbarer Stand: Rohfassung aufheben, bevor der neue Stand ihn überschreibt
    if (roh) try { localStorage.setItem(SPEICHER + '.defekt', roh); } catch (e) { /* voll */ }
    return { version: 1, perlen: REGELN.startPerlen, sterne: {}, ruhig: true, ruhigStandard: true, buecher: {}, werke: 1 };
  }
  // Alter Stand (ep/avatar/kapitelOffen oben) → stand.buecher.nautilus. Einmalig; gilt auch für Stände aus Datei/Google.
  function umziehen(s) {
    s.buecher = s.buecher || {};
    // Ruhige Fahrt ist seit 15.12.2026 Standard (Handytest): bestehende Stände einmalig umstellen, danach gilt die eigene Wahl.
    if (!s.ruhigStandard) { s.ruhig = true; s.ruhigStandard = true; }
    if ('ep' in s || 'avatar' in s || 'kapitelOffen' in s) {
      const b = s.buecher[ERSTES_BUCH] = s.buecher[ERSTES_BUCH] || {};
      if (b.ep == null) b.ep = s.ep || 0;
      if (!b.avatar && s.avatar) b.avatar = s.avatar;
      if (!b.kapitelOffen && s.kapitelOffen) b.kapitelOffen = s.kapitelOffen;
      delete s.ep; delete s.avatar; delete s.kapitelOffen;
    }
    return werkeUmzug(s);
  }
  // Umzug Dezember 2026: Pakete → einzelne Werke (Nautilus I/II, drei Poe-Erzählungen), Kabinett je Autor, Name einmal,
  // Ausdauer entfällt (Perlen zurück). EP je Werk aus den Sternen neu berechnet (Summe belohnung.ep der gelösten Level).
  function werkeUmzug(s) {
    const AUSDAUER_PREISE = [30, 80, 150];
    if (s.werke === 1 || !window.Buecher) return s;
    try { localStorage.setItem(SPEICHER + '.vorWerke', JSON.stringify(s)); } catch (e) { /* voll */ }
    const alt = s.buecher || {}, neu = {}; s.autoren = s.autoren || {};
    const werke = Buecher.alle();
    for (const w of werke) {
      const a = alt[w.paket] || alt[w.id] || {};
      const ep = w.levels.reduce((x, l) => x + ((s.sterne[l.id] || 0) > 0 ? ((l.belohnung || {}).ep || 0) : 0), 0);
      const kapitelOffen = {};
      for (const [k, v] of Object.entries(a.kapitelOffen || {})) { const n = +k - w.versatz; if (w.levels.some(l => l.kapitel === n)) kapitelOffen[n] = v; }
      neu[w.id] = { ep: w.paket === w.id && a.ep > ep ? a.ep : ep, kapitelOffen };
      // Leser des Pakets → Kabinett des Autors (bei mehreren Paketen eines Autors gewinnt das mit mehr EP)
      const au = w.autorId || w.paket;
      if (a.avatar && (!s.autoren[au] || (s.autoren[au]._ep || 0) < (a.ep || 0))) s.autoren[au] = { avatar: JSON.parse(JSON.stringify(a.avatar)), _ep: a.ep || 0 };
      // Freigeschaltetes Original und Hörpositionen gelten für jedes Werk des Pakets
      if (s.originalFrei && s.originalFrei[w.paket]) s.originalFrei[w.id] = true;
    }
    for (const [id, a] of Object.entries(alt)) if (!neu[id] && !werke.some(w => w.paket === id)) neu[id] = a; // unbekannte Bücher behalten
    // Name einmal für alle: aus dem Leser mit den meisten EP
    const leser = Object.values(s.autoren).sort((x, y) => (y._ep || 0) - (x._ep || 0));
    if (!s.leserName) { const m = leser.find(x => x.avatar && x.avatar.name); if (m) s.leserName = m.avatar.name; }
    for (const x of Object.values(s.autoren)) {
      const e = (x.avatar && x.avatar.eig) || {}, st = e.ausdauer || 0;
      if (st) { s.perlen += AUSDAUER_PREISE.slice(0, st).reduce((p, q) => p + q, 0); delete e.ausdauer; }
      if (x.avatar) delete x.avatar.name; delete x._ep;
    }
    // Hörpositionen: Spiel-Hörbuch nach Level-ID, Original nach Kapitel-ID dem Werk zuordnen
    const hp = s.hoerPos || {};
    for (const [k, p] of Object.entries(hp)) {
      const [art, pk] = k.split(':'), ws = werke.filter(w => w.paket === pk && w.id !== pk);
      if (!ws.length || !p) continue;
      const w = art === 'original' ? ws.find(x => (x.original || []).some(o => o.teile.includes(p.pos))) : ws.find(x => x.levels.some(l => l.id === String(p.pos).split(':')[0]));
      if (w) hp[art + ':' + w.id] = p; delete hp[k];
    }
    // zuletzt gelesenes Buch: das Werk, in dem es weitergeht
    if (s.letztesBuch && !werke.some(w => w.id === s.letztesBuch)) {
      const ws = werke.filter(w => w.paket === s.letztesBuch);
      const w = ws.slice().reverse().find(x => x.levels.some(l => (s.sterne[l.id] || 0) > 0)) || ws[0];
      s.letztesBuch = w ? w.id : null;
    }
    s.buecher = neu; s.werke = 1;
    return s;
  }
  const aktivesBuch = () => (window.Buecher && Buecher.aktiv() ? Buecher.aktiv().id : ERSTES_BUCH);
  // Fortschritt eines Werks (legt ihn beim ersten Zugriff an): Erfahrung und offene Kapitel
  function buchStand(id = aktivesBuch()) {
    stand.buecher = stand.buecher || {};
    const b = stand.buecher[id] = stand.buecher[id] || {};
    if (b.ep == null) b.ep = 0;
    b.kapitelOffen = b.kapitelOffen || {};
    return b;
  }
  // Meilensteine je Werk (Florian 18.12.2026): bei 25/50/75/100 % gelöster Level Perlen und ein Stempel im Kabinett.
  const MEILENSTEINE = [[25, 20], [50, 40], [75, 60], [100, 100]]; // † [Anteil in %, Perlen]
  const fortschritt = id => { const w = window.Buecher && Buecher.get(id); if (!w || !w.levels.length) return 0;
    return Math.floor(100 * w.levels.filter(l => (stand.sterne[l.id] || 0) > 0).length / w.levels.length); };
  function meilensteine(id) { // vergibt fällige Meilensteine, gibt die neuen zurück (ohne zu speichern)
    const b = buchStand(id), p = fortschritt(id), neu = [];
    b.meilensteine = b.meilensteine || [];
    for (const [anteil, perlen] of MEILENSTEINE) if (p >= anteil && !b.meilensteine.includes(anteil)) {
      b.meilensteine.push(anteil); stand.perlen += perlen; neu.push({ anteil, perlen });
    }
    return neu;
  }
  // Kabinett je Autor: Leser (Eigenschaften, getragener Titel), EP = Summe der Werke, erreichbare EP = alle Level des Autors
  const autorVon = id => { const w = window.Buecher && Buecher.get(id); return (w && (w.autorId || w.paket)) || id; };
  const werkeVon = au => (window.Buecher ? Buecher.alle().filter(w => (w.autorId || w.paket) === au) : []);
  function autorStand(au = autorVon(aktivesBuch())) {
    stand.autoren = stand.autoren || {};
    const a = stand.autoren[au] = stand.autoren[au] || {};
    a.avatar = a.avatar || {}; a.avatar.eig = a.avatar.eig || {};
    const ws = werkeVon(au);
    return { id: au, roh: a, avatar: a.avatar, werke: ws,
      ep: ws.reduce((x, w) => x + buchStand(w.id).ep, 0),
      maxEp: ws.reduce((x, w) => x + w.levels.reduce((y, l) => y + ((l.belohnung || {}).ep || 0), 0), 0) };
  }
  // Avatar-Eigenschaften des aktiven Buches (konzept-v0.1 Abschn. 7, Stufen 0–3 †): { scharfsinn, beobachtung, geschick, ueberzeugung, wissen, ausdauer }
  const eig = k => autorStand().avatar.eig[k] || 0;
  const rpMax = () => REGELN.rpMax;
  const tippPreis = i => Math.max(0, REGELN.tippPreis[i] - (i === 0 ? eig('wissen') : 0)); // Wissen: Hinweis günstiger
  // Reisepunkte: Aufladen nachrechnen (nur bis rpMax; Gewinne aus dem Zeitvertreib dürfen darüber liegen).
  function reisepunkte() {
    const jetzt = Date.now(), takt = REGELN.rpMinuten * 60000;
    if (stand.rp == null) { stand.rp = rpMax(); stand.rpZeit = jetzt; stand.bezahlt = stand.bezahlt || {}; }
    if (stand.rp >= rpMax()) stand.rpZeit = jetzt;
    else {
      const n = Math.floor((jetzt - stand.rpZeit) / takt);
      if (n > 0) { stand.rp = Math.min(rpMax(), stand.rp + n); stand.rpZeit += n * takt; if (stand.rp >= rpMax()) stand.rpZeit = jetzt; }
    }
    const naechster = stand.rp >= rpMax() ? null : Math.max(0, stand.rpZeit + takt - jetzt);
    return { rp: stand.rp, max: rpMax(), naechster };
  }
  const heute = () => new Date().toLocaleDateString('sv'); // lokales Datum JJJJ-MM-TT
  // Gutschrift aus dem Zeitvertreib; Reisepunkte mit Tagesgrenze. Gibt die tatsächlich gutgeschriebenen Werte zurück.
  // Seit Dezember 2026 ohne Reisepunkte (Florian 18.12.: Lesen ohne Grenze): es zählen nur noch Perlen.
  function gutschrift({ perlen = 0 }) {
    stand.perlen += perlen;
    speichern();
    return { rp: 0, perlen };
  }
  function speichern() {
    stand.geaendert = Date.now(); // für den Abgleich zwischen Geräten (js/sync.js)
    try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* voll/privat */ }
    if (window.Sync) Sync.geaendert();
  }
  // Ganzen Spielstand ersetzen (Datei laden, Google-Abgleich). Gibt false zurück, wenn der Stand ungültig ist.
  function ersetzen(neu) {
    if (!neu || neu.version !== 1 || typeof neu.sterne !== 'object') return false;
    stand = umziehen(neu);
    try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* voll/privat */ }
    return true;
  }

  // ---------- Vorlesen (Geräte-Sprachausgabe) ----------
  // Vertonte Fassung (buecher/<id>/hoerbuch/<levelId>_szene|aufloesung.*) hat Vorrang; Gerätestimme nur, wenn keine Datei da ist.
  const vorleseTon = new Audio();
  const audioVon = (lv, art) => lv && (((window.Buecher && Buecher.get(lv.buchId)) || {}).audio || {})[lv.id]?.[art];
  const Vorlesen = {
    an: false,
    // Einfaches Vorlesen ohne Satzmarkierung (Erklärungen, Anleitung, Probe)
    sprechen(text, audio, fertig) {
      this.stopp();
      if (window.Hoerbuch && Hoerbuch.stillHalten) Hoerbuch.stillHalten(); // Hörbuch im Hintergrund anhalten
      if (audio) {
        vorleseTon.src = audio; vorleseTon.currentTime = 0;
        vorleseTon.defaultPlaybackRate = vorleseTon.playbackRate = (window.Einst && Einst.wert('audioTempo')) || 1;
        if (window.Klang) Klang.ducken(true);
        const ende = () => { if (window.Klang) Klang.ducken(false); if (fertig) fertig(); };
        vorleseTon.onended = ende;
        const ersatz = e => { vorleseTon.onerror = null; meldung('Aufnahme nicht abspielbar' + (e && e.name ? ` (${e.name})` : '') + ' – Gerätestimme liest', 3000); this.sprechen(text, null, fertig); };
        vorleseTon.onerror = () => ersatz(vorleseTon.error && { name: 'Fehler ' + vorleseTon.error.code }); // Datei fehlt → Gerätestimme
        vorleseTon.play().catch(e => { if (e && e.name === 'AbortError') return; ersatz(e); });
        return true;
      }
      if (!('speechSynthesis' in window)) return false;
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE'; u.rate = (window.Einst && Einst.wert('vorleseTempo')) || 0.95;
      // Musik leiser, solange vorgelesen wird
      if (window.Klang) Klang.ducken(true);
      u.onend = u.onerror = () => { if (window.Klang) Klang.ducken(false); if (fertig) fertig(); };
      const stimme = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('de'));
      if (stimme) u.voice = stimme;
      speechSynthesis.speak(u);
      return true;
    },
    stopp() {
      const warAn = !!vl.key;
      vl.key = null; vl.laeuft = false; vl.marke++; clearTimeout(vl.uhr);
      vorleseTon.onended = vorleseTon.onerror = null; vorleseTon.pause();
      if ('speechSynthesis' in window) speechSynthesis.cancel(); if (window.Klang) Klang.ducken(false);
      if (warAn) vlAnzeigen();
    },
    // Szene/Auflösung mit Satzmarkierung: erstes Antippen startet, dann Pause/Weiter (Florian 19.12.2026)
    umschalten(key, text, audio) {
      if (vl.key !== key) return vlStarten(key, text, audio);
      if (vl.laeuft) vlPause(); else vlWeiter();
      return true;
    },
    aktiv: () => vl.key, laeuft: () => vl.laeuft
  };

  // ---------- Vorlesen mit Satzmarkierung (wie im Hörbuch) ----------
  // Der Text steht als Sätze (<span class="vl-satz">) in Behältern mit data-vl="<levelId>:<art>". Der Satz, der gerade
  // gelesen wird, ist in allen Behältern mit diesem Schlüssel markiert: Textschirm, „Szene nachlesen“ und die
  // Vorlese-Leiste über der Aufgabe. So liest es beim Wechsel zur Aufgabe weiter. Ansicht wie im Hörbuch:
  // „Ganzer Text“ (Satz hervorgehoben) oder „Nur der Satz“ (Untertitel); gespeichert in Einst.vorleseAnsicht.
  const vl = { key: null, saetze: [], satz: 0, laeuft: false, audio: null, marke: 0, uhr: null };
  const VL_ANSICHTEN = ['ganz', 'satz'], VL_NAME = { ganz: 'Ganzer Text', satz: 'Nur der Satz' };
  const vlAnsicht = () => (window.Einst && VL_ANSICHTEN.includes(Einst.wert('vorleseAnsicht')) ? Einst.wert('vorleseAnsicht') : 'ganz');
  // Text in Sätze teilen (Satzzeichen, auch vor schließenden Anführungszeichen). Auch für das Hörbuch (js/hoerbuch.js).
  function saetze(text) {
    const roh = (String(text).replace(/\s+/g, ' ').match(/[^.!?…]+(?:[.!?…]+[“”"‘’»«)]*|$)/g) || []).map(s => s.trim()).filter(Boolean);
    // Abkürzungen und Initialen („J. B. Hobson“, „St. Malo“, „z. B.“, „17. Mai“) nicht als Satzende werten.
    const abk = /(?:^|\s)(?:[A-ZÄÖÜa-zäöü]|Dr|St|Kap|Bd|Nr|ca|usw|bzw|vgl|Mr|Mrs|Hr|\d{1,2})\.$/;
    const aus = [];
    for (const t of roh) {
      if (aus.length && (abk.test(aus[aus.length - 1]) || /^[a-zäöüß0-9]/.test(t))) aus[aus.length - 1] += ' ' + t; else aus.push(t);
    }
    return aus;
  }
  const absatzListe = text => String(text).split(/\n\n+/).map(ohneDolch);
  const satzListe = text => absatzListe(text).flatMap(saetze);
  // Absätze mit Satz-Spans (Begriffe bleiben antippbar); die Reihenfolge entspricht satzListe(text)
  const satzAbsaetze = (text, schon = new Set()) => absatzListe(text).map(p => $('p', {}, saetze(p).map(s => $('span', { class: 'vl-satz' }, mitBegriffen(s, schon), ' '))));

  function vlStarten(key, text, audio) {
    Vorlesen.stopp();
    if (!audio && !('speechSynthesis' in window)) return false;
    if (window.Hoerbuch && Hoerbuch.stillHalten) Hoerbuch.stillHalten(); // Hörbuch im Hintergrund anhalten
    Object.assign(vl, { key, saetze: satzListe(text), satz: 0, audio: audio || null });
    vorleseTon.onended = vorleseTon.onerror = null;
    if (vl.audio) { vorleseTon.src = vl.audio; vorleseTon.currentTime = 0; }
    vlWeiter();
    return true;
  }
  function vlWeiter() {
    if (!vl.key) return;
    vl.laeuft = true; vl.marke++; clearTimeout(vl.uhr);
    if (window.Klang) Klang.ducken(true);
    vlAnzeigen(true);
    if (vl.audio) {
      vorleseTon.defaultPlaybackRate = vorleseTon.playbackRate = (window.Einst && Einst.wert('audioTempo')) || 1;
      vorleseTon.onended = vlEnde;
      const ersatz = e => { // Datei fehlt oder ist nicht abspielbar → Gerätestimme ab dem aktuellen Satz
        vorleseTon.onerror = vorleseTon.onended = null; vl.audio = null;
        meldung('Aufnahme nicht abspielbar' + (e && e.name ? ` (${e.name})` : '') + ' – Gerätestimme liest', 3000);
        if (!('speechSynthesis' in window)) return Vorlesen.stopp();
        if (vl.laeuft) vlSatzSprechen();
      };
      vorleseTon.onerror = () => ersatz(vorleseTon.error && { name: 'Fehler ' + vorleseTon.error.code });
      vorleseTon.play().catch(e => { if (e && e.name === 'AbortError') return; ersatz(e); });
      return;
    }
    vlSatzSprechen();
  }
  function vlPause() {
    vl.laeuft = false; vl.marke++; clearTimeout(vl.uhr);
    vorleseTon.pause();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (window.Klang) Klang.ducken(false);
    vlAnzeigen();
  }
  function vlEnde() { Vorlesen.stopp(); }
  // Gerätestimme: Satz für Satz (Satzmarkierung genau; Pause/Weiter setzt am Satzanfang wieder ein)
  function vlSatzSprechen() {
    if (!vl.laeuft) return;
    if (vl.satz >= vl.saetze.length) return vlEnde();
    vlAnzeigen(true);
    const m = ++vl.marke, t = vl.saetze[vl.satz];
    const fertig = () => { if (m !== vl.marke) return; clearTimeout(vl.uhr); vl.satz++; vl.uhr = setTimeout(vlSatzSprechen, 200); };
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'de-DE'; u.rate = (window.Einst && Einst.wert('vorleseTempo')) || 0.95;
    const stimme = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('de'));
    if (stimme) u.voice = stimme;
    let begonnen = false;
    u.onstart = () => { begonnen = true; clearTimeout(vl.uhr); vl.uhr = setTimeout(fertig, 4000 + t.length * 250); };
    u.onend = u.onerror = fertig;
    speechSynthesis.speak(u);
    // Spricht das Gerät nicht (keine Stimme), läuft es nach Lesezeit weiter.
    vl.uhr = setTimeout(() => { if (!begonnen) { speechSynthesis.cancel(); fertig(); } }, 1500 + t.length * 75);
  }
  // Vertonte Fassung: Satz grob nach Zeichenanteil (wie im Hörbuch)
  vorleseTon.addEventListener('timeupdate', () => {
    if (!vl.key || !vl.audio || !vorleseTon.duration || !vl.saetze.length) return;
    const ziel = vorleseTon.currentTime / vorleseTon.duration * vl.saetze.reduce((s, t) => s + t.length, 0);
    let n = 0, s = 0; while (n < vl.saetze.length - 1 && s + vl.saetze[n].length < ziel) s += vl.saetze[n++].length;
    if (n !== vl.satz) { vl.satz = n; vlAnzeigen(true); }
  });
  // Alle sichtbaren Behälter, Knöpfe und Leisten auf den Stand bringen; rollen = aktuellen Satz ins Bild holen
  function vlAnzeigen(rollen) {
    if (!wurzel) return;
    const ansicht = vlAnsicht();
    wurzel.querySelectorAll('[data-vl]').forEach(b => {
      const an = b.dataset.vl === vl.key;
      b.classList.toggle('vl-an', an); b.classList.toggle('vl-pause', an && !vl.laeuft);
      b.dataset.ansicht = 'ansichtFest' in b.dataset ? 'ganz' : ansicht;
      const spans = b.querySelectorAll('.vl-satz');
      spans.forEach((s, k) => s.classList.toggle('jetzt', an && k === vl.satz));
      b.querySelectorAll('p').forEach(p => p.classList.toggle('vl-hat', an && !!p.querySelector('.vl-satz.jetzt')));
      const s = an && spans[vl.satz];
      if (s && rollen && s.offsetParent) {
        const box = s.closest('.vl-rollen'); // nur im eigenen Textfeld rollen, nicht die ganze Seite
        if (box) { const r = s.getBoundingClientRect(), br = box.getBoundingClientRect(); if (r.top < br.top || r.bottom > br.bottom) box.scrollTop += r.top - br.top - br.height / 3; }
      }
    });
    wurzel.querySelectorAll('[data-vl-knopf]').forEach(k => {
      const an = k.dataset.vlKnopf === vl.key;
      if (k.classList.contains('vl-ansicht')) { k.hidden = !an; return; }
      const kurz = 'kurz' in k.dataset;
      k.textContent = !an ? (k.dataset.beschriftung || '🔊 Vorlesen') : vl.laeuft ? (kurz ? '⏸' : '⏸ Pause') : (kurz ? '▶' : '▶ Weiter');
      k.setAttribute('aria-label', !an ? 'Vorlesen' : vl.laeuft ? 'Vorlesen anhalten' : 'Weiter vorlesen');
    });
  }
  // Knopf Vorlesen / Pause / Weiter für einen Schlüssel
  function vlKnopf(key, text, audio, beschriftung = '🔊 Vorlesen', kurz) {
    const k = $('button', { 'data-vl-knopf': key, 'data-beschriftung': beschriftung, 'data-kurz': kurz ? '' : null, 'aria-label': 'Vorlesen', text: beschriftung,
      onclick: () => { if (!Vorlesen.umschalten(key, text, audio)) meldung('Sprachausgabe auf diesem Gerät nicht verfügbar'); } });
    return k;
  }
  // „Aa“: Ganzer Text ⇄ Nur der Satz (nur sichtbar, solange vorgelesen wird)
  function vlAnsichtKnopf(key) {
    return $('button', { class: 'vl-ansicht', 'data-vl-knopf': key, hidden: vl.key !== key, 'aria-label': 'Ansicht: ganzer Text oder nur der Satz', text: 'Aa',
      onclick: () => {
        const neu = VL_ANSICHTEN[(VL_ANSICHTEN.indexOf(vlAnsicht()) + 1) % VL_ANSICHTEN.length];
        if (window.Einst) Einst.setzen('vorleseAnsicht', neu);
        meldung(VL_NAME[neu], 1000); vlAnzeigen(true);
      } });
  }
  // Leiste über der Aufgabe: liest die Szene weiter, während man die Aufgabe ansieht (nur sichtbar, solange vorgelesen wird)
  function vlLeiste(key, text, audio) {
    return $('div', { class: 'vl-leiste', 'data-vl': key, role: 'region', 'aria-label': 'Vorlesen' },
      $('div', { class: 'vl-text vl-rollen' }, satzAbsaetze(text)),
      $('div', { class: 'vl-steuer' },
        vlKnopf(key, text, audio, '🔊', true),
        vlAnsichtKnopf(key),
        $('button', { 'aria-label': 'Vorlesen beenden', text: '✕', onclick: () => Vorlesen.stopp() })));
  }

  // ---------- Level-Verwaltung ----------
  // Level des gewählten Buches (Übersichtseinträge; volle Daten lädt szene() per Buecher.voll nach)
  const levels = () => (window.Buecher ? Buecher.levels() : []);
  // Testmodus (versteckt, nur dieses Gerät): alle Level aller Bücher offen, Reisen kostenlos. Schalter in menue.js.
  const testmodus = () => !!(window.Einst && Einst.wert('testmodus'));
  function freigeschaltet(lv) {
    if (testmodus()) return true;
    const alle = levels(); const i = alle.findIndex(l => l.id === lv.id);
    return i === 0 || (stand.sterne[alle[i - 1].id] || 0) >= 1; // kein Überspringen
  }
  function naechstes(lv) { const alle = levels(); return alle[alle.findIndex(l => l.id === lv.id) + 1] || null; }

  let wurzel, aktuellerLauf = null;
  // Neuer Schirm: Vorlesen endet, außer der Schirm zeigt denselben Text weiter (Aufgabe mit Vorlese-Leiste, Szene erneut)
  function zeige(el) {
    const weiter = vl.key && el.querySelector && [...el.querySelectorAll('[data-vl]')].some(b => b.dataset.vl === vl.key);
    if (!weiter) Vorlesen.stopp();
    wurzel.replaceChildren(el);
    if (weiter) vlAnzeigen(true); if (window.Hoerbuch && Hoerbuch.nebenbei && Hoerbuch.nebenbei() && window.Klang) Klang.ducken(true); }
  function meldung(text, ms = 1800) {
    const m = $('div', { class: 'meldung', role: 'status', text });
    wurzel.append(m); setTimeout(() => m.remove(), ms);
  }

  // ---------- Reise zum Level (kostet beim ersten Start Reisepunkte) ----------
  // Reisepunkte sind abgeschafft (Florian 18.12.2026): jedes freie Level lässt sich sofort lesen. rpText bleibt leer.
  const rpText = () => '';
  function reise(lv) {
    if (REGELN.ohneReisepunkte || (stand.sterne[lv.id] || 0) > 0 || (stand.bezahlt || {})[lv.id] || testmodus()) return szene(lv);
    reisepunkte(); stand.bezahlt = stand.bezahlt || {};
    if (stand.rp >= REGELN.rpLevel) {
      stand.rp -= REGELN.rpLevel; stand.bezahlt[lv.id] = true; speichern();
      meldung(`⛵ −${REGELN.rpLevel} Reisepunkt`); return szene(lv);
    }
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Zu wenig Reisepunkte' },
      $('div', { class: 'karton' }, $('h2', { text: 'Zu wenig Reisepunkte' }),
        $('p', { text: `Die Reise zu „${lv.titel}“ kostet ${REGELN.rpLevel} Reisepunkt.` }), $('p', { text: rpText() }),
        $('p', { text: 'In der Wunderstube kannst du mit kleinen Spielen Reisepunkte verdienen.' }),
        window.Zeitvertreib ? $('button', { class: 'haupt', text: '📖 Zur Wunderstube', onclick: () => Zeitvertreib.sammlung() }) : null,
        $('button', { text: 'Zur Kapitelübersicht', onclick: uebersicht })));
    wurzel.append(o);
  }

  // ---------- Übersicht (Kapitel der Geschichte) ----------
  // Kapitel sind aufklappbar; offen ist anfangs das Kapitel, in dem es weitergeht. Der Zustand bleibt gespeichert.
  function aktuellesLevel() { const alle = levels(); return alle.find(l => freigeschaltet(l) && !(stand.sterne[l.id] > 0)) || alle[alle.length - 1]; }
  function uebersicht() {
    if (aktuellerLauf) { aktuellerLauf.beenden(); aktuellerLauf = null; }
    if (window.Klang) Klang.ort('geschichte', Buecher.paket(aktivesBuch()));
    const kapitel = {};
    for (const l of levels()) (kapitel[l.kapitel] = kapitel[l.kapitel] || { titel: l.kapitelTitel, liste: [] }).liste.push(l);
    const akt = aktuellesLevel();
    const bs = buchStand(), kapOffen = bs.kapitelOffen;
    const sterneGesamt = levels().reduce((a, l) => a + (stand.sterne[l.id] || 0), 0);
    const einst = () => window.Menue && Menue.einstellungen(uebersicht);
    zeige($('div', { class: 'schirm uebersicht' },
      $('div', { class: 'kopfzeile' },
        $('button', { 'aria-label': 'Zur Buchseite', text: '←', onclick: () => window.Regal ? Regal.buchseite(aktivesBuch()) : window.Menue ? Menue.start() : null }),
        window.Weltkarte && Buecher.aktiv().weltkarte ? $('button', { class: 'karte-knopf', text: '🗺 Karte', onclick: () => Weltkarte.zeigen(uebersicht) }) : $('span'),
        $('span', { class: 'kopf-rechts' },
          window.Hoerbuch ? Hoerbuch.kopfknopf() : null,
          $('button', { 'aria-label': 'Einstellungen', class: 'zahnrad', text: '⚙', onclick: einst }))),
      $('h1', { text: Buecher.aktiv().titel }),
      $('p', { class: 'unter', text: Buecher.aktiv().untertitel || '' }),
      $('div', { class: 'konto' },
        $('span', { class: 'werte', text: `◉ ${stand.perlen} Perlen · ★ ${sterneGesamt}` }),
        null),
      window.Kabinett ? Kabinett.knopf(uebersicht) : null,
      testmodus() ? $('p', { class: 'hinweis-klein ruhig-an', text: '🧪 Testmodus: alle Level offen, Reisen kostenlos. Ausschalten unter ⚙ Einstellungen.' }) : null,
      stand.ruhig ? $('p', { class: 'hinweis-klein ruhig-an', text: 'Ruhige Fahrt ist an (ohne Zeitdruck). Ändern unter ⚙ Einstellungen.' }) : null,
      Object.entries(kapitel).map(([nr, k]) => {
        const s = k.liste.reduce((a, l) => a + (stand.sterne[l.id] || 0), 0), fertig = k.liste.filter(l => stand.sterne[l.id] > 0).length;
        const offen = kapOffen[nr] != null ? kapOffen[nr] : (akt && akt.kapitel == nr);
        const gesperrt = !freigeschaltet(k.liste[0]);
        const det = $('details', { class: 'kapitel' + (gesperrt ? ' gesperrt' : ''), open: !!offen },
          $('summary', {},
            $('span', { class: 'kap-titel', text: `Kapitel ${nr}: ${k.titel}` }),
            $('span', { class: 'kap-stand', text: gesperrt ? '🔒' : `${fertig}/${k.liste.length} · ★ ${s}` })),
          $('div', { class: 'levelliste' }, k.liste.map(l => {
            const frei = freigeschaltet(l), st = stand.sterne[l.id] || 0;
            return $('button', { class: 'levelknopf' + (frei ? '' : ' gesperrt') + (l === akt && frei ? ' jetzt' : ''), disabled: !frei,
              'aria-label': `Level ${l.level}: ${l.titel}${frei ? '' : ', gesperrt'}`,
              onclick: () => reise(l) },
              $('span', { text: `${l.level}. ${l.titel}` }),
              $('span', { class: 'sterne', text: frei ? sterneText(st) : '🔒' }));
          })));
        det.addEventListener('toggle', () => { kapOffen[nr] = det.open; speichern(); });
        return det;
      }),
      window.Zeitvertreib ? $('button', { class: 'zv-knopf', text: '📖 Wunderstube – kleine Spiele', onclick: () => Zeitvertreib.sammlung() }) : null,
      $('p', { class: 'hinweis-klein', text: 'Prototyp – Inhalte aus den Drehbüchern. Werte ohne Buchgrundlage (Perlen, Zeiten) sind Startwerte.' })
    ));
    const j = wurzel.querySelector('.levelknopf.jetzt'); if (j && j.scrollIntoView) j.scrollIntoView({ block: 'center' });
  }

  // ---------- Szene ----------
  // Vorlese-Knopf: startet die vertonte Fassung (sonst Gerätestimme), zweites Antippen stoppt.
  function vorleseKnopf(text, audio, beschriftung = '🔊 Vorlesen', klasse) {
    let laeuft = false;
    const k = $('button', { class: klasse, 'aria-label': 'Vorlesen', text: beschriftung, onclick: () => {
      if (laeuft) { Vorlesen.stopp(); zustand(false); return; }
      if (!Vorlesen.sprechen(text, audio, () => zustand(false))) { meldung('Sprachausgabe auf diesem Gerät nicht verfügbar'); return; }
      zustand(true);
    } });
    const zustand = an => { laeuft = an; k.textContent = an ? '⏹ Stopp' : beschriftung; k.setAttribute('aria-label', an ? 'Vorlesen stoppen' : 'Vorlesen'); };
    return k;
  }
  function textSchirm(lv, { titel, text, quelle, extra, knopfText, weiter, bild, art }) {
    const key = lv.id + ':' + art, audio = audioVon(lv, art);
    // Text einklappbar: Antippen des Bildes oder des Griffs blendet den Text aus/ein (jede Szene beginnt aufgeklappt).
    const feld = $('div', { class: 'textfeld' });
    const umschalten = () => { const zu = feld.classList.toggle('zu'); griff.textContent = zu ? '▲ Text zeigen' : '▼ Bild ansehen'; };
    const griff = $('button', { class: 'griff', 'aria-label': 'Text ein- oder ausblenden', text: '▼ Bild ansehen', onclick: () => umschalten() });
    return $('div', { class: 'schirm' },
      $('div', { class: 'bild', style: `background-image:url('${bild || lv.bild}')`, role: 'img', 'aria-label': lv.bildBeschreibung || '', onclick: () => umschalten() }),
      $(feld, {}, griff,
        $('div', { class: 'text vl-rollen' },
          $('h2', { text: titel }),
          quelle ? $('div', { class: 'quelle', text: quelle }) : null,
          $('div', { class: 'vl-text', 'data-vl': key }, satzAbsaetze(text)),
          extra ? $('div', { class: 'vl-extra' }, extra) : null),
        $('div', { class: 'knopfreihe' },
          $('button', { 'aria-label': 'Zur Übersicht', text: '☰', onclick: uebersicht }),
          vlKnopf(key, text, audio),
          vlAnsichtKnopf(key),
          $('button', { class: 'haupt', text: knopfText, onclick: weiter }))));
  }
  // Notizen der Rätselschritte: was man zum Lösen braucht und nicht in der Szene steht (immer aus dem Buch).
  // Die Erklärungen sind nicht vertont: eigener Knopf, der sie mit der Gerätestimme vorliest.
  const notizen = lv => lv.schritte.filter(s => s.notiz).map(s => $('div', { class: 'logbuch notiz' }, absaetze(s.notiz),
    'speechSynthesis' in window ? vorleseKnopf(s.notiz, null, '🔊 Erklärung vorlesen', 'notiz-vorlesen') : null));
  function szene(lv) {
    if (!lv.schritte) {
      return Buecher.voll(lv).then(szene, () => meldung('Kapitel konnte nicht geladen werden. Bitte mit dem Internet verbinden.', 3500));
    }
    if (window.Klang) Klang.ort('geschichte', Buecher.paket(aktivesBuch()));
    // nächstes Kapitel schon im Hintergrund holen, damit es auch ohne Netz weitergeht
    const nx = naechstes(lv); if (nx && nx.kapitel !== lv.kapitel) Buecher.ladeKapitel(nx.buchId, nx.kapitel).catch(() => {});
    const n = notizen(lv);
    zeige(textSchirm(lv, { titel: `${lv.level}. ${lv.titel}`, text: lv.szene, art: 'szene', quelle: lv.buch, extra: n.length ? $('div', {}, n) : null,
      knopfText: 'Zur Aufgabe', weiter: () => spielen(lv) }));
  }

  // ---------- Level-Rahmen ----------
  function spielen(lv) {
    if (aktuellerLauf) aktuellerLauf.beenden();
    aktuellerLauf = new Lauf(lv);
  }

  class Lauf {
    constructor(lv) {
      this.lv = lv;
      this.wiederholung = (stand.sterne[lv.id] || 0) > 0;
      this.ruhig = !!stand.ruhig;
      this.fassung = REGELN.fassung; this.fehler = 0; this.tippGenutzt = false;
      this.bonusPerlen = 0; this.zuegeUeber = false; this.zeitUeber = false; this.verluste = new Set();
      this.schrittNr = 0; this.pausiert = false; this.vorbei = false;
      this.zeitGesamt = 0; this.letzterTick = performance.now();
      this.baueSchirm();
      this.takt = setInterval(() => this.tick(), 250);
      this.schritt();
      if (!stand.leisteErklaert) { stand.leisteErklaert = true; speichern(); this.leisteErklaeren(); }
    }
    baueSchirm() {
      this.elFassung = $('div', { class: 'fassung', 'aria-label': 'Fassungspunkte' });
      this.elAnzeige = $('div', { class: 'anzeige', 'aria-live': 'polite' });
      this.elTipp = $('button', { 'aria-label': 'Tipp', text: '💡', onclick: () => this.tippMenue() });
      this.elAufgabe = $('div', { class: 'aufgabe' });
      this.elFeld = $('div', { class: 'feld' });
      this.el = $('div', { class: 'schirm' },
        $('div', { class: 'bild dunkel', style: `background-image:url('${this.lv.bild}')` }),
        $('div', { class: 'leiste' }, this.elFassung, this.elAnzeige,
          $('button', { 'aria-label': 'Szene nachlesen', text: '📜', onclick: () => this.nachlesen() }), this.elTipp,
          $('button', { 'aria-label': 'Pause', text: '⏸', onclick: () => this.pause() })),
        vlLeiste(this.lv.id + ':szene', this.lv.szene, audioVon(this.lv, 'szene')), // Szene liest beim Wechsel zur Aufgabe weiter
        this.elAufgabe, this.elFeld);
      zeige(this.el);
      this.zeichneFassung();
    }
    zeichneFassung() {
      this.elFassung.innerHTML = '';
      for (let i = 0; i < REGELN.fassung; i++) {
        const s = $('span', { class: i < this.fassung ? '' : 'weg' }); s.innerHTML = KOMPASS; this.elFassung.append(s);
      }
      this.elFassung.setAttribute('aria-label', `Fassung ${this.fassung} von ${REGELN.fassung}`);
    }
    get aktSchritt() { return this.lv.schritte[this.schrittNr]; }
    schritt() {
      const sd = this.aktSchritt;
      const Mech = Spiel.mechaniken[sd.mechanik];
      if (!Mech) throw new Error('Unbekannte Mechanik: ' + sd.mechanik);
      this.elAufgabe.textContent = sd.aufgabe || '';
      this.elFeld.replaceChildren();
      this.zuege = 0; this.zuglimit = null;
      if (sd.zuglimitPuffer != null && (!sd.zuglimitNurWiederholung || this.wiederholung))
        this.zuglimit = (sd.minZuege || (sd.karten ? sd.karten.length : 0)) + sd.zuglimitPuffer;
      this.mech = new Mech(this.elFeld, sd, this.kontext());
      this.anzeigen();
    }
    kontext() {
      const lauf = this;
      return {
        ruhig: lauf.ruhig, mischen, $, meldung, bild: lauf.lv.bild, lv: lauf.lv,
        bonus: !!lauf.aktSchritt.bonus,
        get pausiert() { return lauf.pausiert || lauf.vorbei; },
        boni: { scharfsinn: eig('scharfsinn'), beobachtung: eig('beobachtung'), geschick: eig('geschick'), ueberzeugung: eig('ueberzeugung'), wissen: eig('wissen') },
        fehler(text) { lauf.fehlerMachen(text); },
        sternVerlust(grund) { if (!lauf.verluste.has(grund)) { lauf.verluste.add(grund); meldung(grund + ' – 3 Sterne nicht mehr möglich'); } },
        setzeZuege(n) { lauf.zuege = n; lauf.zuegeUeber = lauf.zuglimit != null && n > lauf.zuglimit; lauf.anzeigen(); },
        setzeZuglimit(n) { lauf.zuglimit = n; lauf.anzeigen(); },
        zug() { lauf.zuege++; if (lauf.zuglimit != null && lauf.zuege > lauf.zuglimit) lauf.zuegeUeber = true; lauf.anzeigen(); },
        perle(n = 1, text) { lauf.bonusPerlen += n; meldung(text || `+${n} Bonusperle`); },
        fertig() { lauf.schrittFertig(); },
        auslassen() { lauf.schrittFertig(true); },
        anzeigen() { lauf.anzeigen(); }
      };
    }
    tick() {
      const jetzt = performance.now();
      if (!this.pausiert && !this.vorbei && !this.aktSchritt.ohneZeit) this.zeitGesamt += Math.min(1, (jetzt - this.letzterTick) / 1000); // Hintergrundzeit (App-Wechsel) zählt nicht
      this.letzterTick = jetzt;
      this.anzeigen();
    }
    anzeigen() {
      const sz = this.lv.sternzeit ? Math.round(this.lv.sternzeit * (1 + 0.1 * eig('geschick'))) : 0, teile = []; // Geschick: +10 % Sternzeit je Stufe
      if (sz && !this.ruhig) { teile.push(`⏱ ${zeit(this.zeitGesamt)} / ${zeit(sz)}`); if (this.zeitGesamt > sz) this.zeitUeber = true; }
      else teile.push(`⏱ ${zeit(this.zeitGesamt)}`);
      if (this.zuglimit != null) teile.push(`Züge ${this.zuege}/${this.zuglimit}`);
      if (this.lv.schritte.length > 1) teile.push(`Teil ${this.schrittNr + 1}/${this.lv.schritte.length}`);
      this.elAnzeige.textContent = teile.join(' · ');
      this.elTipp.disabled = stand.perlen < tippPreis(0) || !!this.aktSchritt.bonus || !!this.aktSchritt.keinTipp;
    }
    fehlerMachen(text) {
      if (this.vorbei) return;
      if (this.aktSchritt.bonus) { if (text) meldung(text); return; } // Bonusschritte kosten keine Fassung
      // Avatar: Scharfsinn (Logikrätsel) bzw. Überzeugungskraft (Wortduell) nehmen den ersten Fehler des Levels zurück
      const m = this.aktSchritt.mechanik, gabe = m === 'ueberzeugen' ? 'ueberzeugung' : (/^(brett|sortieren-b|wahl|auswahl|entziffern|kurs|weichenkurs|zahlenrad|sortierenC|leiste|bahnenplan)/.test(m) ? 'scharfsinn' : null);
      if (gabe && eig(gabe) && !this.gabeGenutzt) {
        this.gabeGenutzt = true;
        meldung(`${gabe === 'scharfsinn' ? '✦ Scharfsinn' : '✦ Überzeugungskraft'}: ${text ? text + ' – ' : ''}dieser Fehler zählt nicht`, 2600);
        return;
      }
      this.fehler++; this.fassung--; this.zeichneFassung();
      vibrieren(80); this.fehlerZeigen();
      if (window.Klang) Klang.ereignis('fehler');
      if (text) meldung(text);
      if (this.fassung <= 0) this.verloren();
    }
    // Sichtbares Zeichen für einen Fehler (Florian 18.12.2026): kurzes Rotblinken, Wackeln und „−1“ an der Fassung,
    // dazu, wie viele Sterne jetzt noch möglich sind.
    fehlerZeigen() {
      const moeglich = this.fehler <= 1 && !this.tippGenutzt ? 2 : 1;
      this.el.classList.remove('fehler-blitz'); void this.el.offsetWidth; this.el.classList.add('fehler-blitz');
      const f = $('div', { class: 'fehler-marke', 'aria-hidden': 'true' }, $('b', { text: '−1 🧭' }), $('span', { text: `noch ${sterneText(moeglich)}` }));
      this.el.append(f); setTimeout(() => f.remove(), 1500);
    }
    verloren() {
      this.vorbei = true; this.mech.stopp && this.mech.stopp();
      this.overlay('Die Fassung verloren', [
        $('p', { text: 'Das Level beginnt neu.' })
      ], [['Neu beginnen', () => spielen(this.lv), true], ['Zur Übersicht', uebersicht]]);
    }
    schrittFertig() {
      this.mech.stopp && this.mech.stopp();
      if (this.schrittNr + 1 < this.lv.schritte.length) { this.schrittNr++; this.schritt(); }
      else this.geschafft();
    }
    geschafft() {
      this.vorbei = true; clearInterval(this.takt);
      let s = 1;
      if (this.fehler <= 1) s = 2;
      if (this.fehler === 0 && !this.tippGenutzt && !this.zuegeUeber && !this.verluste.size && (this.ruhig || !this.zeitUeber)) s = 3;
      if (this.tippGenutzt) s = Math.min(s, 2);
      if (this.uebersprungen) s = 1;
      const alt = stand.sterne[this.lv.id] || 0;
      let perlen = this.bonusPerlen, ep = 0;
      if (alt === 0) { perlen += this.lv.belohnung.perlen + (s - 1) * REGELN.perlenProExtraStern; ep = this.lv.belohnung.ep; }
      else if (s > alt) perlen += (s - alt) * REGELN.perlenProExtraStern;
      stand.sterne[this.lv.id] = Math.max(alt, s); stand.perlen += perlen; buchStand(this.lv.buchId).ep += ep;
      if (window.Klang) Klang.ereignis('erfolg');
      const gg = this.lv.belohnung.gegenstand; let neuGG = null;
      if (gg) { stand.gegenstaende = stand.gegenstaende || []; if (!stand.gegenstaende.includes(gg)) { stand.gegenstaende.push(gg); neuGG = gg; } }
      const neuMs = meilensteine(this.lv.buchId);
      speichern();
      const grund = [];
      if (this.fehler) grund.push(`${this.fehler} Fehler`);
      if (this.uebersprungen) grund.push('Aufgabe übersprungen');
      else if (this.tippGenutzt) grund.push('Tipp genutzt');
      if (this.zeitUeber && !this.ruhig) grund.push('Sternzeit überschritten');
      if (this.zuegeUeber) grund.push('Zuglimit überschritten');
      grund.push(...this.verluste);
      const ti = this.lv.belohnung.titel; let neuTi = null;
      if (ti && !(stand.titel || []).includes(ti)) { stand.titel = [...(stand.titel || []), ti]; neuTi = ti; speichern(); }
      this.overlay('Gelöst', [
        $('div', { class: 'grosse-sterne', 'aria-label': `${s} von 3 Sternen`, text: sterneText(s) }),
        $('p', { text: grund.length ? grund.join(' · ') : (this.ruhig ? 'Fehlerfrei (Ruhige Fahrt).' : 'Fehlerfrei und in der Zeit.') }),
        $('p', { text: `+${perlen} Perlen${ep ? ` · +${ep} EP` : ''}` }),
        neuGG ? $('p', { text: `Neuer Gegenstand: ${neuGG}` }) : null,
        neuTi ? $('p', { text: `Neuer Titel: ${neuTi}` }) : null,
        neuMs.map(m => $('p', { class: 'meilenstein-neu', text: `🏅 Meilenstein: ${m.anteil === 100 ? 'Buch durchgespielt' : m.anteil + ' % des Buchs'} · +${m.perlen} Perlen` }))
      ], [['Weiter', () => aufloesung(this.lv), true], ['Nochmal', () => spielen(this.lv)]]);
    }
    overlay(titel, inhalt, knoepfe) {
      const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': titel },
        $('div', { class: 'karton' }, $('h2', { text: titel }), inhalt,
          knoepfe.map(([t, f, haupt]) => $('button', { class: haupt ? 'haupt' : '', text: t, onclick: () => { o.remove(); f(); } }))));
      this.el.append(o); return o;
    }
    leisteErklaeren() { // Einführung beim ersten Rätsel: was die Leiste oben bedeutet
      this.pausiert = true;
      const z = (sym, t) => $('div', { class: 'erkl-zeile' }, $('span', { class: 'erkl-sym', text: sym }), $('span', { text: t }));
      const kompass = $('span', { class: 'erkl-sym' }); kompass.innerHTML = KOMPASS;
      this.overlay('So funktioniert ein Rätsel', [
        $('div', { class: 'erkl-zeile' }, kompass, $('span', { text: 'Fassung: Jeder Fehler kostet eine Kompassrose. Sind alle weg, beginnt das Level neu – ohne Kosten.' })),
        z('⏱', 'Ruhige Fahrt (Standard): ohne Zeitdruck, fehlerfrei gibt es 3 Sterne. Wer es schneller mag, schaltet sie unter Einstellungen aus; dann zählt die Sternzeit.'),
        z('📜', 'Szene nachlesen: Alles, was du zum Lösen brauchst, steht in der Szene. Die Uhr steht beim Lesen.'),
        z('💡', 'Tipp: kostet Perlen. Mit Tipp sind höchstens 2 Sterne möglich.'),
        z('⏸', 'Pause: anhalten, neu beginnen, zurück zur Szene oder zur Übersicht. Die Zurück-Taste des Handys öffnet ebenfalls die Pause.')
      ], [['Los geht’s', () => { this.pausiert = false; }, true]]);
    }
    nachlesen() { // Szene nachlesen; die Uhr steht so lange
      if (this.vorbei) return;
      this.pausiert = true;
      const key = this.lv.id + ':szene', audio = audioVon(this.lv, 'szene');
      const o = this.overlay('Szene nachlesen', [
        $('div', { class: 'nachlesen vl-rollen' }, $('div', { class: 'vl-text', 'data-vl': key, 'data-ansicht-fest': '' }, satzAbsaetze(this.lv.szene)), notizen(this.lv)),
        $('div', { class: 'knopf-zeile' }, vlKnopf(key, this.lv.szene, audio))
      ], [['Zurück zum Rätsel', () => { this.pausiert = false; vlAnzeigen(); }, true]]); // Vorlesen läuft in der Leiste weiter
      o.classList.add('lesen'); vlAnzeigen(true);
    }
    pause() {
      if (this.vorbei) return;
      this.pausiert = true;
      const musikAn = window.Einst && Einst.wert('musik') !== 'aus', tonAn = window.Einst && Einst.wert('ton') !== 'aus';
      const umschalten = (k, an) => { if (an) { Einst.setzen(k + 'Vorher', Einst.wert(k)); Einst.setzen(k, 'aus'); } else Einst.setzen(k, Einst.wert(k + 'Vorher') || (k === 'musik' ? 'ort' : 'holz')); };
      this.overlay('Pause', [
        $('p', { class: 'hinweis-klein', text: this.ruhig ? 'Ruhige Fahrt ist an.' : 'Die Zeit ist angehalten.' }),
        window.Einst ? $('div', { class: 'knopf-zeile' },
          $('button', { text: musikAn ? '♪ Musik aus' : '♪ Musik an', onclick: e => { umschalten('musik', musikAn); e.target.closest('.overlay').remove(); this.pausiert = false; this.pause(); } }),
          $('button', { text: tonAn ? 'Töne aus' : 'Töne an', onclick: e => { umschalten('ton', tonAn); e.target.closest('.overlay').remove(); this.pausiert = false; this.pause(); } })) : null
      ], [['Fortsetzen', () => { this.pausiert = false; }, true],
          ['Neu beginnen', () => spielen(this.lv)],
          ['Szene nochmal lesen', () => szene(this.lv)],
          ['Zur Übersicht', uebersicht]]);
    }
    tippMenue() {
      if (this.vorbei) return;
      this.pausiert = true;
      const sd = this.aktSchritt, hinweis = (sd.tipps && sd.tipps[0]) || 'Lies die Szene noch einmal genau.';
      const kann2 = this.mech.tipp2 && this.mech.kannTipp2 !== false;
      const o = this.overlay('Tipp', [
        $('p', { text: `Du hast ${stand.perlen} Perlen. Mit Tipp sind höchstens 2 Sterne möglich.` }),
        $('button', { text: `Hinweis – ${tippPreis(0)} Perlen`, disabled: stand.perlen < tippPreis(0),
          onclick: () => { o.remove(); this.zahlen(0); this.overlay('Hinweis', [$('p', { text: hinweis })], [['Weiter', () => { this.pausiert = false; }, true]]); } }),
        $('button', { text: `Einen Schritt lösen – ${tippPreis(1)} Perlen`, disabled: !kann2 || stand.perlen < tippPreis(1),
          onclick: () => { o.remove(); this.zahlen(1); this.pausiert = false; this.mech.tipp2(); } }),
        // Ganze Aufgabe überspringen (Florian 18.12.2026): Level zählt als gelöst, aber nur mit 1 Stern
        $('button', { text: `Aufgabe überspringen – ${tippPreis(2)} Perlen`, disabled: stand.perlen < tippPreis(2),
          onclick: () => { o.remove(); this.zahlen(2); this.uebersprungen = true; this.pausiert = false; this.mech.stopp && this.mech.stopp(); this.geschafft(); } }),
        $('p', { class: 'hinweis-klein', text: 'Überspringen: Die Geschichte geht weiter, das Level zählt mit 1 Stern. Später kannst du es für mehr Sterne wiederholen.' })
      ], [['Abbrechen', () => { this.pausiert = false; }]]);
    }
    zahlen(stufe) { stand.perlen -= tippPreis(stufe); this.tippGenutzt = true; speichern(); this.anzeigen(); }
    beenden() { this.vorbei = true; clearInterval(this.takt); this.mech && this.mech.stopp && this.mech.stopp(); }
  }

  // ---------- Auflösung ----------
  function aufloesung(lv) {
    aktuellerLauf = null;
    const nxt = naechstes(lv);
    const lb = lv.logbuch ? $('div', { class: 'logbuch' }, $('b', { text: `Logbuch: ${lv.logbuch.titel}` }), lv.logbuch.text) : null;
    zeige(textSchirm(lv, { titel: 'Wie es weitergeht', text: lv.aufloesung, art: 'aufloesung', extra: lb, bild: lv.bildLoesung, // eigenes Lösungsbild, sonst Szenenbild
      knopfText: nxt ? 'Nächstes Level' : 'Zur Übersicht',
      weiter: () => nxt ? reise(nxt) : uebersicht() }));
  }

  // ---------- öffentlich ----------
  window.Spiel = {
    mechaniken: {},
    hilfen: { $, mischen, zeit, ziehbar, warte, sterneText, vibrieren, saetze },
    start() {
      wurzel = document.getElementById('spiel');
      if ('speechSynthesis' in window) speechSynthesis.getVoices();
      if (!levels().length) { wurzel.textContent = 'Keine Level gefunden (buecher/*/buch.js fehlt?).'; return; }
      if (window.Menue) Menue.start(); else uebersicht();
    },
    // für den Zeitvertreib (js/zeitvertreib/*.js)
    konto: { stand: () => stand, speichern, gutschrift, reisepunkte, rpText, regeln: REGELN, ersetzen, buch: buchStand, autor: autorStand, autorVon, fortschritt, meilensteine, MEILENSTEINE },
    levels, freigeschaltet, aktuellesLevel, reise: lv => reise(lv), vorlesen: Vorlesen,
    zeige: el => zeige(el), meldung: (t, ms) => meldung(t, ms), uebersicht: () => uebersicht(),
    _stand: () => stand, // für Tests
    _lauf: () => aktuellerLauf,
    _zuruecksetzen() { localStorage.removeItem(SPEICHER); stand = laden(); if (window.Menue) Menue.start(); else uebersicht(); }
  };
})();
