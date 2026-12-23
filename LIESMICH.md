# Wunderstube – Geschichten-Spiel
Stand: 22.12.2026

**Spielen am PC:** `index.html` doppelklicken (Chrome/Edge). Läuft ohne Server.
**Spielen am Handy:** https://wunderstube.fabelfunk.de/, dann im Browser „Zum Startbildschirm hinzufügen“.

## Aufbau
- `levels/*.json` – ein Level pro Datei (Inhalt aus den Drehbüchern). Nach Änderungen `node tools/bundle.mjs` ausführen → erzeugt das Buchpaket `buecher/nautilus/` (siehe unten).
- **Bücher als Pakete** (`js/buecher.js`): Jedes Buch liegt in `buecher/<id>/`. `buch.json` (von Hand: Titel, Untertitel, Gratis-Kapitel, Quelle der Level) → `bundle.mjs` erzeugt `buch.js` (Übersicht ohne Rätseldaten, wird beim Start geladen) und `kapitel/kNN.js` (volle Level + Hörfassung `lv.hoer`, werden erst beim Spielen nachgeladen). Hörtexte kommen aus `buecher/nautilus/hoertexte.json` (von `tools/erzeugen/hoertexte.py`). Alle Bücher stehen in `buecher/verzeichnis.js`. **Neues Buch:** Eintrag im Verzeichnis, Ordner mit `buch.json` und Leveln, eine Skript-Zeile `buecher/<id>/buch.js` in `index.html` – Level-IDs mit eigenem Präfix, damit sie über alle Bücher eindeutig bleiben.
- **Alles Gesprochene ist eine Aufnahme** (Florian 21.12.2026, gilt für alle künftigen Bücher): Das Spiel hat keine Gerätestimme. Szene, Auflösung und Erklärungen (Feld `notiz`) aller Bücher, die Texte unter „Über das Spiel“ und die Fabeln sind mit einem Sprecher (Gemini, Charon) vertont. Ohne Aufnahme fehlt der Vorlese-Knopf. **Nach jeder Textänderung und bei jedem neuen Buch:**
  1. neues Buch in `tools/erzeugen/hoertexte.py` (BUECHER) eintragen, dann `node tools/bundle.mjs` – meldet am Ende fehlende und veraltete Aufnahmen (einzeln: `python3 tools/hoerfassung/vertonen.py pruefen`, vergleicht den Text mit dem vertonten Stand).
  2. Kosten nennen und freigeben lassen, dann `GEMINI_KEY_DATEI=… python3 tools/hoerfassung/vertonen.py vertonen ARBEITSORDNER` – spricht nur das Fehlende und Veraltete. Fabeln: `fabeln.py batch`, Original-Hörbücher: `gleichklang.py`.
  3. `node tools/bundle.mjs` und `node tools/pruefen/vorlesen.cjs`.
