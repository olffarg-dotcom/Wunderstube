/* Umzug von der alten Adresse (GitHub Pages) auf die neue (Cloudflare, eigene Domain).
   Der Browser speichert Spielstand und Einstellungen getrennt je Adresse. Deshalb nimmt die alte Adresse den
   Speicher mit: Sie leitet auf die neue Adresse um und hängt ihn an (#umzug=…). Die neue Adresse übernimmt ihn,
   bevor das Spiel startet, und entfernt ihn sofort wieder aus der Adresszeile.
   Regel: Fehlt ein Eintrag auf der neuen Adresse, wird er übernommen. Gibt es dort schon einen Spielstand,
   gilt der zuletzt geänderte (Feld „geaendert“). Läuft vor allen anderen Skripten. */
(function () {
  'use strict';
  var ALT = 'olffarg-dotcom.github.io';
  var NEU = 'https://wunderstube.fabelfunk.de/';
  var STAND = 'geschichten-spiel.stand.v1';
  var SCHLUESSEL = [STAND, 'geschichten-spiel.einst.v1', 'geschichten-spiel.sync.v1', 'wunderstube.bildgroesse'];
  try {
    if (location.hostname === ALT) {
      var daten = {};
      SCHLUESSEL.forEach(function (k) { var v = localStorage.getItem(k); if (v !== null) daten[k] = v; });
      location.replace(NEU + (Object.keys(daten).length ? '#umzug=' + encodeURIComponent(JSON.stringify(daten)) : ''));
      return;
    }
    if (location.hash.indexOf('#umzug=') !== 0) return;
    var mit = JSON.parse(decodeURIComponent(location.hash.slice(7)));
    history.replaceState(null, '', location.pathname + location.search);
    var geaendert = function (roh) { try { return JSON.parse(roh).geaendert || 0; } catch (e) { return 0; } };
    SCHLUESSEL.forEach(function (k) {
      if (typeof mit[k] !== 'string') return;
      var hier = localStorage.getItem(k);
      if (hier === null || (k === STAND && geaendert(mit[k]) > geaendert(hier))) localStorage.setItem(k, mit[k]);
    });
  } catch (e) { /* ungültige Daten oder Speicher gesperrt: Spiel startet normal */ }
})();
