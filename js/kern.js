/* Geschichten-Spiel – Kern: Speicherstand, Übersicht, Szene, Level-Rahmen, Wertung, Auflösung.
   Regeln: konzept-v0.1 Abschn. 3a, mechaniken-v0.1 Abschn. 0. Zahlen mit † sind Startwerte ohne Buchgrundlage. */
(function () {
  'use strict';

  const REGELN = {
    fassung: 3,            // Fassungspunkte je Level
    startPerlen: 10,       // † Startguthaben
    tippPreis: [2, 4, 12], // † Perlen für Tipp: Hinweis / einen Schritt lösen / ganze Aufgabe überspringen
    perlenProExtraStern: 2, // † Zusatzperlen je Stern über 1; jede Perle eines Levels gibt es nur einmal (Florian 23.12.2026)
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
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : k === 'aria-label' || k === 'title' ? ohneDolch(v) : v);
    }
    for (const k of kinder.flat(Infinity)) if (k != null) el.append(k.nodeType ? k : document.createTextNode(ohneDolch(k)));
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
  // Beschädigte Werte (halb geschriebene oder veränderte Datei) auf gültige Zahlen zurückführen, damit das Spiel startet
  function bereinigen(s) {
    const ding = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
    const ganz = (v, sonst) => { const n = Math.floor(Number(v)); return v != null && Number.isFinite(n) ? Math.max(0, n) : sonst; };
    s.perlen = ganz(s.perlen, REGELN.startPerlen); s.sterne = ding(s.sterne); s.buecher = ding(s.buecher);
    const sterne = o => { for (const k of Object.keys(o)) { const n = ganz(o[k], 0); if (n) o[k] = Math.min(3, n); else delete o[k]; } };
    sterne(s.sterne);
    for (const [k, b] of Object.entries(s.buecher)) { s.buecher[k] = ding(b); if ('ep' in s.buecher[k]) s.buecher[k].ep = ganz(b.ep, 0); }
    if ('zv' in s) { s.zv = ding(s.zv); for (const [k, d] of Object.entries(s.zv)) { const z = s.zv[k] = ding(d); z.level = Math.max(1, ganz(z.level, 1)); z.rekord = ganz(z.rekord, 0); z.sterne = ding(z.sterne); sterne(z.sterne); if ('runden' in z) z.runden = ganz(z.runden, 0); if ('taler' in z) z.taler = ding(z.taler); } }
    if ('bonus' in s) { s.bonus = ding(s.bonus); for (const k of Object.keys(s.bonus)) s.bonus[k] = ganz(s.bonus[k], 0); }
    for (const k of ['gegenstaende', 'titel']) if (k in s && !Array.isArray(s[k])) delete s[k];
    return s;
  }
  function umziehen(s) {
    bereinigen(s);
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
    if (!neu || neu.version !== 1 || !neu.sterne || typeof neu.sterne !== 'object') return false;
    stand = umziehen(neu);
    try { localStorage.setItem(SPEICHER, JSON.stringify(stand)); } catch (e) { /* voll/privat */ }
    return true;
  }

  // ---------- Vorlesen (nur Aufnahmen) ----------
  // Alles Gesprochene kommt aus vertonten Dateien (Florian 21.12.2026): buecher/<id>/hoerbuch/<levelId>_szene|aufloesung|notiz.*,
  // audio/spiel/ (Texte über das Spiel), audio/fabeln/. Ohne Aufnahme gibt es keinen Vorlese-Knopf.
  // Fehlende oder veraltete Aufnahmen meldet tools/hoerfassung/vertonen.py pruefen.
  const vorleseTon = new Audio();
  const audioVon = (lv, art) => lv && (((window.Buecher && Buecher.get(lv.buchId)) || {}).audio || {})[lv.id]?.[art];
  const audioTempo = () => (window.Einst && Einst.wert('audioTempo')) || 1;
  const tonFehler = e => meldung(e && e.name === 'NotAllowedError' ? 'Die Wiedergabe wurde blockiert. Bitte noch einmal antippen.'
    : 'Die Aufnahme lässt sich gerade nicht laden. Bitte mit dem Internet verbinden und noch einmal antippen.', 4000);
  // Aufnahme abspielen; misslingt es, genau einmal bei(fehler) aufrufen (nicht mehr nach Stopp oder Pause)
  function tonAb(bei) {
    const m = vl.marke; let gemeldet = false;
    const einmal = e => { if (gemeldet || m !== vl.marke) return; gemeldet = true; vorleseTon.onerror = vorleseTon.onended = null; bei(e); };
    vorleseTon.defaultPlaybackRate = vorleseTon.playbackRate = audioTempo();
    vorleseTon.onerror = () => einmal(vorleseTon.error);
    vorleseTon.play().catch(e => { if (!e || e.name !== 'AbortError') einmal(e); });
  }
  const Vorlesen = {
    // Einfaches Vorlesen ohne Satzmarkierung (Erklärungen, Texte über das Spiel, Fabeln). fertig() auch bei einem Fehler.
    sprechen(audio, fertig) {
      this.stopp();
      if (!audio) return false;
      if (window.Hoerbuch && Hoerbuch.stillHalten) Hoerbuch.stillHalten(); // Hörbuch im Hintergrund anhalten
      const ende = () => { if (window.Klang) Klang.ducken(false); if (fertig) fertig(); };
      vorleseTon.src = audio; vorleseTon.currentTime = 0;
      if (window.Klang) Klang.ducken(true); // Musik leiser, solange vorgelesen wird
      vorleseTon.onended = ende;
      tonAb(e => { tonFehler(e); ende(); });
      return true;
    },
    stopp() {
      const warAn = !!vl.key;
      vl.key = vl.kette = null; vl.laeuft = false; vl.marke++;
      vorleseTon.onended = vorleseTon.onerror = null; vorleseTon.pause();
      if (window.Klang) Klang.ducken(false);
      if (warAn) vlAnzeigen();
    },
    // Szene/Auflösung mit Satzmarkierung: erstes Antippen startet, dann Pause/Weiter (Florian 19.12.2026)
    umschalten(key, text, audio, danach) {
      if (!vlGilt(key)) return vlStarten(key, text, audio, danach);
      if (vl.laeuft) vlPause(); else vlWeiter();
      return true;
    },
    aktiv: () => vl.key, laeuft: () => vl.laeuft
  };

  // ---------- Vorlesen mit Satzmarkierung (wie im Hörbuch) ----------
  // Der Text steht als Sätze (<span class="vl-satz">) in Behältern mit data-vl="<levelId>:<art>". Der Satz, der gerade
  // gelesen wird, ist in allen Behältern mit diesem Schlüssel markiert: Textschirm, „Szene nachlesen“ und die
  // Vorlese-Leiste über der Aufgabe. So liest es beim Wechsel zur Aufgabe weiter. Der gesprochene Satz bleibt immer
  // sichtbar (vlFolgen); wie viel Text zu sehen ist, bestimmt die gezogene Höhe des Lesefelds (textSchirm).
  const vl = { key: null, saetze: [], satz: 0, anteil: 0, laeuft: false, audio: null, marke: 0, danach: [], kette: null };
  // Mit einem Tippen alles Nötige hören (Florian 30.12.2026): Nach der Szene laufen die zum Lösen nötigen Erklärungen von selbst
  // weiter (danach). kette = Schlüssel des Textes, der gestartet wurde; sein Knopf bedient auch, was von selbst folgt.
  const vlGilt = key => !!vl.key && (vl.key === key || vl.kette === key);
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

  function vlStarten(key, text, audio, danach = [], kette = null) {
    Vorlesen.stopp();
    if (!audio) return false;
    if (window.Hoerbuch && Hoerbuch.stillHalten) Hoerbuch.stillHalten(); // Hörbuch im Hintergrund anhalten
    Object.assign(vl, { key, saetze: satzListe(text), satz: 0, anteil: 0, zeit: 0, audio, danach, kette });
    vorleseTon.onended = vorleseTon.onerror = null;
    vorleseTon.src = audio; vorleseTon.currentTime = 0;
    vlWeiter();
    return true;
  }
  function vlWeiter() {
    if (!vl.key) return;
    vl.laeuft = true; vl.marke++;
    if (window.Klang) Klang.ducken(true);
    wurzel.querySelectorAll('.vl-rollen').forEach(b => { b._frei = 0; });
    vlAnzeigen(true);
    if (vorleseTon.error) { // nach einem Ladefehler neu laden und an derselben Stelle weiter
      const z = vl.zeit || 0; vorleseTon.src = vl.audio;
      vorleseTon.addEventListener('loadedmetadata', () => { vorleseTon.currentTime = z; }, { once: true });
    }
    vorleseTon.onended = vlEnde;
    tonAb(e => { tonFehler(e); vlPause(); });
  }
  function vlPause() {
    vl.laeuft = false; vl.marke++;
    vorleseTon.pause();
    if (window.Klang) Klang.ducken(false);
    vlAnzeigen();
  }
  function vlEnde() {
    const [n, ...rest] = vl.danach, kette = vl.kette || vl.key, l = aktuellerLauf;
    const geloest = l && l.vorbei && wurzel.contains(l.el); // Rätsel schon fertig: Erklärung nicht mehr nötig
    if (n && n.audio && !geloest) vlStarten(n.key, n.text, n.audio, rest, kette); else Vorlesen.stopp();
  }
  // Satz grob nach Zeichenanteil (wie im Hörbuch)
  vorleseTon.addEventListener('timeupdate', () => {
    if (!vl.key || !vorleseTon.duration || !vl.saetze.length) return;
    vl.zeit = vorleseTon.currentTime;
    const ziel = vorleseTon.currentTime / vorleseTon.duration * vl.saetze.reduce((s, t) => s + t.length, 0);
    let n = 0, s = 0; while (n < vl.saetze.length - 1 && s + vl.saetze[n].length < ziel) s += vl.saetze[n++].length;
    vl.anteil = Math.max(0, Math.min(1, (ziel - s) / vl.saetze[n].length)); // wie weit im Satz (für lange Sätze im kleinen Feld)
    if (n !== vl.satz) { vl.satz = n; vlAnzeigen(true); } else vlFolgen();
  });
  // Gesprochenen Satz im eigenen Textfeld sichtbar halten. Kleines Feld: Satz beginnt immer oben. Ist der Satz höher als
  // das Feld, wandert der Ausschnitt mit. Rollt der Leser selbst, hält das Mitlaufen einige Sekunden still.
  const FOLGEN_PAUSE = 4000, KLEINES_FELD = 7; // ms; Zeilen
  function vlFolgen(sofort) {
    if (wurzel && vl.key) wurzel.querySelectorAll('[data-vl].vl-an .vl-satz.jetzt').forEach(s => satzFolgen(s, vl.anteil, sofort));
  }
  // s = Satz-Element, anteil = wie weit im Satz (0–1); auch für das Hörbuch (js/hoerbuch.js)
  function satzFolgen(s, anteil, sofort) {
    const box = s.closest('.vl-rollen');
    if (!box || !box.clientHeight || Date.now() < (box._frei || 0)) return;
    const zeile = parseFloat(getComputedStyle(s).lineHeight) || 24, hoch = box.clientHeight;
    const oben = s.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop, satzHoch = s.getBoundingClientRect().height;
    let ziel;
    if (satzHoch > hoch + 2) ziel = oben + Math.max(0, Math.min(satzHoch - hoch, Math.round((anteil * satzHoch - hoch / 2) / zeile) * zeile));
    else if (hoch < zeile * KLEINES_FELD) ziel = oben;
    else if (oben < box.scrollTop || oben + satzHoch > box.scrollTop + hoch) ziel = oben - hoch / 4;
    else return;
    ziel = Math.round(Math.max(0, Math.min(ziel, box.scrollHeight - hoch)));
    if (Math.abs(box.scrollTop - ziel) < 3) return;
    const ruhig = sofort || document.documentElement.dataset.bewegung === 'wenig';
    if (!ruhig && box._ziel === ziel && Date.now() - box._seit < 800) return; // sanftes Rollen dorthin läuft schon
    box._ziel = ziel; box._seit = Date.now();
    box.scrollTo({ top: ziel, behavior: ruhig ? 'auto' : 'smooth' });
  }
  // Alle sichtbaren Behälter, Knöpfe und Leisten auf den Stand bringen; rollen = aktuellen Satz ins Bild holen
  function vlAnzeigen(rollen) {
    if (!wurzel) return;
    wurzel.querySelectorAll('[data-vl]').forEach(b => {
      const an = b.dataset.vl === vl.key;
      b.classList.toggle('vl-an', an); b.classList.toggle('vl-pause', an && !vl.laeuft);
      b.querySelectorAll('.vl-satz').forEach((s, k) => s.classList.toggle('jetzt', an && k === vl.satz));
    });
    if (rollen) vlFolgen();
    wurzel.querySelectorAll('[data-vl-knopf]').forEach(k => {
      const an = vlGilt(k.dataset.vlKnopf);
      if ('symbol' in k.dataset) k.innerHTML = symbol(!an ? 'vorlesen' : vl.laeuft ? 'pause' : 'abspielen');
      else k.textContent = !an ? '🔊 Vorlesen' : vl.laeuft ? '⏸ Pause' : '▶ Weiter';
      k.setAttribute('aria-label', !an ? k.dataset.was : vl.laeuft ? 'Vorlesen anhalten' : 'Weiter vorlesen');
    });
  }
  // Einfarbige Zeichen für Knöpfe ohne Schrift (Emoji sehen je nach Gerät verschieden aus)
  const SYMBOLE = {
    vorlesen: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.5 6.5a7.8 7.8 0 0 1 0 11"/>',
    pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="3.4"/>',
    abspielen: '<path d="M8 5.5v13L18.5 12Z" fill="currentColor"/>',
    uebersicht: '<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>',
    vor: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    personen: '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c0-3.8 2.6-6 6.2-6s6.2 2.2 6.2 6M15.5 4.9a3.4 3.4 0 0 1 0 6.2M17.6 13.9c2.3.8 3.6 2.8 3.6 5.6"/>',
    griff: '<path d="M4 9l8 6 8-6"/>',
    voriger: '<path d="M18 6v12l-9-6Z" fill="currentColor"/><path d="M6 6v12"/>',
    naechster: '<path d="M6 6v12l9-6Z" fill="currentColor"/><path d="M18 6v12"/>',
    zurueck15: '<path d="M5.2 7.6A9 9 0 1 1 3 13M5 3v5h5"/><text x="12" y="16" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="sans-serif" fill="currentColor" stroke="none">15</text>',
    vor15: '<path d="M18.8 7.6A9 9 0 1 0 21 13M19 3v5h-5"/><text x="12" y="16" text-anchor="middle" font-size="8.5" font-weight="bold" font-family="sans-serif" fill="currentColor" stroke="none">15</text>'
  };
  const symbol = name => `<svg class="symbol" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${SYMBOLE[name]}</svg>`;
  function symbolKnopf(name, beschriftung, onclick, klasse) {
    const k = $('button', { class: klasse, 'aria-label': beschriftung, title: beschriftung, onclick });
    k.innerHTML = symbol(name); return k;
  }
  // Knopf Vorlesen / Pause / Weiter für einen Schlüssel (ohne Aufnahme kein Knopf); nurSymbol = ohne Schrift
  // was = Beschriftung für Vorleseprogramme; danach = Texte { key, text, audio }, die von selbst folgen
  function vlKnopf(key, text, audio, nurSymbol, was = 'Vorlesen', danach = []) {
    if (!audio) return null;
    const los = () => Vorlesen.umschalten(key, text, audio, danach);
    const k = nurSymbol ? symbolKnopf('vorlesen', was, los) : $('button', { 'aria-label': was, text: '🔊 Vorlesen', onclick: los });
    k.removeAttribute('title'); k.dataset.vlKnopf = key; k.dataset.was = was; if (nurSymbol) k.dataset.symbol = '';
    return k;
  }
  // Leiste über der Aufgabe: liest Szene bzw. Erklärung weiter, während man die Aufgabe ansieht (nur sichtbar, solange vorgelesen wird)
  function vlLeiste(key, text, audio) {
    return $('div', { class: 'vl-leiste', 'data-vl': key, role: 'region', 'aria-label': 'Vorlesen' },
      $('div', { class: 'vl-text vl-rollen' }, satzAbsaetze(text)),
      $('div', { class: 'vl-steuer' },
        vlKnopf(key, text, audio, true),
        $('button', { 'aria-label': 'Vorlesen beenden', text: '✕', onclick: () => Vorlesen.stopp() })));
  }

  // ---------- Level-Verwaltung ----------
  // Level des gewählten Buches (Übersichtseinträge; volle Daten lädt szene() per Buecher.voll nach)
  const levels = () => (window.Buecher ? Buecher.levels() : []);
  // Testmodus (versteckt, nur dieses Gerät): alle Level aller Bücher offen. Schalter in menue.js.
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

  // ---------- Reise zum Level ----------
  // Reisepunkte sind abgeschafft (Florian 18.12.2026): jedes freie Level lässt sich sofort lesen. rpText bleibt leer.
  const rpText = () => '';
  const reise = lv => szene(lv);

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
        $('span'),
        $('span', { class: 'kopf-rechts' },
          window.Regal ? Regal.registerKnopf(aktivesBuch()) : null,
          window.Hoerbuch ? Hoerbuch.kopfknopf() : null,
          $('button', { 'aria-label': 'Einstellungen', class: 'zahnrad', text: '⚙', onclick: einst }))),
      $('h1', { text: Buecher.aktiv().titel }),
      $('p', { class: 'unter', text: Buecher.aktiv().untertitel || '' }),
      $('div', { class: 'konto' },
        $('span', { class: 'werte', text: `◉ ${stand.perlen} Perlen · ★ ${sterneGesamt}` }),
        null),
      window.Kabinett ? Kabinett.knopf(uebersicht) : null,
      testmodus() ? $('p', { class: 'hinweis-klein ruhig-an', text: '🧪 Testmodus: alle Level offen. Ausschalten unter ⚙ Einstellungen.' }) : null,
      stand.ruhig ? $('p', { class: 'hinweis-klein ruhig-an', text: 'Ruhige Fahrt ist an (ohne Zeitdruck). Ändern unter ⚙ Einstellungen.' }) : null,
      Object.entries(kapitel).map(([nr, k]) => {
        const s = k.liste.reduce((a, l) => a + (stand.sterne[l.id] || 0), 0), fertig = k.liste.filter(l => stand.sterne[l.id] > 0).length;
        const offen = kapOffen[nr] != null ? kapOffen[nr] : (akt && akt.kapitel == nr);
        const gesperrt = !freigeschaltet(k.liste[0]);
        const vorab = gesperrt && (Buecher.aktiv().titelVorab || {})[nr]; // gekürzte Titel, solange die vollen zu viel verraten
        const levelTitel = l => (vorab && (vorab.level || {})[l.level]) || l.titel;
        const det = $('details', { class: 'kapitel' + (gesperrt ? ' gesperrt' : ''), open: !!offen },
          $('summary', {},
            $('span', { class: 'kap-titel', text: `Kapitel ${nr}: ${vorab ? vorab.titel : k.titel}` }),
            $('span', { class: 'kap-stand', text: gesperrt ? '🔒' : `${fertig}/${k.liste.length} · ★ ${s}` })),
          $('div', { class: 'levelliste' }, k.liste.map(l => {
            const frei = freigeschaltet(l), st = stand.sterne[l.id] || 0;
            return $('button', { class: 'levelknopf' + (frei ? '' : ' gesperrt') + (l === akt && frei ? ' jetzt' : ''), disabled: !frei,
              'aria-label': `Level ${l.level}: ${levelTitel(l)}${frei ? '' : ', gesperrt'}`,
              onclick: () => reise(l) },
              $('span', { text: `${l.level}. ${levelTitel(l)}` }),
              $('span', { class: 'sterne', text: frei ? sterneText(st) : '🔒' }));
          })));
        det.addEventListener('toggle', () => { kapOffen[nr] = det.open; speichern(); });
        return det;
      }),
      window.Zeitvertreib ? $('button', { class: 'zv-knopf', text: '📖 Wunderstube – kleine Spiele', onclick: () => Zeitvertreib.sammlung() }) : null,
      $('p', { class: 'hinweis-klein', text: 'Die Geschichte folgt dem Buch, gekürzt und nacherzählt. Die Rätsel sind für das Spiel dazugekommen.' })
    ));
    const j = wurzel.querySelector('.levelknopf.jetzt'); if (j && j.scrollIntoView) j.scrollIntoView({ block: 'center' });
  }

  // ---------- Szene ----------
  // Genaue Stelle für „Fehler melden“, z. B. „Sherlock Holmes, Kapitel 1, Level 2 „…“ (sh01_l02), Szene“
  const stelle = (lv, teil) => `${(Buecher.get(lv.buchId) || {}).titel || ''}, Kapitel ${lv.kapitel}, Level ${lv.level} „${lv.titel}“ (${lv.id}), ${teil}`;
  function textSchirm(lv, { titel, text, quelle, extra, knopfText, weiter, bild, art }) {
    const key = lv.id + ':' + art, audio = audioVon(lv, art);
    const box = $('div', { class: 'text vl-rollen' },
      $('h2', { text: titel }),
      quelle ? $('div', { class: 'quelle', text: quelle }) : null,
      $('div', { class: 'vl-text', 'data-vl': key }, satzAbsaetze(text)),
      extra ? $('div', { class: 'vl-extra' }, extra) : null,
      window.Menue ? $('button', { class: 'link melden', 'data-stumm': '', text: '✉ Fehler an dieser Stelle melden', onclick: () => Menue.fehlerMelden(stelle(lv, art === 'szene' ? 'Szene' : 'Auflösung')) }) : null);
    const griff = griffKnopf();
    const reihe = $('div', { class: 'knopfreihe' },
      symbolKnopf('uebersicht', 'Zur Übersicht', uebersicht),
      vlKnopf(key, text, audio, true, 'Vorlesen', art === 'szene' ? noetig(lv) : []),
      window.Regal ? Regal.registerKnopf(lv.buchId) : null,
      symbolKnopf('vor', knopfText, weiter, 'haupt'));
    const feld = $('div', { class: 'textfeld' }, griff, box, reihe);
    const bildEl = $('div', { class: 'bild', style: `background-image:url('${bild || lv.bild}')`, role: 'img', 'aria-label': lv.bildBeschreibung || '' });
    const schirm = $('div', { class: 'schirm' }, bildEl, feld);
    lesefeld(schirm, { griff, box, reihe, bilder: [bildEl], folgen: vlFolgen });
    return schirm;
  }
  // Lesefeld stufenlos ziehen (Florian 21.12.2026): am Pfeil von ganz unten (nur Bild) bis ganz oben (nur Text). Antippen von
  // Pfeil oder Bild blendet den Text aus/ein. Die Höhe (Anteil des Platzes) gilt für alle Szenen und bleibt auf dem Gerät
  // gespeichert (Einst.textHoehe); war der Text ganz weg, beginnt die nächste Szene wieder mit der letzten Höhe.
  // Auch im Hörbuch: kopf = Leiste oben, die frei bleibt; bilder = Elemente, deren Antippen den Text aus-/einblendet;
  // folgen(sofort) hält den gesprochenen Satz sichtbar. Gibt { oeffnen } zurück.
  function griffKnopf() { const g = symbolKnopf('griff', 'Text ein- oder ausblenden', null, 'griff'); g.removeAttribute('title'); return g; }
  function lesefeld(schirm, { griff, box, reihe, kopf, bilder, folgen }) {
    let anteil = (window.Einst && Einst.wert('textHoehe')) || .4, zu = false, zug = null, gezogen = false, getippt = 0;
    const platz = () => Math.max(0, schirm.clientHeight - griff.offsetHeight - reihe.offsetHeight - (kopf ? kopf.offsetHeight : 0));
    const zeile = () => parseFloat(getComputedStyle(box).lineHeight) || 24;
    const zeilen = h => Math.max(2, Math.round(h / zeile())) * zeile(); // ganze Zeilen, mindestens zwei
    function setzen(px) {
      box.style.height = Math.max(0, Math.min(platz(), px)) + 'px';
      griff.classList.toggle('zu', zu); griff.setAttribute('aria-expanded', String(!zu)); box.inert = zu;
      folgen(true);
    }
    const stellen = () => setzen(zu ? 0 : zeilen(anteil * platz()));
    const umschalten = () => { zu = !zu; stellen(); };
    function loslassen(px) { // ganz unten = zu, sonst Höhe merken
      zu = px < zeile();
      if (!zu && platz()) { anteil = Math.min(1, px / platz()); if (window.Einst) Einst.setzen('textHoehe', anteil); }
      stellen();
    }
    // Der Wisch gehört ganz dem Griff: ohne dies wertet Chrome ihn als Schwung und verschluckt das nächste Antippen
    griff.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
    griff.addEventListener('pointerdown', e => {
      if (e.button) return;
      zug = { y: e.clientY, h: box.offsetHeight, px: box.offsetHeight }; gezogen = false;
      try { griff.setPointerCapture(e.pointerId); } catch (x) { /* egal */ }
    });
    griff.addEventListener('pointermove', e => {
      if (!zug) return;
      if (!gezogen && Math.abs(e.clientY - zug.y) < 6) return;
      gezogen = true; box.classList.add('zieht');
      zug.px = Math.max(0, Math.min(platz(), zug.h + zug.y - e.clientY)); zu = zug.px < zeile(); setzen(zug.px);
    });
    const ende = () => { if (!zug) return; const px = zug.px; zug = null; box.classList.remove('zieht'); if (gezogen) loslassen(px); };
    // Antippen am pointerup erkennen: direkt nach einem Wisch schluckt der Browser den nächsten click
    griff.addEventListener('pointerup', () => { const tipp = zug && !gezogen; ende(); getippt = Date.now(); if (tipp) umschalten(); });
    griff.addEventListener('pointercancel', ende);
    griff.addEventListener('click', () => { if (Date.now() - getippt > 600) umschalten(); }); // Tastatur, Vorleseprogramm
    griff.addEventListener('keydown', e => {
      const r = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!r) return;
      e.preventDefault(); loslassen(Math.min(platz(), (zu ? 0 : box.offsetHeight) + r * 2 * zeile()));
    });
    bilder.forEach(b => b.addEventListener('click', umschalten));
    box.addEventListener('transitionend', e => { if (e.target === box) folgen(true); });
    const ro = new ResizeObserver(() => { if (!zug) stellen(); }); ro.observe(schirm); ro.observe(reihe); if (kopf) ro.observe(kopf); // erste Höhe, Drehen, Mini-Player, Tempo-Leiste
    return { oeffnen() { zu = false; stellen(); } };
  }
  // Notizen der Rätselschritte: was man zum Lösen braucht und nicht in der Szene steht (immer aus dem Buch).
  // Jede Erklärung hat eine eigene Aufnahme (<levelId>_notiz.*, bei mehreren notiz2 …) und oben rechts einen Lautsprecher.
  // Vorgelesen wird sie wie die Szene: mit Satzmarkierung, und sie läuft beim Wechsel zur Aufgabe weiter (Florian 21.12.2026).
  const notizListe = lv => lv.schritte.filter(s => s.notiz).map((s, i) => { const art = i ? `notiz${i + 1}` : 'notiz'; return { key: `${lv.id}:${art}`, text: s.notiz, audio: audioVon(lv, art) }; });
  // Einordnung aus buecher/<id>/erklaerung.json: „noetig“ = ohne sie ist das Rätsel nicht lösbar (läuft nach der Szene von selbst), „mehr“ = Zugabe
  const ERKLAERUNG = { noetig: 'Wichtig fürs Rätsel', mehr: 'Mehr aus dem Buch' };
  const noetig = lv => lv.erklaerung === 'noetig' ? notizListe(lv) : [];
  const notizen = lv => notizListe(lv).map(n => {
    const knopf = vlKnopf(n.key, n.text, n.audio, true, 'Erklärung vorlesen'); if (knopf) knopf.classList.add('notiz-vorlesen');
    return $('div', { class: 'logbuch notiz', 'data-vl': n.key }, knopf, ERKLAERUNG[lv.erklaerung] ? $('h3', { text: ERKLAERUNG[lv.erklaerung] }) : null, satzAbsaetze(n.text));
  });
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
        vlLeiste(this.lv.id + ':szene', this.lv.szene, audioVon(this.lv, 'szene')), // Szene und Erklärungen lesen beim Wechsel zur Aufgabe weiter
        notizListe(this.lv).map(n => vlLeiste(n.key, n.text, n.audio)),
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
      $(this.elAufgabe, { text: sd.aufgabe || '' });
      this.elFeld.replaceChildren();
      this.zuege = 0; this.zuglimit = null;
      if (sd.zuglimitPuffer != null && (!sd.zuglimitNurWiederholung || this.wiederholung))
        this.zuglimit = (sd.minZuege || (sd.karten ? sd.karten.length : 0)) + sd.zuglimitPuffer;
      this.mech = new Mech(this.elFeld, sd, this.kontext());
      this.anzeigen();
    }
    kontext() {
      const lauf = this, nr = this.schrittNr; let erledigt = false;
      // Schritt nur einmal abschließen: Doppeltipp oder verspätete Rückmeldung (nach Überspringen, Neubeginn) zählt nicht
      const einmal = f => { if (erledigt || lauf.vorbei || lauf.schrittNr !== nr) return; erledigt = true; f(); };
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
        // Bonusperle: Schon früher erhaltene Bonusperlen dieses Levels gibt es nicht noch einmal
        perle(n = 1, text = '') {
          const vorher = lauf.bonusNeu(); lauf.bonusPerlen += n; const neu = lauf.bonusNeu() - vorher;
          const t = [text, neu ? `+${neu} Bonusperle${neu > 1 ? 'n' : ''}` : ''].filter(Boolean).join(' '); if (t) meldung(t);
        },
        fertig() { einmal(() => lauf.schrittFertig()); },
        auslassen() { einmal(() => lauf.schrittFertig()); },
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
    // Bonusperlen dieses Laufs, die es für das Level noch nicht gab (stand.bonus: je Level die bisher höchste Zahl).
    // Levels, die vor dem 23.12.2026 gelöst wurden, haben keinen Eintrag; ihr Bonus gilt als erhalten.
    bonusNeu() {
      const b = (stand.bonus || {})[this.lv.id];
      if (b == null && stand.sterne[this.lv.id]) return 0;
      return Math.max(0, this.bonusPerlen - (b || 0));
    }
    geschafft() {
      this.vorbei = true; clearInterval(this.takt);
      let s = 1;
      if (this.fehler <= 1) s = 2;
      if (this.fehler === 0 && !this.tippGenutzt && !this.zuegeUeber && !this.verluste.size && (this.ruhig || !this.zeitUeber)) s = 3;
      if (this.tippGenutzt) s = Math.min(s, 2);
      if (this.uebersprungen) s = 1;
      const alt = stand.sterne[this.lv.id] || 0;
      const bonus = this.bonusNeu();
      if (alt === 0 || bonus) { stand.bonus = stand.bonus || {}; stand.bonus[this.lv.id] = Math.max(stand.bonus[this.lv.id] || 0, this.bonusPerlen); }
      let perlen = bonus, ep = 0;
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
      const loesung = this.uebersprungen && window.Loesung ? Loesung.zeigen(this.lv.schritte.slice(this.schrittNr), this.lv) : null; // übersprungen: Lösung zeigen (Florian 23.12.2026)
      this.overlay(this.uebersprungen ? 'Übersprungen' : 'Gelöst', [
        $('div', { class: 'grosse-sterne', 'aria-label': `${s} von 3 Sternen`, text: sterneText(s) }),
        $('p', { text: grund.length ? grund.join(' · ') : (this.ruhig ? 'Fehlerfrei (Ruhige Fahrt).' : 'Fehlerfrei und in der Zeit.') }),
        $('p', { text: perlen || ep ? `+${perlen} Perlen${ep ? ` · +${ep} EP` : ''}` : 'Die Perlen für dieses Level hast du schon.' }),
        neuGG ? $('p', { text: `Neuer Gegenstand: ${neuGG}` }) : null,
        neuTi ? $('p', { text: `Neuer Titel: ${neuTi}` }) : null,
        neuMs.map(m => $('p', { class: 'meilenstein-neu', text: `🏅 Meilenstein: ${m.anteil === 100 ? 'Buch durchgespielt' : m.anteil + ' % des Buchs'} · +${m.perlen} Perlen` })),
        loesung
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
        z('📜', 'Szene nachlesen: Alles, was du zum Lösen brauchst, steht in der Szene oder in der Erklärung darunter. Die Uhr steht beim Lesen.'),
        z('💡', 'Tipp: kostet Perlen. Mit Tipp sind höchstens 2 Sterne möglich.'),
        z('⏸', 'Pause: anhalten, neu beginnen, zurück zur Szene oder zur Übersicht. Die Zurück-Taste des Handys öffnet ebenfalls die Pause.')
      ], [['Los geht’s', () => { this.pausiert = false; }, true]]);
    }
    nachlesen() { // Szene nachlesen; die Uhr steht so lange
      if (this.vorbei) return;
      this.pausiert = true;
      const key = this.lv.id + ':szene', audio = audioVon(this.lv, 'szene');
      const o = this.overlay('Szene nachlesen', [
        $('div', { class: 'nachlesen vl-rollen' }, $('div', { class: 'vl-text', 'data-vl': key }, satzAbsaetze(this.lv.szene)), notizen(this.lv)),
        $('div', { class: 'knopf-zeile' }, vlKnopf(key, this.lv.szene, audio, false, 'Vorlesen', noetig(this.lv)))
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
          ['Zur Übersicht', uebersicht],
          ...(window.Menue ? [['✉ Fehler melden', () => {
            const sd = this.aktSchritt, n = this.lv.schritte.length;
            Menue.fehlerMelden(stelle(this.lv, `Rätsel${n > 1 ? ` Teil ${this.schrittNr + 1}/${n}` : ''} (${sd.mechanik}: ${sd.frage || sd.aufgabe || ''})`), () => this.pause());
          }]] : [])]);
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
        $('p', { class: 'hinweis-klein', text: 'Überspringen: Du siehst die Lösung, die Geschichte geht weiter, und das Level zählt mit 1 Stern. Später kannst du es für mehr Sterne wiederholen.' })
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
    hilfen: { $, mischen, zeit, ziehbar, warte, sterneText, vibrieren, saetze, symbol, symbolKnopf, griffKnopf, lesefeld, satzFolgen },
    start() {
      wurzel = document.getElementById('spiel');
      // Rollt der Leser selbst im Text, läuft der Text kurz nicht mit (vlFolgen)
      ['pointerdown', 'touchmove', 'wheel'].forEach(art => wurzel.addEventListener(art, e => {
        const b = e.target.closest && e.target.closest('.vl-rollen'); if (b) b._frei = Date.now() + FOLGEN_PAUSE;
      }, { passive: true }));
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
