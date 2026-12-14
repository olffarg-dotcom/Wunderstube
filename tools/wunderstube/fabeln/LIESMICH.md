# Fabelbuch-Texte

120 gemeinfreie Texte (Seiten 1–80 unverändert, 81–120 ergänzt für 12 Spiele) im Originalwortlaut, eine Seite je Meisterstück-Siegel.

| Autor | Anzahl | Vorlage |
|---|---|---|
| Lessing, Fabeln (1759) | 44 | Projekt Gutenberg Nr. 9375 |
| Brüder Grimm, KHM 7. Aufl. 1857 | 32 | de.wikisource.org (Seitenquelltext, Ausgabe letzter Hand) |
| Gellert, Fabeln und Erzählungen | 27 | Projekt Gutenberg Nr. 9335 |
| Wilhelm Busch, Max und Moritz (Aufl. 1906) | 9 | Projekt Gutenberg Nr. 17161 |
| Wilhelm Hey, Fünfzig Fabeln für Kinder (1833) | 8 | de.wikisource.org (Ausgabe Braunschweig 1920) |

`python3 bau.py` erzeugt `js/zeitvertreib/daten/fabeln.js` aus `quellen/`.
Eingriffe: Zeilenumbrüche zusammengeführt (Prosa), „--“ → Gedankenstrich, Kopfzeilen/Bildhinweise entfernt,
offensichtliche Satzfehler berichtigt („Un du“, „antworibete“; bei Busch die Korrekturen der Gutenberg-Vorlage).
Weggelassen: Lessing „Der Esel und der Wolf“, „Die Geschichte des alten Wolfs“ (zu lang); Grimm „Die Brosamen auf dem Tisch“ (Mundart), „Lieb und Leid theilen“.
Grimm-Rechtschreibung (gieng, thun) bleibt wie 1857.
