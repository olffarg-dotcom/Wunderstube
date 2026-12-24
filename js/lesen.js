/* Das ganze Buch lesen: vollständiger Buchtext mit Bildern, Kapitel für Kapitel zum Rollen (Florian 23.12.2026).
   Frei wie das Original-Hörbuch: nach dem Durchspielen oder mit dem Freischaltcode.
   Texte: buecher/<paket>/lesen/<kapitel>.js (tools/erzeugen/lesetext.py), PDF und ePub: buecher/<paket>/lesen/<werk>.pdf|.epub
   (tools/lesen/buecher_bauen.py). Beides trägt tools/bundle.mjs als „lesen“ in die Buchübersicht ein.
   Lesestelle je Buch im Spielstand (stand.lesePos), Schriftgröße je Gerät (localStorage). */
(function () {
  'use strict';
  const $ = (...a) => Spiel.hilfen.$(...a);
  const GROESSEN = [15, 17, 19, 21, 24, 28], GROESSE_KEY = 'wunderstube.leseschrift';
  const groesse = () => { const n = parseInt(localStorage.getItem(GROESSE_KEY), 10); return n >= 0 && n < GROESSEN.length ? n : 2; };

  const frei = buch => { const st = Spiel.konto.stand(); return !!((st.originalFrei || {})[buch.id] || (buch.levels.length && buch.levels.every(l => (st.sterne[l.id] || 0) > 0))); };
  const gemerkt = id => (Spiel.konto.stand().lesePos || {})[id] || null;
  const erzaehlungen = buch => buch.lesen.kapitel.length <= 4 && buch.lesen.kapitel.length > 1; // Poe, Lovecraft: Titel statt Nummern
  const kapName = (buch, k) => { const n = buch.lesen.kapitel, zwei = n.some(x => x.band !== n[0].band);
    return n.length < 2 || erzaehlungen(buch) || !k.nr ? k.titel : `${zwei ? (k.band === 1 ? 'I.' : 'II.') : ''}${k.nr}${zwei ? ' ' : '. '}${k.titel}`; };

  // Kursives steht im Text zwischen U+E000 und U+E001
  const kursiv = t => String(t).split(/\uE000|\uE001/).map((s, i) => (i % 2 ? $('em', { text: s }) : document.createTextNode(s)));
  function absatz(a, vorher) {
    if (typeof a === 'string') return $('p', { class: !vorher || typeof vorher !== 'string' ? 'ls-erster' : '' }, ...kursiv(a));
    switch (a[0]) {
      case 'b': return $('img', { class: 'ls-bild', src: a[1], alt: '', loading: 'lazy' });
      case 't': return $('div', { class: 'ls-trenner', 'aria-hidden': 'true', text: '✻' });
      case 'h': return $('h3', {}, ...kursiv(a[1]));
      case 'm': return $('blockquote', {}, $('p', {}, ...kursiv(a[1])), a[2] ? $('footer', {}, ...kursiv(a[2])) : null);
      case 'v': return $('p', { class: 'ls-vers' }, ...a[1].flatMap((z, i) => [i ? $('br') : null, ...kursiv(z)]).filter(Boolean));
      case 'n': return $('p', { class: 'ls-hinweis' }, ...kursiv(a[1]));
      default: return $('p', {}, ...kursiv(a[1]));
    }
  }

  // Buch an der gemerkten Stelle öffnen, sonst am Anfang
  function oeffnen(buch, zurueck) {
    const p = gemerkt(buch.id), k = p && buch.lesen.kapitel.find(x => x.id === p.kap);
    return kapitel(buch, k || buch.lesen.kapitel[0], k ? p : null, zurueck);
  }

  async function kapitel(buch, k, stelle, zurueck) {
    let text;
    try { text = await Buecher.ladeLesetext(buch.id, k.id); }
    catch (e) { Spiel.meldung('Das Kapitel konnte nicht geladen werden. Bitte mit dem Internet verbinden.', 3500); return; }
    if (window.Hoerbuch) Hoerbuch.stillHalten();
    const alle = buch.lesen.kapitel, nr = alle.indexOf(k), davor = alle[nr - 1], danach = alle[nr + 1];
    if (danach) Buecher.ladeLesetext(buch.id, danach.id).catch(() => {}); // Weiterblättern ohne Wartezeit
    const summe = alle.reduce((s, x) => s + x.zeichen, 0), vorher = alle.slice(0, nr).reduce((s, x) => s + x.zeichen, 0);

    const absaetze = text.abs.map((a, i) => absatz(a, text.abs[i - 1]));
    const stand = $('span', { class: 'ls-stand' });
    const seite = $('div', { class: 'ls-seite', tabindex: '0' },
      text.teil && (!davor || davor.teil !== k.teil) ? $('p', { class: 'ls-teil', text: text.teil }) : null,
      $('h2', { text: kapName(buch, k) }), ...absaetze,
      $('div', { class: 'ls-ende' },
        danach ? $('button', { class: 'haupt', onclick: () => gehe(danach) }, $('span', { text: 'Weiter' }), $('span', { class: 'klein', text: kapName(buch, danach) }))
          : $('p', { class: 'ls-trenner', text: 'Ende' }),
        davor ? $('button', { onclick: () => gehe(davor) }, $('span', { text: 'Zurückblättern' }), $('span', { class: 'klein', text: kapName(buch, davor) })) : null));

    // ---------- Lesestelle: oberster sichtbarer Absatz und wie weit er schon weggerollt ist ----------
    function hier() {
      const oben = seite.getBoundingClientRect().top + 1;
      let von = 0, bis = absaetze.length - 1; // Absätze stehen untereinander: halbieren statt alle messen
      while (von < bis) { const m = (von + bis) >> 1; if (absaetze[m].getBoundingClientRect().bottom > oben) bis = m; else von = m + 1; }
      const r = absaetze[von].getBoundingClientRect();
      return { abs: von, teil: r.height ? Math.max(0, Math.min(1, (oben - r.top) / r.height)) : 0 };
    }
    function hin(p) {
      const a = p && absaetze[Math.min(p.abs, absaetze.length - 1)];
      if (!a || (!p.abs && !p.teil)) { seite.scrollTop = 0; return; }
      const r = a.getBoundingClientRect(); seite.scrollTop += r.top - seite.getBoundingClientRect().top + (p.teil || 0) * r.height;
    }
    const weit = () => { const h = seite.scrollHeight - seite.clientHeight; return h > 0 ? Math.min(1, seite.scrollTop / h) : 1; };
    const anzeigen = () => { stand.textContent = `${Math.round((vorher + weit() * k.zeichen) / summe * 100)} %`; };
    let uhr = null;
    function merken() {
      clearTimeout(uhr); uhr = null;
      if (!seite.isConnected) return;
      const st = Spiel.konto.stand(); st.lesePos = st.lesePos || {};
      st.lesePos[buch.id] = Object.assign({ kap: k.id, label: kapName(buch, k), wann: Date.now() }, hier());
      Spiel.konto.speichern();
    }
    seite.addEventListener('scroll', () => { anzeigen(); if (!uhr) uhr = setTimeout(merken, 1000); }, { passive: true });
    const verdeckt = () => { if (!seite.isConnected) document.removeEventListener('visibilitychange', verdeckt); else if (document.hidden) merken(); };
    document.addEventListener('visibilitychange', verdeckt);
    const gehe = ziel => { merken(); kapitel(buch, ziel, null, zurueck); };

    // ---------- Schriftgröße ----------
    const setzeGroesse = () => { seite.style.fontSize = GROESSEN[groesse()] + 'px'; kleiner.disabled = groesse() === 0; groesser.disabled = groesse() === GROESSEN.length - 1; };
    const aendern = d => { const p = hier(); localStorage.setItem(GROESSE_KEY, Math.max(0, Math.min(GROESSEN.length - 1, groesse() + d))); setzeGroesse(); hin(p); anzeigen(); };
    const kleiner = $('button', { 'aria-label': 'Schrift kleiner', text: 'A−', onclick: () => aendern(-1) });
    const groesser = $('button', { 'aria-label': 'Schrift größer', text: 'A+', onclick: () => aendern(1) });

    function inhalt() {
      const zu = () => o.remove(), zeilen = [];
      alle.forEach((x, i) => {
        if (x.teil && x.teil !== (alle[i - 1] || {}).teil) zeilen.push($('h3', { text: x.teil }));
        zeilen.push($('button', { class: 'levelknopf' + (x === k ? ' aktuell' : ''), 'aria-current': x === k ? 'true' : null, text: kapName(buch, x), onclick: () => { zu(); gehe(x); } }));
      });
      const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Inhalt', onclick: e => { if (e.target === o) zu(); } },
        $('div', { class: 'karton hb-auswahl' }, $('h2', { text: 'Inhalt' }), $('div', { class: 'hb-liste' }, ...zeilen), $('button', { text: 'Schließen', onclick: zu })));
      document.getElementById('spiel').append(o);
      const jetzt = o.querySelector('.aktuell'); if (jetzt) jetzt.scrollIntoView({ block: 'center' });
    }

    Spiel.zeige($('div', { class: 'schirm leser' },
      $('div', { class: 'ls-leiste' },
        $('button', { 'aria-label': 'Zur Buchseite', text: '←', onclick: () => { merken(); zurueck(); } }),
        alle.length > 1 ? $('button', { 'aria-label': 'Inhalt', text: '☰', onclick: inhalt }) : null,
        Regal.registerKnopf(buch.id, () => Regal.register(buch.id, null, true)), stand, kleiner, groesser), seite));
    setzeGroesse(); hin(stelle); anzeigen(); merken(); seite.focus({ preventScroll: true });
  }

  // ---------- PDF und ePub ----------
  const mb = b => `${Math.round(b / 1048576)} MB`;
  function herunterladen(buch) {
    const l = buch.lesen, zu = () => o.remove();
    const datei = (endung, name, wofuer) => (l[endung] ? $('a', { class: 'ls-datei', href: `buecher/${buch.paket}/lesen/${buch.id}.${endung}`,
      download: `${buch.titel.replace(/[\\/:*?"<>|]/g, '')}.${endung}` }, $('b', { text: `⤓ ${name} (${mb(l[endung])})` }), $('span', { class: 'klein', text: wofuer })) : null);
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Buch herunterladen', onclick: e => { if (e.target === o) zu(); } },
      $('div', { class: 'karton' }, $('h2', { text: 'Buch herunterladen' }), $('p', { class: 'hinweis-klein', text: `„${buch.titel}“ mit dem ganzen Text und allen Bildern.` }),
        datei('pdf', 'PDF', 'festes Seitenbild, für jedes Gerät'), datei('epub', 'ePub', 'für Lese-Apps und die meisten E-Book-Reader'),
        $('p', { class: 'hinweis-klein', text: 'Du darfst das Buch weitergeben, aber kein Geld damit verdienen. Die genaue Lizenz steht vorn im Buch.' }),
        $('button', { text: 'Schließen', onclick: zu })));
    document.getElementById('spiel').append(o);
  }

  window.Lesen = { frei, gemerkt, oeffnen, herunterladen };
})();
