/* Lösung eines Rätselschritts zum Anzeigen, wenn jemand die Aufgabe überspringt (kern.js).
   Alles kommt aus den Leveldaten, es gibt keine eigenen Lösungstexte zu pflegen.
   Öffentlich: Loesung.zeigen(schritte, lv) → Element */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const zeile = (vor, text) => $('li', {}, vor ? $('b', { text: vor + ' ' }) : null, text);
  const liste = (...z) => $('ul', { class: 'loesung-liste' }, ...z);
  const folge = t => $('ol', { class: 'loesung-liste' }, t.map(x => $('li', { text: x })));
  const key = (x, y) => x + ',' + y;

  // Kurs: freien Weg über alle Wegpunkte suchen, ohne Sperren, spätere Wegpunkte oder die eigene Linie zu berühren
  function kursWeg(sd) {
    const wp = sd.wegpunkte, sperren = new Set(sd.sperren.map(s => key(s.x, s.y)));
    const RI = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (let versuch = 0; versuch < 24; versuch++) {
      const ri = RI.map((_, i) => RI[(i * (versuch & 4 ? 3 : 1) + versuch) % 4]);
      const pfad = [wp[0]], belegt = new Set([key(wp[0].x, wp[0].y)]);
      const gut = wp.slice(1).every((ziel, n) => {
        const tabu = new Set([...belegt, ...wp.slice(n + 2).map(p => key(p.x, p.y))]);
        const start = pfad[pfad.length - 1], her = new Map([[key(start.x, start.y), null]]), schlange = [start];
        while (schlange.length) {
          const a = schlange.shift();
          if (a.x === ziel.x && a.y === ziel.y) {
            const stueck = []; for (let c = a; c; c = her.get(key(c.x, c.y))) stueck.unshift(c);
            stueck.slice(1).forEach(c => { pfad.push(c); belegt.add(key(c.x, c.y)); }); return true;
          }
          for (const [dx, dy] of ri) {
            const b = { x: a.x + dx, y: a.y + dy }, k = key(b.x, b.y);
            if (b.x < 0 || b.y < 0 || b.x >= sd.breite || b.y >= sd.hoehe || sperren.has(k) || tabu.has(k) || her.has(k)) continue;
            her.set(k, a); schlange.push(b);
          }
        }
        return false;
      });
      if (gut) return pfad;
    }
    return null;
  }
  function kurs(sd) {
    const pfad = kursWeg(sd), e = $('div', { class: 'loesung-karte' });
    if (pfad) {
      const m = p => `${p.x + .5} ${p.y + .5}`;
      e.innerHTML = `<svg viewBox="0 0 ${sd.breite} ${sd.hoehe}" aria-hidden="true">
        ${sd.sperren.map(s => `<rect class="sperre" x="${s.x}" y="${s.y}" width="1" height="1"/>`).join('')}
        <path d="M${pfad.map(m).join('L')}"/>
        ${sd.wegpunkte.map((p, i) => `<circle cx="${p.x + .5}" cy="${p.y + .5}" r=".42"/><text x="${p.x + .5}" y="${p.y + .72}">${i + 1}</text>`).join('')}</svg>`;
    }
    return [pfad ? e : null, folge(sd.wegpunkte.map(p => p.name))];
  }

  function suchbild(sd, lv) {
    const ar = sd.seitenverhaeltnis || 9 / 16, namen = sd.gruppen
      ? sd.gruppen.map(g => `${g.name} (${sd.ziele.filter(z => z.gruppe === g.id).length})`) : sd.ziele.map(z => z.name);
    const bild = $('div', { class: 'loesung-bild', style: `aspect-ratio:${ar};background-image:url('${sd.bild || lv.bild}')` },
      sd.ziele.map((z, i) => $('span', { 'aria-hidden': 'true', style: `left:${z.x}%;top:${z.y}%`, text: String(i + 1) })));
    return [bild, sd.gruppen ? liste(...namen.map(n => zeile('', n))) : folge(namen)];
  }

  const ARTEN = {
    auswahl: sd => [sd.frage ? $('p', { text: sd.frage }) : null, liste(...sd.optionen.filter(o => o.richtig).map(o => zeile('✓', o.text)))],
    ueberzeugen: sd => liste(...sd.runden.map(r => $('li', {}, $('i', { text: r.einwand }), $('br'), '✓ ' + r.karten.filter(k => k.richtig).map(k => k.text).join(' / ')))),
    'sortieren-a': sd => liste(...sd.faecher.map(f => [f, sd.karten.filter(k => k.fach === f.id)]).filter(x => x[1].length).map(([f, k]) => zeile(f.name + ':', k.map(x => x.text).join(' · ')))),
    'sortieren-b': sd => liste(...sd.tafeln.map(t => zeile(t.name + ':', sd.karten.filter(k => k.passt.some(p => p.tafel === t.id)).map(k => k.text).join(' · '))),
      ...(sd.karten.some(k => !k.passt.length) ? [zeile('Passt nirgends:', sd.karten.filter(k => !k.passt.length).map(k => k.text).join(' · '))] : [])),
    'sortieren-c': sd => liste(...sd.plaetze.map(p => zeile(p.label, sd.karten.filter(k => k.platz === p.id).map(k => k.text).join(' / '))),
      ...(sd.karten.some(k => !k.platz) ? [zeile('Gehört nicht dazu:', sd.karten.filter(k => !k.platz).map(k => k.text).join(' · '))] : [])),
    weichen: sd => liste(...sd.weichen.map(w => zeile(w.name + ':', w.ausgaenge.find(a => a.richtig).text))),
    zahlenrad: sd => [sd.frage ? $('p', { text: sd.frage }) : null, liste(zeile('', [sd.vorText, sd.loesung, sd.nachText].filter(x => x != null && x !== '').join(' ').replace(/ ([.,;:])/g, '$1')))],
    abfolge: sd => folge(sd.bewegungen.slice(0, Math.max(...sd.runden))),
    blitzbild: sd => liste(...sd.faecher.map(f => zeile(f.name + ':', sd.karten.filter(k => k.fach === f.id).map(k => k.text).join(' · ')))),
    entziffern: sd => liste(zeile('', sd.klartext), ...(sd.deutsch ? [zeile('Deutsch:', sd.deutsch)] : [])),
    bahnenplan: sd => liste(...sd.bloecke.map((b, i) => zeile(b, sd.bahnen.map((x, j) => `${x.name} ${sd.rollen[(i + j) % 2].text}`).join(', ')))),
    weichenkurs: sd => folge(sd.wegpunkte.map(p => p.name)),
    kurs, suchbild
  };
  function zeigen(schritte, lv) {
    const teile = schritte.filter(sd => ARTEN[sd.mechanik]);
    if (!teile.length) return null;
    return $('div', { class: 'loesung', tabindex: '0', role: 'region', 'aria-label': 'Lösung' }, $('h3', { text: 'Die Lösung' }),
      teile.map((sd, i) => $('div', { class: 'loesung-teil' }, sd.aufgabe && sd.aufgabe !== (teile[i - 1] || {}).aufgabe ? $('p', { class: 'hinweis-klein', text: sd.aufgabe }) : null, ARTEN[sd.mechanik](sd, lv))));
  }
  window.Loesung = { zeigen, _kursWeg: kursWeg };
})();
