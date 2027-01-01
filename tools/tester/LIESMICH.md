# Spieltester
Stand: 22.12.2026

Skripte, die das Spiel im Browser (Playwright, Chromium) wie ein Mensch bedienen: tippen, lösen, scheitern, abbrechen, zurück. Alle laufen gegen den Arbeitsstand, ändern nichts am Spiel und kosten nichts. Berichte landen in `/tmp/spieltest` oder in `--aus=Ordner`.

| Skript | Prüft | Dauer (4 Kerne) |
|---|---|---|
| `gruppen.sh --geraet=klein` | jedes Buchlevel: richtig gelöst, mit Fehlern, verloren, mit Tipps, übersprungen; Sterne, Perlen, EP, Speicherung, abgeschnittene oder verdeckte Teile | 2 bis 5 min je Gerät |
| `buecher.cjs --buch=poe --arten=perfekt` | dasselbe für einzelne Werke | unter 1 min |
| `gruppen-mini.sh` | alle Minispiel-Level samt Belohnung | mehrere min, mit `--von/--bis` teilen |
| `gewinnbar.cjs goldschmied\|edelsteine` | ob jedes Level überhaupt zu schaffen ist | etwa 1 min |
| `rahmen.cjs --teil=neu,schirme,zurueck,konto,perlen,stand,doppelt,offline` | Neuinstallation, alle Menüs, Android-Zurück, Perlenkonto, Perlen nur einmal je Level und Zurücksetzen, alte und beschädigte Spielstände, Doppeltipps, Offline | je unter 1 min |
| `affe.cjs` | Zufallstester: tippt wild herum, sucht Abstürze, Sackgassen, Perlensprünge | etwa 1 min |
| `dauerspiele.cjs` | Spiele ohne Punkte: spielen, neu laden, weiterspielen, gewinnen, Bestwert, kaputte Stände; Katersprung spielt `katerbot.js` durch alle Abfolgen, Zwischenstrecken, Endgegner und die ganze Geschichte | etwa 1 min |
| `klang.cjs` | ob Geräusche und Musik nach Hörbuch, Unterbrechung, stehender Uhr, Gerätefehler und langem Hintergrund wiederkommen (Störungen nachgebildet) | 15 s |
| `dateien.cjs` | ob jede genannte Bild-, Ton- und Programmdatei da ist | 2 s |
| `texte.cjs --aus=/tmp/tx` | schreibt alle Spieltexte lesbar je Kapitel heraus und listet unbekannte Wörter | Sekunden |

Geräte: `klein` 360×640, `handy` 412×915, `tablet` 800×1280.

## Vor einer Veröffentlichung
1. Nach Textänderungen `node tools/bundle.mjs --schnell` (ohne Bilder und Original-Hörbuch, etwa 2 s), dann `python3 tools/hoerfassung/vertonen.py pruefen`.
2. `dateien.cjs`, `rahmen.cjs`, `affe.cjs`; bei neuen oder geänderten Leveln `buecher.cjs` für das betroffene Werk, bei Änderungen an `kern.js` oder `mech/` alle Bücher auf `klein`.
3. `node tools/wunderstube/startpruefung.mjs` bei Änderungen an der Wunderstube.

## Was die Skripte nicht können
Hören, Schönheit und Spaß beurteilen, echte Android-Eigenheiten (Tastatur, Sperrbildschirm, wenig Speicher). Ob ein Rätsel aus Szene, Erklärung und Aufgabe lösbar ist, muss gelesen werden: `texte.cjs` stellt dafür alles zusammen, was vor dem Lösen sichtbar ist.

## Neue Mechanik
In `spieler-buch.js` unter `M` einen Eintrag mit `loese` (spielt richtig zu Ende) und `falsch` (macht genau einen Fehler) anlegen; Minispiele entsprechend in `spieler-mini.js`.