- **Vertonte Hörtexte:** `buecher/<id>/hoerbuch/<levelId>_szene.m4a`, `_aufloesung.m4a`, `_notiz.m4a` (auch .mp3/.ogg/.opus) ablegen, dann `node tools/bundle.mjs` – das Paket kennt sie dann (`buch.audio`). Der Hörbuch-Spieler nimmt die Datei (läuft auch bei ausgeschaltetem Bildschirm, Steuerung auf dem Sperrbildschirm).
- **Handy-Bilder:** `tools/bilder/klein.py` (läuft in `bundle.mjs` mit) legt zu jedem `bilder/kapNN/*.webp` eine Fassung 540×960 in `bilder/kapNN/klein/` an (ca. 120 statt 350 KB). `buch.bilderKlein` wird nur gesetzt, wenn alle da sind. Welche Größe geladen wird, entscheidet `js/buecher.js` (Handy klein, Tablet groß, wählbar unter Speicherplatz).
- **Original-Hörbuch:** `tools/erzeugen/original.py` (läuft in `bundle.mjs` mit) zerlegt den Hartleben-Text in Teile je Buchkapitel (`buecher/nautilus/original/bXkNN.js`, Bildanker per Wortvergleich mit Szene/Auflösung des passenden Levels) und schreibt die Vertonungsvorlage `tools/hoerfassung/original-texte.json`. Vertonte Teile als `buecher/nautilus/original/<teilId>.m4a` ablegen (z. B. `b1k01_01.m4a`), dann `bundle.mjs`. Freigeschaltet nach dem letzten Level, Auswahl im 🎧-Fenster.
- **Speicherplatz:** Jedes Paket hat eigene Zwischenspeicher (`js/speicherteil.js`: daten/bilder/hoerbuch/original). Einstellungen → Speicherplatz (`js/speicher.js`) zeigt je Buch Geschichte, Hörbuch und Original mit Laden/Löschen; gezählt wird über die Dateiliste des Buches, weil ein Paket mehrere Bücher enthalten kann. Dateigrößen stehen in `buecher/<id>/groessen.json` (von `bundle.mjs`). Beim Hören bleiben die vorgeladenen nächsten Abschnitte gespeichert; vollständig offline ist ein Hörbuch erst nach „Laden“. Der Spielstand bleibt beim Löschen erhalten. Freischaltcode der Original-Hörbücher: nur hier, viermal auf „Noch nicht freigeschaltet“ tippen; im Spiel bewusst nirgends erwähnt. Prüfen: `node tools/pruefen/speicher.cjs`.
- `js/menue.js` – Startseite (Wunderstube, Geschichten, „Weiterlesen“), Bücherregal, Einstellungen, „Über das Spiel“. Geräte-Einstellungen in `localStorage` `geschichten-spiel.einst.v1` (nicht abgeglichen); „Ruhige Fahrt“ steht im Spielstand.
- `js/klang.js` – Tippgeräusche (Holz, Tropfen, Glas, Feder, aus) und drei Musikstücke (Tiefsee, Salon der Nautilus, Spieluhr; „Passend zum Ort“ wählt je Bereich), alles per Web Audio im Gerät erzeugt, keine Audiodateien. Eigenentwürfe †.
- `js/sync.js` – Spielstand als Datei sichern/laden; Google-Synchronisation (siehe unten).
- `sw.js` – Offline-Spielen (Netz zuerst, sonst letzte geladene Fassung). `datenschutz.html` – Datenschutzerklärung (Kontakt noch eintragen).
- Hell/Dunkel: Farben über CSS-Variablen in `css/spiel.css` (`--flaeche`, `--schrift`, `--rand` …), dunkle Werte unter `:root[data-thema="dunkel"]`. Spielbretter der Wunderstube behalten ihre Farben.
- **Spielstand je Buch:** gemeinsam für alle Bücher sind Perlen, Wunderstube (`zv`), Tagesrätsel. Je Buch in `stand.buecher[buchId]`: Erfahrung `ep`, Leser `avatar` (Name, Eigenschaften, getragener Titel), `kapitelOffen` – mit jedem Buch beginnt der Leser neu. `sterne`, `bezahlt`, `gegenstaende`, `titel` bleiben flach (Level-IDs sind global eindeutig). Zugriff: `Spiel.konto.buch(id?)`. Alte Stände (ep/avatar oben) zieht `kern.js` beim Laden einmalig nach `buecher.nautilus` um.
- `js/kabinett.js` – Kabinett je Buch (Knopf in der Buchübersicht): Leser (Name, Rang nach EP †; Ränge aus `buch.json` `raenge: [[EP, Name, Zeichen], …]`, sonst allgemeine), 6 Eigenschaften (Perlen-Training, Stufen 0–3 †; Wirkung in `kern.js` und den Mechaniken über `ctx.boni`), Sammlung (Gegenstände, Titel), Logbuch, Zahlen.
- Einführung beim ersten Start (`menue.js`) und beim ersten Rätsel (`kern.js`); Rückmeldung per E-Mail an wohlzeit.app@gmail.com mit Gerätedaten; Tagesrätsel in `sammlung.js`; „Alle Bilder offline laden“ und „Weniger Bewegung“ in den Einstellungen.
- `js/kern.js` – Kapitelübersicht (aufklappbar), Szene, Level-Rahmen (Fassungspunkte, Sterne, Tipps, Ruhige Fahrt, Vorlesen), Speicherstand im Browser.
- **Personen & Orte** (`Regal.register`, 👥 auf Buchseite, Kapitelübersicht, Szene und im Hörbuch-Spieler): Jedes Buch braucht `buecher/<id>/register.json` (von Hand: `name`, `art` person/ort, `text`, `suche`, bei mehreren Werken `werk`; `sucheOriginal`, wenn der Buchtext anders schreibt oder der Name dort schon vor der Vorstellung fällt). `bundle.mjs` sucht daraus das erste Level (`ab`) und die erste Stelle im Original-Hörbuch (`hoer`) und meldet Lücken. Texte ohne Vorgriff: nur, was an dieser ersten Stelle bekannt ist. Prüfen: `node tools/pruefen/register.cjs`.
- **Lesefeld** (Szene/Auflösung und Hörbuch-Spieler, `lesefeld()` in `kern.js`): halbtransparent, am Pfeil stufenlos von ganz unten (nur Bild) bis ganz oben ziehbar; Antippen von Pfeil oder Bild blendet den Text aus/ein. Höhe je Gerät in `Einst.textHoehe`. Der gesprochene Satz bleibt sichtbar (`vlFolgen`). Erklärungen (`notiz`) lesen sich genauso vor (Lautsprecher oben im Fenster) und laufen wie die Szene in der Leiste über der Aufgabe weiter. Untere Leiste nur mit Symbolen (`SYMBOLE`, immer mit `aria-label`). Prüfen: `node tools/pruefen/lesefeld.cjs`.
- **Zoom** (`js/zoom.js`): zwei Finger vergrößern überall das sichtbare Bild an der Stelle zwischen den Fingern, höchstens bis zum Bildrand schiebbar, beim Loslassen zurück. Browser-Zoom der ganzen Seite wird abgefangen (manche Handys übergehen `user-scalable=no`). Prüfen: `node tools/pruefen/zoom.cjs`.
- `js/mech/` – Mechaniken: `sortieren.js` (A Strömung, A mit Weichen, C Leiste), `brett.js` (B Indizienbrett, Wahl ohne Wertung), `ueberzeugen.js`, `kurs.js`, `beobachten.js` (A Abfolge, B Blitzbild, C Suchbild), Bahnenplan in `sortieren.js` (K2 L1), `zahlenrad.js`.
- `js/loesung.js` – zeigt die Lösung nach „Aufgabe überspringen“, abgeleitet aus den Leveldaten. Neue Mechanik: dort unter `ARTEN` eintragen.
- `js/zeitvertreib/` – **Wunderstube** (Spielesammlung neben der Geschichte, Konzept: `claude/minispiele-v0.1.md`): `sammlung.js` (Menü, Levelpfad mit 10er-Blöcken, Meisterstück, Belohnung, Fabelbuch), je Spiel eine Datei (`traenke`, `edelsteine`, `goldschmied`, `burghof` (= „Schlossknacken“, id wegen der Spielstände unverändert), `hof` (= „Burghof“: Karren durch Tore ihrer Farbe, Löser `hof-kern.js`), `brunnen`, `truhe`, `schatzkammer`, `spiegel`, `runen`, `drachen`, `woerter`, `erinnerung`; Bonus `laderaum` ohne Level), Spiellogik für Erzeuger in `*-kern.js`. Feste Level in `js/zeitvertreib/daten/*.js`, Fabeltexte in `daten/fabeln.js` (nur gemeinfreier Originalwortlaut). Stil in `css/zeitvertreib.css`. Alle Spiele sind Eigenentwürfe ohne Buchgrundlage †.
- `tools/wunderstube/*.mjs` – Level-Erzeuger mit Löser bzw. Test-Bot (je 200 Level in 20 Blöcken; Level 1–100 bleiben beim Neuerzeugen gleich, Schlossknacken (`burghof.mjs`) übernimmt sie aus der vorhandenen Datei; Bericht `bericht-*.txt`). Neu erzeugen: `node tools/wunderstube/<spiel>.mjs`, danach `node tools/wunderstube/startpruefung.mjs`. Schatzkammer = Märchen-Mahjong (Spiellogik `js/zeitvertreib/schatzkammer-kern.js`, jedes Level per Bauweise lösbar und Zug für Zug nachgeprüft).
- **Reisepunkte** sind abgeschafft (`REGELN.ohneReisepunkte` in `kern.js`); Story-Level kosten nichts. Die Weltkarte ist entfernt.
- `tools/tester/` – **Spieltester**: spielt alle Buch- und Minispiel-Level, Menüs, Spielstand, Offline und Zufallseingaben im Browser durch. Übersicht: `tools/tester/LIESMICH.md`.
- `tools/erzeugen/` – Python-Skripte, die Szene/Auflösung/Logbuch aus den Drehbüchern übernehmen.
- † in den Leveldaten = ohne Buchgrundlage; im Spiel wird das Zeichen ausgeblendet.
- `bilder/kapXX/` – Szenenbilder als WebP (aus den Originalen in `..\Bilder` verkleinert).

