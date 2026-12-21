# Fabelbuch-Texte

260 gemeinfreie Texte (Seiten 1–80 unverändert, 81–120 ergänzt für 12 Spiele, 121–260 ergänzt Dez. 2026 für 13 Spiele × 20 Siegel) im Originalwortlaut, eine Seite je Meisterstück-Siegel.

| Autor | Anzahl | Vorlage |
|---|---|---|
| Brüder Grimm, KHM 7. Aufl. 1857 | 74 | de.wikisource.org (Seitenquelltext, Ausgabe letzter Hand) |
| Gellert, Fabeln und Erzählungen | 60 | Projekt Gutenberg Nr. 9335 |
| Lessing, Fabeln (1759) + Fabeln und Erzählungen in Versen | 44 + 9 | Projekt Gutenberg Nr. 9375 und 9158 |
| Wilhelm Hey, Fünfzig Fabeln für Kinder (1833) | 50 (alle) | de.wikisource.org (Ausgabe Braunschweig 1920) |
| Ludwig Bechstein, Märchenbuch (Hesse & Becker) | 14 | Projekt Gutenberg Nr. 63465 |
| Wilhelm Busch, Max und Moritz (Aufl. 1906) | 9 | Projekt Gutenberg Nr. 17161 |

`python3 bau.py` erzeugt `js/zeitvertreib/daten/fabeln.js` aus `quellen/`.
Eingriffe: Zeilenumbrüche zusammengeführt (Prosa), „--“ → Gedankenstrich, Kopfzeilen/Bildhinweise entfernt,
offensichtliche Satzfehler berichtigt („Un du“, „antworibete“; bei Busch die Korrekturen der Gutenberg-Vorlage).
Weggelassen: Lessing „Der Esel und der Wolf“, „Die Geschichte des alten Wolfs“ (zu lang); Grimm „Die Brosamen auf dem Tisch“ (Mundart), „Lieb und Leid theilen“.
Grimm-Rechtschreibung (gieng, thun) bleibt wie 1857.

Seiten 121–260: Auswahl nach Eignung (ab 13 Jahren). Weggelassen u. a. Grimm in Mundart („Der Hase und der Igel“ ist 1857 plattdeutsch),
Grimm/Bechstein mit Mord oder Judenfeindlichkeit („Das Rebhuhn“, „Der Jude im Dorn“), Lessing-Verserzählungen mit Zoten
(„Das Geheimnis“, „Der Eremit“, „Nix Bodenstrom“, „Faustin“ u. a.). Hey „Störche“ kommt zweimal vor → „Störche (I)/(II)“;
Lessing „Der Tanzbär“ → „Der Tanzbär (Lessing)“ (Gellert hat denselben Titel, Hörfassungen sind nach Titel abgelegt).
Grimm-Texte holt man mit den Seitenquelltexten von Wikisource (`index.php?title=Seite:…&action=raw`, SeitePR/PoemPR, Abschnitt „text“).
Für die neuen Seiten gibt es noch keine Hörfassung: Vorlesen nutzt die Gerätestimme, bis `tools/hoerfassung/fabeln.py` sie vertont.
