/* Wunderstube – eigene Zeichnungen (Tintenkontur, dezente Farbe; viewBox 0 0 48 48) statt Emoji. */
(function () {
  'use strict';
  const T = 'stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const S = {
    traenke: `<path d="M19 6h10M20 6v11L10 36c-2 4 1 7 5 7h18c4 0 7-3 5-7L28 17V6" fill="#e8dcc0" ${T}/><path d="M13 31h22l3 5c2 4-1 7-5 7H15c-4 0-7-3-5-7Z" fill="#7a3f7d" ${T}/><circle cx="20" cy="36" r="2" fill="#f3e2a9"/><circle cx="27" cy="33" r="1.4" fill="#f3e2a9"/>`,
    edelsteine: `<path d="M14 9h20l9 11-19 21L5 20Z" fill="#4f8ac0" ${T}/><path d="M5 20h38M14 9l4 11 6 21 6-21 4-11M18 20l6-11 6 11" fill="none" ${T}/>`,
    goldschmied: `<path d="M9 36 7 15 16 23 24 11 32 23 41 15 39 36Z" fill="#e3b740" ${T}/><circle cx="24" cy="29" r="3" fill="#b8443a" stroke="#2a2118"/>`,
    burghof: `<path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#2a2118" stroke-width="4.5" stroke-linecap="round"/><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#a39a8a" stroke-width="2"/><rect x="9" y="21" width="30" height="21" rx="3" fill="#c9962e" ${T}/><circle cx="24" cy="29" r="3" fill="#2a2118"/><path d="M22.5 30.5 21 37h6l-1.5-6.5" fill="#2a2118"/>`,
    schluessel: `<circle cx="13" cy="24" r="7" fill="#e3b740" ${T}/><circle cx="13" cy="24" r="2.5" fill="#2a2118"/><path d="M20 24h22v6M34 24v5M28 24v4" fill="none" ${T}/>`,
    hof: `<path d="M6 42V16h6v5h5v-5h6v5h2v-5h6v5h5v-5h6v26Z" fill="#b9a987" ${T}/><path d="M19 42V32a5 5 0 0 1 10 0v10" fill="#4a3220" ${T}/><path d="M24 4v12M24 4l8 3-8 3" fill="#b8443a" ${T}/>`,
    brunnen: `<path d="M8 28h32v12H8Z" fill="#a39a8a" ${T}/><path d="M8 34h32M16 28v12M24 28v12M32 28v12" fill="none" stroke="#2a2118" stroke-width="1.2"/><path d="M10 28V12h28v16M6 12h36L24 4Z" fill="#8a5a32" ${T}/><path d="M24 14v8" ${T}/><path d="M20 22h8v4h-8Z" fill="#4a8fc0" ${T}/>`,
    truhe: `<path d="M6 20h36v20H6Z" fill="#8a5a32" ${T}/><path d="M6 20c0-8 6-12 18-12s18 4 18 12Z" fill="#a0703a" ${T}/><path d="M6 26h36M14 12v28M34 12v28" fill="none" stroke="#e3b740" stroke-width="2.4"/><rect x="21" y="23" width="6" height="7" rx="1" fill="#e3b740" ${T}/>`,
    schatzkammer: `<circle cx="14" cy="24" r="7" fill="none" stroke="#2a2118" stroke-width="6"/><circle cx="14" cy="24" r="7" fill="none" stroke="#e3b740" stroke-width="3"/><path d="M21 24h20M35 24v7M40 24v5" fill="none" stroke="#2a2118" stroke-width="6" stroke-linecap="round"/><path d="M21 24h20M35 24v7M40 24v5" fill="none" stroke="#e3b740" stroke-width="3" stroke-linecap="round"/>`,
    spiegel: `<ellipse cx="24" cy="19" rx="11" ry="13" fill="#dfe8ee" stroke="#2a2118" stroke-width="5"/><ellipse cx="24" cy="19" rx="11" ry="13" fill="none" stroke="#e3b740" stroke-width="2.5"/><path d="M24 32v10M19 42h10" fill="none" ${T}/><path d="M18 14q3-4 7-4" fill="none" stroke="#fff" stroke-width="2"/>`,
    laderaum: `<path d="M8 14h32v26H8Z" fill="#a07b3a" ${T}/><path d="M8 14l32 26M40 14 8 40" fill="none" stroke="#6b4a2a" stroke-width="2.5"/><path d="M8 14h32v26H8Z" fill="none" ${T}/>`,
    runen: `<path d="M10 6h28l4 6v30H6V12Z" fill="#b9a987" ${T}/><path d="M18 14v22M18 18l9-5M18 24l9-5M30 14v22M30 24l5 4" fill="none" stroke="#7a3f7d" stroke-width="3" stroke-linecap="round"/>`,
    drachen: `<path d="M6 36c4-12 12-18 22-18 6 0 10 3 12 7l4-2-1 6c-1 5-6 9-14 9H6Z" fill="#5f9a4a" ${T}/><path d="M16 22l-3-8 7 6M24 19l1-9 4 9" fill="#4f8a3c" ${T}/><path d="M34 26c1 1 2 1 3 0" fill="none" ${T}/><path d="M8 40c6-2 26-2 34 0" fill="none" stroke="#e3b740" stroke-width="3"/>`,
    woerter: `<path d="M8 8h32v32H8Z" fill="#efe4cc" ${T}/><path d="M8 19h32M8 29h32M19 8v32M29 8v32" fill="none" stroke="#2a2118" stroke-width="1"/><path d="M11 37 37 11" fill="none" stroke="#b8443a" stroke-width="5" stroke-linecap="round" opacity=".7"/><text x="13.5" y="17" font-size="8" font-family="serif" fill="#2a2118">W</text><text x="31" y="38" font-size="8" font-family="serif" fill="#2a2118">Z</text>`,
    erinnerung: `<path d="M5 12h17v26H5Z" fill="#2f5d8a" ${T}/><path d="M9 16h9v18H9Z" fill="none" stroke="#e3b740" stroke-width="1.6"/><path d="M26 10h17v26H26Z" fill="#efe4cc" ${T} transform="rotate(8 34 23)"/><path d="M34 16l2 5 5 .5-4 3.5 1.5 5-4.5-3-4.5 3 1.5-5-4-3.5 5-.5Z" fill="#e3b740" ${T} transform="rotate(8 34 23)"/>`,
    buch: `<path d="M24 12c-5-4-12-5-18-4v30c6-1 13 0 18 4 5-4 12-5 18-4V8c-6-1-13 0-18 4Z" fill="#efe4cc" ${T}/><path d="M24 12v30" ${T}/><path d="M10 16h9M10 21h9M29 16h9M29 21h9M10 26h9M29 26h9" stroke="#5a4a38" stroke-width="1.3"/>`,
    funke: `<path d="M24 6l4 13 13 5-13 5-4 13-4-13-13-5 13-5Z" fill="#f3e2a9" ${T}/>`
  };
  window.WS_SYMBOL = { svg: id => S[id] ? `<svg viewBox="0 0 48 48" aria-hidden="true">${S[id]}</svg>` : '', roh: S };
})();