## Stand
10 Bände mit 16 Werken und 617 Leveln, alle Spieltexte vertont. Wunderstube mit 13 Spielen × 200 Level, Fabelbuch mit 260 Seiten (eine je Meisterstück-Siegel), Bonusspiel Laderaum.

## Bilder
- Szenenbild: `bilder/kapKK/kKK_NN_name.webp`. Lösungsbild (Auflösung nach dem Rätsel): `bilder/kapKK/kKK_NNb_name.webp` – der Generator (`tools/erzeugen/k01.py`, `k02.py`) findet es automatisch; fehlt es, bleibt das Szenenbild.
- Begriffe mit Erklärung (antippbar im Text): `js/begriffe.js`.

## Bilder-Werkstatt (bilder.html)
`bilder.html` zeigt alle Bild-Prompts und welche Bilder noch fehlen; je Bild Knöpfe „Prompt kopieren“ und „Dateiname kopieren“ (ohne Endung), dazu „Erledigt“ (merkt sich das Gerät). Auf dem Handy: https://olffarg-dotcom.github.io/Wunderstube/bilder.html
Die Liste steht in `js/bilderliste.js` und wird von `node tools/bilderliste.mjs [Ordner …]` erzeugt (läuft auch am Ende von `node tools/bundle.mjs`). Gelesen werden alle `bildprompts-*.md` und das neueste `bildstil-v*.md` aus `../../knowledge/claude` und `../../entwuerfe` (Projektordner). Neue Prompt-Dokumente kommen so automatisch hinein. Ob ein Bild im Spiel liegt, prüft die Seite zusätzlich beim Öffnen (`bilder/kapKK/<name>.webp`).

