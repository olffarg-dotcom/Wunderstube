# Geschichten-Spiel – Prototyp (Kapitel 1–2)
Stand: 12.12.2026

**Spielen am PC:** `index.html` doppelklicken (Chrome/Edge). Läuft ohne Server.
**Spielen am Handy:** https://olffarg-dotcom.github.io/Wunderstube/, dann im Browser „Zum Startbildschirm hinzufügen“.

## Aufbau
- `levels/*.json` – ein Level pro Datei (Inhalt aus den Drehbüchern). Nach Änderungen `node tools/bundle.mjs` ausführen → erzeugt `js/levels.js`.
- `js/kern.js` – Übersicht, Szene, Level-Rahmen (Fassungspunkte, Sterne, Tipps, Ruhige Fahrt, Vorlesen), Speicherstand im Browser.
- `js/mech/` – Mechaniken: `sortieren.js` (A Strömung, A mit Weichen, C Leiste), `brett.js` (B Indizienbrett, Wahl ohne Wertung), `ueberzeugen.js`, `kurs.js`, `beobachten.js` (A Abfolge, B Blitzbild, C Suchbild), Bahnenplan in `sortieren.js` (K2 L1), `zahlenrad.js`.
- `js/zeitvertreib/` – **Wunderstube** (Spielesammlung neben der Geschichte, Konzept: `claude/minispiele-v0.1.md`): `sammlung.js` (Menü, Levelpfad mit 10er-Blöcken, Meisterstück, Belohnung, Fabelbuch), je Spiel eine Datei (`traenke`, `edelsteine`, `goldschmied`, `burghof`, `brunnen`, `truhe`, `schatzkammer`, `spiegel`; Bonus `laderaum` ohne Level), Spiellogik für Erzeuger in `*-kern.js`. Feste Level in `js/zeitvertreib/daten/*.js`, Fabeltexte in `daten/fabeln.js` (nur gemeinfreier Originalwortlaut). Stil in `css/zeitvertreib.css`. Alle Spiele sind Eigenentwürfe ohne Buchgrundlage †.
- `tools/wunderstube/*.mjs` – Level-Erzeuger mit Löser bzw. Test-Bot (je 100 Level, Bericht `bericht-*.txt`). Neu erzeugen: `node tools/wunderstube/<spiel>.mjs`.
- **Reisepunkte** (in `kern.js`, Werte †): max. 10, +1 je 30 Min.; erster Start eines Story-Levels kostet 1, Wiederholen frei. Wunderstube: 1–2 Sterne = +1, 3 Sterne = +2 Reisepunkte (höchstens 10 am Tag), Perlen = Sterne; Meisterstück doppelt.
- `tools/erzeugen/` – Python-Skripte, die Szene/Auflösung/Logbuch aus den Drehbüchern übernehmen.
- † in den Leveldaten = ohne Buchgrundlage; im Spiel wird das Zeichen ausgeblendet.
- `bilder/kapXX/` – Szenenbilder als WebP (aus den Originalen in `..\Bilder` verkleinert).

## Stand
Spielbar: Kapitel 1 und 2 komplett (je 7 Level). Wunderstube mit 8 Spielen × 100 Level, Bonusspiel Laderaum, Reisepunkte. Es fehlen: Weltkarte, Avatar, Bilder K2.

## Bilder
- Szenenbild: `bilder/kapKK/kKK_NN_name.webp`. Lösungsbild (Auflösung nach dem Rätsel): `bilder/kapKK/kKK_NNb_name.webp` – der Generator (`tools/erzeugen/k01.py`, `k02.py`) findet es automatisch; fehlt es, bleibt das Szenenbild.
- Begriffe mit Erklärung (antippbar im Text): `js/begriffe.js`.

## Kapitel 2 – Bilder nachtragen
- Bis die Bilder da sind, zeigt das Spiel Platzhalter (`bilder/kap02/*.svg`, erzeugt mit `tools/erzeugen/platzhalter_k02.py`).
- Echtes Bild als `bilder/kap02/k02_NN_name.webp` ablegen, dann `python3 tools/erzeugen/k02.py` und `node tools/bundle.mjs` – der Generator nimmt automatisch das WebP.
- Suchbilder L2 und L4: Die Tippflächen (`tools/erzeugen/k02_daten.py`, in % des Bildes) passen nur zum Platzhalter und müssen für das echte Bild neu eingetragen werden.
Mit † markierte Werte (Perlen, Tipp-Preise, Tipp-Texte) sind Startwerte ohne Buchgrundlage.
