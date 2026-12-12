# Geschichten-Spiel – Prototyp (Kapitel 1–2)
Stand: 12.12.2026

**Spielen am PC:** `index.html` doppelklicken (Chrome/Edge). Läuft ohne Server.
**Spielen am Handy:** https://olffarg-dotcom.github.io/Wunderstube/, dann im Browser „Zum Startbildschirm hinzufügen“.

## Aufbau
- `levels/*.json` – ein Level pro Datei (Inhalt aus den Drehbüchern). Nach Änderungen `node tools/bundle.mjs` ausführen → erzeugt `js/levels.js`.
- `js/kern.js` – Übersicht, Szene, Level-Rahmen (Fassungspunkte, Sterne, Tipps, Ruhige Fahrt, Vorlesen), Speicherstand im Browser.
- `js/mech/` – Mechaniken: `sortieren.js` (A Strömung, A mit Weichen, C Leiste), `brett.js` (B Indizienbrett, Wahl ohne Wertung), `ueberzeugen.js`, `kurs.js`, `beobachten.js` (A Abfolge), `zahlenrad.js`.
- `tools/erzeugen/` – Python-Skripte, die Szene/Auflösung/Logbuch aus den Drehbüchern übernehmen.
- † in den Leveldaten = ohne Buchgrundlage; im Spiel wird das Zeichen ausgeblendet.
- `bilder/kapXX/` – Szenenbilder als WebP (aus den Originalen in `..\Bilder` verkleinert).

## Stand
Spielbar: Kapitel 1 komplett (7 Level). Es fehlen: Beobachten B/C, Kapitel 2, Weltkarte/Reisepunkte, Avatar, Bilder K2.
Mit † markierte Werte (Perlen, Tipp-Preise, Tipp-Texte) sind Startwerte ohne Buchgrundlage.