## Kapitel 2 – Bilder nachtragen
- Bis die Bilder da sind, zeigt das Spiel Platzhalter (`bilder/kap02/*.svg`, erzeugt mit `tools/erzeugen/platzhalter_k02.py`).
- Echtes Bild als `bilder/kap02/k02_NN_name.webp` ablegen, dann `python3 tools/erzeugen/k02.py` und `node tools/bundle.mjs` – der Generator nimmt automatisch das WebP.
- Suchbilder L2 und L4: Die Tippflächen (`tools/erzeugen/k02_daten.py`, in % des Bildes) passen nur zum Platzhalter und müssen für das echte Bild neu eingetragen werden.
Mit † markierte Werte (Perlen, Tipp-Preise, Tipp-Texte) sind Startwerte ohne Buchgrundlage.

## Google-Synchronisation einrichten
Spielstand über den versteckten App-Ordner in Google Drive (Berechtigung `drive.appdata`, von Google als „nicht sensibel“ eingestuft). Kein eigener Server nötig.
1. https://console.cloud.google.com → neues Projekt „Wunderstube“ (eigenes Projekt, nicht das von Wohlzeit).
2. APIs & Dienste → Bibliothek → **Google Drive API** aktivieren.
3. Google Auth Platform (früher „OAuth-Zustimmungsbildschirm“): Branding = App-Name „Wunderstube“ + Support-E-Mail; Zielgruppe = **Extern**, eigene Gmail-Adresse als **Testnutzer**; Datenzugriff → Bereich `https://www.googleapis.com/auth/drive.appdata` hinzufügen.
4. Clients → Client erstellen → **Webanwendung** → Autorisierte JavaScript-Quellen: `https://olffarg-dotcom.github.io` (zum Testen am PC zusätzlich `http://localhost:8000`). Weiterleitungs-URIs: keine.
5. Die **Client-ID** (endet auf `.apps.googleusercontent.com`) in `js/sync.js` bei `GOOGLE_CLIENT_ID` eintragen. Sie ist nicht geheim. Das Client-Secret wird nicht gebraucht.
6. Für alle Spieler später: Zielgruppe „In Produktion“ veröffentlichen; Datenschutz-Link `https://olffarg-dotcom.github.io/Wunderstube/datenschutz.html`.
Regel: Es gilt der zuletzt geänderte Stand; haben sich seit dem letzten Abgleich beide Seiten geändert, fragt das Spiel. Abgleich beim ersten Antippen nach dem Start, danach 8 s nach jeder Änderung und beim Verlassen der App.
Hinweis Capacitor (App-Store-Fassung): In einer eingebetteten WebView blockiert Google diese Anmeldung; dort braucht es ein natives Anmelde-Plugin und einen Android-/iOS-Client.
