/* Wunderstube: Schatzkammer – Märchen-Mahjong †. Level aus daten/schatzkammer.js (per Bauweise lösbar, Logik in schatzkammer-kern.js).
   Zwei freie gleiche Steine antippen → beide verschwinden. Frei = nichts liegt darauf und links oder rechts ist Platz.
   Ablage: ein freier Stein kann abgelegt werden und verschwindet später mit einem freien gleichen Stein (auch wenn dieser ebenfalls abgelegt wird).
   Sondersteine: Schlüsselpaar öffnet einen weiteren Ablageplatz; Sterntaler-Paar vor Ablauf der Frist = Perle extra. */
(function () {
  'use strict';
  // † Märchensymbole als eigene Zeichnungen (Tintenkontur, dezente Farbe; viewBox 0 0 48 48)
  const T = 'stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const SYM = [
    ['Krone', `<path d="M9 36 7 15 16 23 24 11 32 23 41 15 39 36Z" fill="#e3b740" ${T}/><circle cx="24" cy="29" r="3" fill="#b8443a" stroke="#2a2118"/>`],
    ['Apfel', `<path d="M24 16c-6-5-16-2-15 9 1 10 8 16 15 13 7 3 14-3 15-13 1-11-9-14-15-9Z" fill="#c44a3a" ${T}/><path d="M24 16c0-4 1-7 4-9" fill="none" ${T}/><path d="M26 11c4-3 8-2 9 0-3 3-6 3-9 0Z" fill="#4f8a3c" ${T}/>`],
    ['Frosch', `<path d="M8 34c0-9 7-15 16-15s16 6 16 15c-5 3-27 3-32 0Z" fill="#5f9a4a" ${T}/><circle cx="16" cy="18" r="5" fill="#5f9a4a" ${T}/><circle cx="32" cy="18" r="5" fill="#5f9a4a" ${T}/><circle cx="16" cy="18" r="1.8" fill="#2a2118"/><circle cx="32" cy="18" r="1.8" fill="#2a2118"/><path d="M17 29q7 4 14 0" fill="none" ${T}/><path d="M17 8l3 5 4-6 4 6 3-5 1 6H16Z" fill="#e3b740" ${T}/>`],
    ['Schlüssel', `<circle cx="14" cy="24" r="7" fill="none" stroke="#2a2118" stroke-width="6"/><circle cx="14" cy="24" r="7" fill="none" stroke="#e3b740" stroke-width="3"/><path d="M21 24h20M35 24v7M40 24v5" fill="none" stroke="#2a2118" stroke-width="6" stroke-linecap="round"/><path d="M21 24h20M35 24v7M40 24v5" fill="none" stroke="#e3b740" stroke-width="3" stroke-linecap="round"/>`],
    ['Laterne', `<path d="M18 13h12l3 6v16l-3 5H18l-3-5V19Z" fill="#f3d36b" ${T}/><path d="M15 19h18M15 35h18M24 13V7M20 7h8" fill="none" ${T}/><path d="M24 22c3 3 3 7 0 9-3-2-3-6 0-9Z" fill="#e07a2f"/>`],
    ['Rose', `<path d="M24 41V24" fill="none" stroke="#4f8a3c" stroke-width="3"/><path d="M24 33c-5-1-8-4-9-8 5 0 8 3 9 8Z" fill="#4f8a3c" ${T}/><circle cx="24" cy="17" r="9" fill="#b8443a" ${T}/><path d="M20 15c2-3 7-3 8 1-1 3-5 4-7 2" fill="none" ${T}/>`],
    ['Spiegel', `<ellipse cx="24" cy="19" rx="11" ry="13" fill="#dfe8ee" stroke="#2a2118" stroke-width="5"/><ellipse cx="24" cy="19" rx="11" ry="13" fill="none" stroke="#e3b740" stroke-width="2.5"/><path d="M24 32v10M19 42h10" fill="none" ${T}/><path d="M18 14q3-4 7-4" fill="none" stroke="#fff" stroke-width="2"/>`],
    ['Feder', `<path d="M38 8C22 12 12 24 10 40c8-4 22-12 28-32Z" fill="#ece6d6" ${T}/><path d="M10 40 32 16M18 30l-5-2M23 24l-4-3M28 19l-3-3" fill="none" ${T}/>`],
    ['Sterntaler', `<circle cx="24" cy="24" r="16" fill="#e3b740" ${T}/><path d="M24 13l3 7 7 .5-5.5 4.5 2 7-6.5-4-6.5 4 2-7-5.5-4.5 7-.5Z" fill="#fff4c8" ${T}/>`],
    ['Brot', `<path d="M8 30c0-10 7-16 16-16s16 6 16 16c0 5-4 7-16 7S8 35 8 30Z" fill="#c9924a" ${T}/><path d="M16 22l3 5M23 19l2 6M30 21l-1 6" fill="none" ${T}/>`],
    ['Gans', `<path d="M30 10c4 0 6 3 5 6l-3 2c-2 4-1 8 3 11 3 3 2 9-6 10H14c-5 0-7-4-4-7 4-3 12-1 14-6 2-4 0-8 1-12 1-3 3-4 5-4Z" fill="#f3ead3" ${T}/><path d="M35 15l5 1-5 2" fill="#e07a2f" ${T}/><circle cx="31" cy="13" r="1.3" fill="#2a2118"/>`],
    ['Spindel', `<path d="M24 5v38" fill="none" stroke="#8a6a4a" stroke-width="3"/><path d="M24 12c-6 3-6 20 0 24 6-4 6-21 0-24Z" fill="#e8dcc0" ${T}/><path d="M18 18h12M17 24h14M18 30h12" fill="none" stroke="#b8443a" stroke-width="1.5"/><circle cx="24" cy="40" r="3" fill="#8a6a4a" ${T}/>`],
    ['Glasschuh', `<path d="M8 34c6 0 12-2 17-8l5-6c3-3 8-3 9 1l2 7v6c0 3-2 4-4 4H10c-3 0-4-2-2-4Z" fill="#cfe3ee" ${T}/><path d="M33 37v6M37 37v6" fill="none" ${T}/><path d="M16 31q6-1 10-6" fill="none" stroke="#fff" stroke-width="2"/>`],
    ['Kürbis', `<path d="M24 14c-9 0-17 6-17 14s7 13 17 13 17-5 17-13-8-14-17-14Z" fill="#e07a2f" ${T}/><path d="M24 14c-5 4-5 23 0 27M24 14c5 4 5 23 0 27M15 17c-4 6-3 17 2 22M33 17c4 6 3 17-2 22" fill="none" ${T}/><path d="M24 14c0-4 1-6 4-8" fill="none" stroke="#4f8a3c" stroke-width="3" stroke-linecap="round"/>`],
    ['Ring', `<circle cx="24" cy="29" r="12" fill="none" stroke="#2a2118" stroke-width="7"/><circle cx="24" cy="29" r="12" fill="none" stroke="#e3b740" stroke-width="4"/><path d="M18 14l6-8 6 8-6 5Z" fill="#7fb8d6" ${T}/>`],
    ['Harfe', `<path d="M12 42V8c10 0 14 8 16 14s6 12 12 14v6Z" fill="#e3b740" ${T}/><path d="M16 12v28M21 13v27M26 19v21M31 28v12M35 33v7" fill="none" stroke="#2a2118" stroke-width="1.3"/>`],
    ['Fisch', `<path d="M6 24c6-9 18-12 28-4l8-6v20l-8-6C24 36 12 33 6 24Z" fill="#7fb8d6" ${T}/><circle cx="14" cy="22" r="1.8" fill="#2a2118"/><path d="M20 18q3 6 0 12M26 18q3 6 0 12" fill="none" stroke="#2a2118" stroke-width="1.3"/><path d="M17 12l3-6 3 5 3-5 3 6" fill="#e3b740" ${T}/>`],
    ['Stiefel', `<path d="M16 6h14v22c0 3 2 4 5 5 5 2 7 4 7 8v2H12c-1-5 0-10 2-15l2-6Z" fill="#8a5a34" ${T}/><path d="M14 6h18v6H14Z" fill="#b8443a" ${T}/><path d="M12 39h30" fill="none" ${T}/>`],
    ['Mond', `<path d="M30 6a18 18 0 1 0 12 30A15 15 0 0 1 30 6Z" fill="#f3d36b" ${T}/><circle cx="20" cy="22" r="2" fill="#d9b44a"/><circle cx="17" cy="31" r="1.4" fill="#d9b44a"/>`],
    ['Kerze', `<path d="M17 20h14v20H17Z" fill="#f3ead3" ${T}/><path d="M12 40h24v4H12Z" fill="#b08a2e" ${T}/><path d="M24 20v-4" fill="none" ${T}/><path d="M24 4c4 5 4 9 0 12-4-3-4-7 0-12Z" fill="#f3a43a" ${T}/>`],
    ['Horn', `<path d="M6 30c8 0 20-6 26-16l4-6 4 2-2 7c-3 12-15 20-30 20Z" fill="#e3b740" ${T}/><path d="M36 8l6-2-2 6" fill="#d9b44a" ${T}/><path d="M12 30c0 3 1 5 2 6" fill="none" ${T}/>`],
    ['Pilz', `<path d="M6 24C6 13 14 7 24 7s18 6 18 17Z" fill="#c44a3a" ${T}/><path d="M18 24h12l2 16c0 2-2 3-8 3s-8-1-8-3Z" fill="#f3ead3" ${T}/><circle cx="16" cy="16" r="3" fill="#fff"/><circle cx="28" cy="13" r="2.5" fill="#fff"/><circle cx="34" cy="20" r="2" fill="#fff"/>`],
    ['Kelch', `<path d="M12 6h24c0 12-5 18-12 18S12 18 12 6Z" fill="#e3b740" ${T}/><path d="M24 24v12M15 42h18l-3-6H18Z" fill="#e3b740" ${T}/><circle cx="24" cy="13" r="3" fill="#b8443a" stroke="#2a2118"/>`],
    ['Glocke', `<path d="M24 6c-8 0-12 7-12 16v8l-5 6h34l-5-6v-8c0-9-4-16-12-16Z" fill="#e3b740" ${T}/><circle cx="24" cy="40" r="3.5" fill="#b08a2e" ${T}/><path d="M18 14q2-4 6-4" fill="none" stroke="#fff4c8" stroke-width="2"/>`]
  ];
  window.WS_DINGE = SYM; // auch für den Erinnerungsspiegel
  const bild = i => `<svg viewBox="0 0 48 48" aria-hidden="true">${SYM[i][1]}</svg>`;
  const KERN = () => window.SchatzKern;
  const HOEHE = 1.3; // Steine sind höher als breit

  Zeitvertreib.registrieren({
    id: 'schatzkammer', titel: 'Schatzkammer', sym: '🗝️', art: 'level',
    kurz: 'Märchen-Mahjong – gleiche Steine paarweise abtragen',
    bloecke: ['Erste Schätze', 'Mehr Steine', 'Drei Ebenen', 'Sterntaler', 'Der Schlüssel', 'Schlüssel und Taler', 'Vier Ebenen', 'Ohne Schlüssel', 'Breite Kammern', 'Volle Kammer',
      'Nebelsteine', 'Nebelkammer', 'Nebel ohne Schlüssel', 'Leere Ablage', 'Fünf Ebenen', 'Tiefer Nebel', 'Verschlossene Ablage', 'Tiefe Kammer', 'Königsschatz', 'Die letzte Prüfung'],
    dreiSterne: 'ohne Rückholer und ohne Mischen.',
    regeln: 'Tippe zwei gleiche freie Steine an – sie verschwinden. Räume die ganze Kammer ab.\n' +
      'Frei ist ein Stein, wenn nichts auf ihm liegt und links oder rechts daneben Platz ist. Gesperrte Steine sind dunkler.\n' +
      'Ablage: Wähle einen freien Stein und tippe einen leeren Ablageplatz an. Der abgelegte Stein verschwindet, sobald du ihn mit einem freien gleichen Stein paarst. Legst du den gleichen Stein ebenfalls ab, lösen sich beide sofort auf.\n' +
      'Schlüsselpaar: öffnet einen weiteren Ablageplatz. Sterntaler-Paar: Räumst du es ab, bevor die Zahl darauf 0 erreicht, gibt es eine Perle extra.\n' +
      'Später: Nebelsteine zeigen ihr Bild erst, wenn sie frei liegen.\n' +
      'Geht nichts mehr: Rückholer ↶ (3-mal) nimmt den letzten Zug zurück, Mischen (1-mal) verteilt die Bilder neu – lösbar.\n' +
      '3 Sterne: ohne Rückholer und ohne Mischen.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, K = KERN();
      const z = K.neu(L), n = z.pos.length, hatSchluessel = z.s.includes(K.SCHLUESSEL);
      let rueckholer = 3, mischen = 1, hilfen = 0, vorbei = false, laeuft = false, wahl = null, hinweis = false;
      const verlauf = [];
      ctx.aufgabe('Zwei gleiche freie Steine antippen. Zum Ablegen: Stein wählen, dann leeren Ablageplatz antippen.');
      const minX = Math.min(...z.pos.map(p => p[0])), maxX = Math.max(...z.pos.map(p => p[0])) + 2;
      const minY = Math.min(...z.pos.map(p => p[1])), maxY = Math.max(...z.pos.map(p => p[1])) + 2;
      const bw = maxX - minX, bh = maxY - minY, seite = bw / (bh * HOEHE);
      const kammer = $('div', { class: 'sk-kammer', style: `aspect-ratio:${seite};--seite:${seite}` });
      const elAblage = $('div', { class: 'sk-ablage', 'aria-label': 'Ablage' });
      const elMischen = $('button', { class: 'sk-mischen', onclick: neuMischen });
      feld.append($('div', { class: 'sk-rahmen' }, kammer), $('div', { class: 'sk-unten' }, elAblage, elMischen));
      const steine = z.pos.map((p, i) => {
        const e = $('button', { class: 'sk-stein', style: `left:${(p[0] - minX) / bw * 100}%;top:${(p[1] - minY) / bh * 100}%;width:${200 / bw}%;height:${200 / bh}%;z-index:${p[2] * 1000 + p[1] * 20 + p[0] + 1};--l:${p[2]}`, onclick: () => tippen(i) });
        e._obj = i; return e;
      });
      kammer.append(...steine);
      const frei = i => K.istFrei(z.geo, z.weg, i);
      const talerFrist = () => z.taler && !z.talerGeholt ? z.frist - z.paare : 0;
      function steinZeigen(i) {
        const e = steine[i], f = frei(i), s = z.s[i], zeig = f || !L.nebel;
        e.hidden = !!z.weg[i];
        if (z.weg[i]) return;
        e.className = 'sk-stein' + (f ? ' frei' : ' gesperrt') + (wahl === i ? ' gewaehlt' : '') + (zeig && s === K.SCHLUESSEL ? ' schluessel' : '') + (zeig && s === K.TALER && talerFrist() > 0 ? ' taler' : '') + (zeig ? '' : ' nebel');
        e.setAttribute('aria-label', (zeig ? SYM[s][0] : 'Nebelstein') + (f ? '' : ', gesperrt'));
        const schl = zeig ? `${s}|${s === K.TALER ? talerFrist() : ''}` : 'nebel';
        if (e._schl === schl) return;
        e._schl = schl;
        e.innerHTML = zeig ? `<span class="sk-bild">${bild(s)}</span>${s === K.TALER && talerFrist() > 0 ? `<span class="sk-frist">${talerFrist()}</span>` : ''}` : '<span class="sk-zu">❦</span>';
      }
      function ablageZeigen() {
        const kinder = [];
        for (let j = 0; j < z.plaetze; j++) {
          const a = z.ablage[j];
          if (a == null) kinder.push($('button', { class: 'sk-platz leer', 'aria-label': 'leerer Ablageplatz', onclick: ablegen }));
          else { const e = $('button', { class: 'sk-platz' + (wahl === a ? ' gewaehlt' : ''), 'aria-label': SYM[z.s[a]][0] + ' in der Ablage', onclick: () => tippen(a) }); e.innerHTML = `<span class="sk-bild">${bild(z.s[a])}</span>`; e._obj = a; kinder.push(e); }
        }
        const schlOffen = hatSchluessel && z.plaetze < K.MAX_ABLAGE && z.s.some((s, i) => s === K.SCHLUESSEL && !z.weg[i]);
        if (schlOffen) { const e = $('div', { class: 'sk-platz zu', 'aria-label': 'verschlossener Ablageplatz – öffnet sich mit dem Schlüsselpaar' }); e.innerHTML = `<span class="sk-bild">${bild(K.SCHLUESSEL)}</span>`; kinder.push(e); }
        if (!kinder.length) kinder.push($('span', { class: 'sk-ablage-leer', text: 'keine Ablage' }));
        elAblage.replaceChildren(...kinder);
        elMischen.textContent = `🔀 ${mischen}`;
        elMischen.disabled = !mischen || vorbei;
        elMischen.setAttribute('aria-label', `Mischen, noch ${mischen}-mal`);
      }
      function zeichnen() {
        for (let i = 0; i < n; i++) steinZeigen(i);
        ablageZeigen();
        const rest = z.weg.reduce((a, w) => a + (w ? 0 : 1), 0) + z.ablage.length;
        ctx.anzeige(`Rest ${rest} · ${K.zuege(z).length} Paare frei`);
        ctx.rueck(rueckholer > 0 ? zurueck : null, verlauf.length > 0 && rueckholer > 0 && !laeuft);
      }
      const merken = () => ({ weg: z.weg.slice(), ablage: z.ablage.slice(), plaetze: z.plaetze, paare: z.paare, talerGeholt: z.talerGeholt });
      const alleEls = () => [...steine.filter(e => !e.hidden), ...elAblage.querySelectorAll('.sk-platz:not(.leer):not(.zu)')];

      function tippen(i) {
        if (vorbei || laeuft) return;
        const inAblage = z.ablage.includes(i);
        if (!inAblage && !frei(i)) {
          WsFx.wackeln(steine[i]); WsFx.ton('nein');
          if (!hinweis) { hinweis = true; ctx.meldung('Dieser Stein ist gesperrt: Es liegt etwas auf ihm, oder links und rechts ist kein Platz.', 2600); }
          return;
        }
        if (wahl === i) { wahl = null; zeichnen(); return; }
        if (wahl != null && z.s[wahl] === z.s[i] && !(inAblage && z.ablage.includes(wahl))) {
          const a = z.ablage.includes(wahl) ? wahl : inAblage ? i : wahl, b = a === wahl ? i : wahl;
          wahl = null; return paaren(z.ablage.includes(a) ? 'a' : 'p', a, b);
        }
        wahl = i; WsFx.ton('einrasten'); zeichnen();
      }
      async function paaren(art, a, b) {
        laeuft = true;
        verlauf.push(merken());
        const s = z.s[b], els = [steine[a], steine[b]];
        if (art === 'a') { const e = [...elAblage.children].find(x => x._obj === a); if (e) els[0] = e; }
        WsFx.ton('kette', 2);
        await WsFx.leuchten(els, 150);
        const farbe = s === K.TALER ? '#f3d36b' : s === K.SCHLUESSEL ? '#d9a35a' : '#e3b740';
        els.forEach(e => WsFx.funkenAn(e, farbe, s === K.TALER ? 14 : 7, 30));
        await WsFx.platzen(els, 160);
        const vorher = z.plaetze, talerVorher = z.talerGeholt;
        K.ziehen(z, [art, a, b]);
        laeuft = false;
        zeichnen();
        if (z.plaetze > vorher) { const e = elAblage.children[z.plaetze - 1]; if (e) { WsFx.auftauchen(e, 360); WsFx.funkenAn(e, '#d9a35a', 10, 34); } ctx.meldung('Ein neuer Ablageplatz ist offen.', 1800); }
        if (z.talerGeholt && !talerVorher) { WsFx.text(elAblage, '+1 Perle', '#f3d36b'); ctx.meldung('Sterntaler rechtzeitig geborgen – eine Perle extra!', 2000); }
        pruefen();
      }
      async function ablegen() {
        if (vorbei || laeuft) return;
        if (wahl == null || z.ablage.includes(wahl)) { ctx.meldung('Wähle zuerst einen freien Stein, dann den Ablageplatz.', 1800); return; }
        // Gegenstück liegt schon in der Ablage: beide lösen sich sofort auf
        const partner = z.ablage.find(x => z.s[x] === z.s[wahl]);
        if (partner != null) { const b = wahl; wahl = null; return paaren('a', partner, b); }
        if (!K.kannParken(z)) return;
        laeuft = true;
        verlauf.push(merken());
        const a = wahl; wahl = null;
        const alt = WsFx.merken(alleEls());
        K.ziehen(z, ['z', a]);
        WsFx.ton('plopp');
        zeichnen();
        await WsFx.gleiten([...elAblage.querySelectorAll('.sk-platz')], alt, { ms: 230, feder: true, neu: null });
        laeuft = false; zeichnen();
        pruefen();
      }
      function pruefen() {
        if (K.geloest(z)) {
          vorbei = true; WsFx.ton('fertig');
          const st = hilfen === 0 ? 3 : hilfen === 1 ? 2 : 1;
          const taler = z.talerGeholt ? ' Sterntaler rechtzeitig geborgen: +1 Perle.' : '';
          setTimeout(() => ctx.gewonnen(st, (hilfen ? `${hilfen}-mal Hilfe benutzt.` : 'Ohne Hilfe!') + taler, { perlen: z.talerGeholt ? 1 : 0 }), 400);
          return;
        }
        if (K.zuege(z).length || K.kannParken(z)) return;
        WsFx.ton('nein');
        if (rueckholer > 0 || mischen > 0) ctx.meldung(`Kein Paar mehr frei – ${rueckholer ? 'Rückholer ↶' : ''}${rueckholer && mischen ? ' oder ' : ''}${mischen ? 'Mischen 🔀' : ''} benutzen.`, 2800);
        else { vorbei = true; zeichnen(); setTimeout(() => ctx.verloren('Kein Paar mehr frei.', `Nur noch ${z.weg.reduce((a, w) => a + (w ? 0 : 1), 0) + z.ablage.length} Steine übrig.`), 400); }
      }
      function zurueck() {
        if (vorbei || laeuft || rueckholer <= 0 || !verlauf.length) return;
        const v = verlauf.pop();
        const alt = WsFx.merken(alleEls());
        z.weg = v.weg; z.ablage = v.ablage; z.plaetze = v.plaetze; z.paare = v.paare; z.talerGeholt = v.talerGeholt;
        rueckholer--; hilfen++; wahl = null;
        WsFx.ton('zurueck'); zeichnen();
        WsFx.gleiten(alleEls(), alt, { ms: 240, feder: false, neu: 'auftauchen' });
      }
      function neuMischen() {
        if (vorbei || laeuft || mischen <= 0) return;
        if (!K.neuMischen(z, ctx.zufall)) { ctx.meldung('Mischen hilft hier nicht mehr – nimm einen Zug zurück.', 2400); return; }
        mischen--; hilfen++; wahl = null; verlauf.length = 0;
        WsFx.ton('zurueck');
        for (const e of steine) e._schl = null;
        zeichnen();
        steine.filter(e => !e.hidden).forEach((e, k) => WsFx.auftauchen(e, 260, Math.min(300, k * 4)));
        pruefen();
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { z, K, tippen, ablegen, frei } };
    }
  });
})();
