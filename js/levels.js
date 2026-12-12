// AUTOMATISCH ERZEUGT aus levels/*.json – nicht von Hand ändern (node tools/bundle.mjs)
window.LEVELS = [
 {
  "id": "k01_l01",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 1,
  "titel": "Die schweifende Klippe",
  "buch": "Bd. 1, Kap. 1",
  "bild": "bilder/kap01/k01_01_schweifende-klippe.webp",
  "szene": "Im Jahr 1866 beunruhigt ein rätselhaftes Ereignis die Welt. Schiffe begegnen auf hoher See einem gewaltigen Gegenstand: lang, spindelförmig, manchmal leuchtend, viel größer und schneller als ein Wal. Am 20. Juli 1866 hält Kapitän Baker vom Dampfer Governor Higginson ihn fünf Meilen vor Australien zunächst für eine unbekannte Klippe. Dann schießen zwei Wasserstrahlen zischend hundertfünfzig Fuß hoch empor. Drei Tage später sichtet die Christobal Colon das Wesen im Stillen Ozean, über siebenhundert Seemeilen entfernt. Zwei Wochen danach melden Helvetia und Shannon es im Atlantik. Sie schätzen seine Länge auf rund 106 Meter, fast doppelt so viel wie beim größten bekannten Wal. Zeitungen spotten, Gelehrte streiten. Im Frühjahr 1867 wird daraus eine Gefahr: Der Moravian stößt nachts gegen einen Felsen, den keine Karte verzeichnet. Am 13. April reißt etwas ein zwei Meter großes Loch in den Rumpf der Scotia.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Lege die Logbuchseiten in zeitlicher Reihenfolge auf die Zeitleiste. Karte antippen, dann Platz antippen – oder ziehen.",
    "plaetze": [
     {
      "id": "p1",
      "label": "1. Meldung"
     },
     {
      "id": "p2",
      "label": "2. Meldung"
     },
     {
      "id": "p3",
      "label": "3. Meldung"
     },
     {
      "id": "p4",
      "label": "4. Meldung"
     },
     {
      "id": "p5",
      "label": "5. Meldung"
     }
    ],
    "karten": [
     {
      "id": "higginson",
      "platz": "p1",
      "text": "Governor Higginson, 20.07.1866, vor Australien – zwei Wasserstrahlen"
     },
     {
      "id": "colon",
      "platz": "p2",
      "text": "Christobal Colon, 23.07.1866, Stiller Ozean – über 700 Seemeilen entfernt"
     },
     {
      "id": "helvetia",
      "platz": "p3",
      "text": "Helvetia und Shannon, 14 Tage später, Atlantik – Länge ca. 106 m"
     },
     {
      "id": "moravian",
      "platz": "p4",
      "text": "Moravian, 05.03.1867 – Stoß gegen unbekannten Felsen, Kiel gebrochen"
     },
     {
      "id": "scotia",
      "platz": "p5",
      "text": "Scotia, 13.04.1867 – Loch von 2 m, gleichschenkliges Dreieck"
     }
    ],
    "zuglimitPuffer": 2,
    "zuglimitNurWiederholung": true,
    "tipps": [
     "† Achte auf die Daten: Was 1866 geschah, kommt vor 1867. „14 Tage später“ bezieht sich auf die Christobal Colon."
    ]
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Hefte jede Meldung an das Meer, das der Text nennt.",
    "hinweisPlatzhalter": "† Platzhalter bis zur Weltkarte. Nur Orte, die der Szenentext nennt (Moravian und Scotia nennt er ohne Ort, daher nicht dabei).",
    "plaetze": [
     {
      "id": "australien",
      "label": "vor Australien"
     },
     {
      "id": "stiller",
      "label": "Stiller Ozean"
     },
     {
      "id": "atlantik",
      "label": "Atlantik"
     }
    ],
    "karten": [
     {
      "id": "higginson",
      "platz": "australien",
      "text": "Governor Higginson"
     },
     {
      "id": "colon",
      "platz": "stiller",
      "text": "Christobal Colon"
     },
     {
      "id": "helvetia",
      "platz": "atlantik",
      "text": "Helvetia und Shannon"
     }
    ],
    "zuglimitPuffer": 2,
    "zuglimitNurWiederholung": true,
    "tipps": [
     "† Lies nach (📜): Jedes dieser drei Schiffe wird im Text zusammen mit einem Meer genannt."
    ]
   },
   {
    "mechanik": "zahlenrad",
    "bonus": true,
    "perlen": 1,
    "aufgabe": "Bonus†: Wie schnell muss das Wesen mindestens gewesen sein?",
    "frage": "Zwischen Higginson (20. Juli) und Colon (23. Juli) liegen drei Tage und über 700 Seemeilen. Wie viele Seemeilen sind das mindestens pro Tag (gerundet)?",
    "vorText": "700 : 3 ≈",
    "nachText": "sm/Tag",
    "loesung": 233,
    "stellen": 3
   }
  ],
  "aufloesung": "Das Loch in der Scotia hat die Form eines gleichschenkligen Dreiecks. Das Werkzeug muss außerordentlich hart gewesen sein und hat sich von selbst wieder herausgezogen. Von nun an werden alle ungeklärten Unglücke auf See dem Ungeheuer zugeschrieben. Die Öffentlichkeit verlangt, die Meere um jeden Preis von ihm zu befreien.",
  "belohnung": {
   "ep": 50,
   "perlen": 5,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Wasserdichte Abteilungen",
   "text": "Die Scotia war in sieben Abteilungen geteilt; das Wasser drang ins fünfte Fach, nicht in den Kesselraum. Sachinfo†: Diese Bauweise mit Schotten ist bis heute Standard."
  },
  "datei": "k01_l01.json"
 },
 {
  "id": "k01_l02",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 2,
  "titel": "Für und Wider",
  "buch": "Bd. 1, Kap. 2",
  "bild": "bilder/kap01/k01_02_fuer-und-wider.webp",
  "szene": "Zu dieser Zeit kehrt Pierre Arronax, Professor der Naturgeschichte am Museum zu Paris, von einer sechsmonatigen Forschungsreise durch Nebraska zurück. Ende März trifft er mit kostbaren Sammlungen in New York ein; Anfang Mai soll es nach Frankreich gehen. Er ordnet gerade seine Mineralien, Pflanzen und Tiere, als das Unglück der Scotia geschieht. Arronax hat alle Zeitungen gelesen und schwankt von einem Extrem zum anderen. In New York ist die Frage brennend. Man hält vier Erklärungen für möglich: eine schwimmende Insel oder Klippe, ein treibendes Wrack, ein unterseeisches Fahrzeug oder ein Ungeheuer von gewaltiger Kraft. Arronax hat ein zweibändiges Werk über „Die Geheimnisse der großen unterseeischen Tiefen“ geschrieben und gilt deshalb als Fachmann. Der New York Herald fordert ihn öffentlich auf, sich zu äußern. Arronax kann nicht länger schweigen und prüft eine Erklärung nach der anderen.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Prüfe die Erklärungen wie Arronax: Lege jeden Befund auf die Hypothese, die er widerlegt oder stützt.",
    "tafeln": [
     {
      "id": "insel",
      "name": "Insel/Klippe oder Wrack"
     },
     {
      "id": "privat",
      "name": "Fahrzeug eines Privatmanns"
     },
     {
      "id": "staat",
      "name": "Kriegsmaschine eines Staates"
     },
     {
      "id": "ungeheuer",
      "name": "Ungeheuer"
     }
    ],
    "karten": [
     {
      "text": "Es wechselt viel zu schnell die Stelle",
      "tafel": "insel",
      "art": "widerlegt"
     },
     {
      "text": "Der Bau eines solchen Fahrzeugs bliebe nicht geheim",
      "tafel": "privat",
      "art": "widerlegt"
     },
     {
      "text": "Die Regierungen dementieren, Rivalen überwachen sich gegenseitig",
      "tafel": "staat",
      "art": "widerlegt"
     },
     {
      "text": "Narwalzahn von 2,25 m im Pariser Museum",
      "tafel": "ungeheuer",
      "art": "stuetzt"
     },
     {
      "text": "Loch in der Scotia: hartes Werkzeug, das sich selbst herauszog",
      "tafel": "ungeheuer",
      "art": "stuetzt"
     }
    ],
    "zuglimitPuffer": 3,
    "tipps": [
     "† Eine Insel oder ein Wrack kann sich nicht schnell bewegen. Ein Privatmann kann so etwas nicht heimlich bauen."
    ]
   },
   {
    "mechanik": "wahl",
    "keinTipp": true,
    "aufgabe": "Arronax steht vor einem Dilemma.",
    "frage": "Kennen wir alle Arten von Geschöpfen, die unseren Planeten bevölkern?",
    "optionen": [
     {
      "text": "Nein – es ist eine unbekannte Art aus der Tiefe",
      "folge": "Wenn wir nicht alle kennen, dürfen wir neue Arten von Fischen oder Seesäugetieren annehmen. Sie bewohnen die Schichten, die keine Sonde erreicht, und kommen nur in langen Abständen durch irgendein Ereignis an die Oberfläche."
     },
     {
      "text": "Ja – es muss eine bekannte Art sein",
      "folge": "Kennen wir alle Arten, muss man das Tier unter den bekannten Seegeschöpfen suchen. Dann neigt Arronax zu einem Riesen-Narwal."
     }
    ]
   }
  ],
  "aufloesung": "Arronax folgert: Gehört das Wesen zu einer bekannten Art, dann ist es wohl ein Riesen-Narwal, ein See-Einhorn mit einem Zahn so hart wie Stahl. Das Pariser Museum besitzt einen solchen Zahn von 2,25 Meter Länge. Zehnmal stärker und sehr schnell könnte ein solches Tier die Scotia durchbohren. Eine Hintertür hält Arronax sich offen: Vielleicht ist an allem nichts dran. Die Vereinigten Staaten rüsten die Fregatte Abraham Lincoln unter Kommandant Farragut aus. Zwei Monate lang zeigt sich das Ungeheuer nicht. Dann meldet ein Dampfer es im nördlichen Stillen Ozean. Drei Stunden vor der Abfahrt erhält Arronax einen Brief von Marinesekretär J. B. Hobson: Eine Kabine an Bord steht für ihn bereit.",
  "belohnung": {
   "ep": 60,
   "perlen": 5,
   "gegenstand": "Brief von J. B. Hobson",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Narwal (See-Einhorn)",
   "text": "Nach dem Buch oft 60 Fuß lang, sein Zahn hart wie Stahl. Sachinfo†: Heute misst man einen Körper von ca. 4–5,5 m und einen Stoßzahn bis ca. 3 m; die Buchangabe ist zu hoch."
  },
  "datei": "k01_l02.json"
 },
 {
  "id": "k01_l03",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 3,
  "titel": "Wie es meinem Herrn beliebt",
  "buch": "Bd. 1, Kap. 3",
  "bild": "bilder/kap01/k01_03_abreise-brooklyn.webp",
  "szene": "Drei Sekunden nachdem er den Brief gelesen hat, steht für Arronax fest: Das Ungeheuer zu verfolgen ist sein wahrer Beruf. Dabei sehnt er sich nach Ruhe, nach seiner kleinen Wohnung im Jardin des Plantes und nach seinen Sammlungen. Doch nichts hält ihn zurück, denn jeder Weg führt schließlich nach Europa. „Conseil!“, ruft er. Conseil ist sein Diener, ein Flame von dreißig Jahren, der ihn seit zehn Jahren auf allen Reisen begleitet. Er ist ruhig von Natur, regelmäßig aus Grundsatz, kräftig und nie krank. Im Ordnen ist er ein Meister: Er kennt die ganze Stufenleiter von Klassen, Ordnungen, Familien und Arten. In der Praxis könnte er allerdings kaum einen Pottwal von einem Wal unterscheiden. Seinen Herrn spricht er nur in der dritten Person an. „In zwei Stunden reisen wir ab.“ – „Wie es dem Herrn beliebt.“ Auch die Warnung, dass von dieser Reise nicht jeder zurückkommt, ändert nichts: „Was mein Herr tut, das tue ich auch.“",
  "sternzeit": 60,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Hilf Conseil beim Packen: Wische jeden Gegenstand in sein Fach, bevor er unten ankommt – oder tippe das Fach an.",
    "tempo": 3,
    "faecher": [
     {
      "id": "koffer",
      "name": "In den Koffer",
      "symbol": "🧳",
      "richtung": "oben"
     },
     {
      "id": "hotel",
      "name": "Im Hotel aufbewahren",
      "symbol": "🏛",
      "richtung": "links"
     },
     {
      "id": "paris",
      "name": "Nach Paris schicken",
      "symbol": "📦",
      "richtung": "rechts"
     },
     {
      "id": "babirussa",
      "name": "Für den Babirussa",
      "symbol": "🐗",
      "richtung": "unten"
     }
    ],
    "karten": [
     {
      "text": "Reisegerät",
      "fach": "koffer"
     },
     {
      "text": "Kleider",
      "fach": "koffer"
     },
     {
      "text": "Hemden",
      "fach": "koffer"
     },
     {
      "text": "Strümpfe",
      "fach": "koffer"
     },
     {
      "text": "Gerippe des Archiotherium",
      "fach": "hotel"
     },
     {
      "text": "Gerippe des Hyracotherium",
      "fach": "hotel"
     },
     {
      "text": "Gerippe des Oreodon",
      "fach": "hotel"
     },
     {
      "text": "Gerippe des Cheropotamus",
      "fach": "hotel"
     },
     {
      "text": "Kisten mit ausgebalgten Tieren",
      "fach": "paris"
     },
     {
      "text": "Kisten mit getrockneten Pflanzen",
      "fach": "paris"
     },
     {
      "text": "Füttern lassen",
      "fach": "babirussa"
     },
     {
      "text": "Kredit eröffnen",
      "fach": "babirussa"
     }
    ],
    "tipps": [
     "† Was Arronax unterwegs braucht, kommt in den Koffer. Die Gerippe bleiben in New York, die Sammlungskisten gehen nach Paris."
    ],
    "notiz": "Arronax’ Anweisungen (Kap. 3): „Packe in meinen Koffer all mein Reisegerät, Kleider, Hemden, Strümpfe!“ – Die Gerippe von Archiotherium, Hyracotherium, Oreodon und Cheropotamus? „Man wird sie im Hotel aufheben.“ – Die Kisten mit ausgebalgten Tieren und getrockneten Pflanzen lässt er nach Paris schicken, und für den Babirussa sorgt er mit Futter und einem Kredit."
   }
  ],
  "aufloesung": "Nach einer Viertelstunde sind die Koffer fertig. Ein Wagen fährt die beiden über den Broadway zum Pier, eine Fähre bringt sie nach Brooklyn. Dort stößt die Abraham Lincoln schwarze Rauchsäulen aus ihren zwei Schornsteinen. Kommandant Farragut begrüßt den Professor: „Ihre Kabine wartet schon auf Sie.“ Conseil fühlt sich darin so wohl „wie der Einsiedlerkrebs in der Muschelschale“. Kaum ist Arronax an Deck, lässt Farragut die Leinen lösen. Eine Viertelstunde später, und die Fregatte wäre ohne ihn gefahren. Hundert Fähren und Tender geleiten sie, eine halbe Million Menschen jubelt, die Forts grüßen. Um acht Uhr abends läuft sie mit voller Dampfkraft in den dunklen Atlantik.",
  "belohnung": {
   "ep": 60,
   "perlen": 5,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Babirussa",
   "text": "Arronax' lebender Babirussa. Sachinfo†: Ein Hirscheber aus Sulawesi und Nachbarinseln; beim Eber wachsen die oberen Hauer durch die Schnauze."
  },
  "datei": "k01_l03.json"
 },
 {
  "id": "k01_l04",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 4,
  "titel": "Ned Land zweifelt",
  "buch": "Bd. 1, Kap. 4",
  "bild": "bilder/kap01/k01_04_ned-land-achterdeck.webp",
  "szene": "Kommandant Farragut zweifelt keinen Augenblick an dem Ungeheuer; an Bord darf darüber nicht einmal gestritten werden. Wer das Tier als Erster meldet, ob Schiffsjunge oder Offizier, erhält zweitausend Dollar. Seitdem sind die Masten voller Matrosen. Die Fregatte führt alles mit, womit man ein solches Tier jagen kann, von der Handharpune bis zum Geschütz. Außerdem hat sie Ned Land an Bord, den König der Harpuniere: ein Kanadier aus Quebec, etwa vierzig, über sechs Fuß groß, ernst und wortkarg, aufbrausend, wenn man ihn reizt. Ned schließt sich Arronax an, der seine alte Sprache spricht. Doch ausgerechnet er glaubt als Einziger an Bord nicht an das Einhorn. An einem prachtvollen Abend vor der patagonischen Küste sitzen die beiden auf dem Achterdeck, und Arronax fragt ihn geradeheraus nach dem Grund. Ned schlägt sich an die Stirn, schließt die Augen und antwortet: Kein Wal, den er je gejagt hat, hätte den Eisenplatten eines Dampfers etwas anhaben können.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "ueberzeugen",
    "aufgabe": "Überzeuge Ned Land – so weit, wie es das Buch erlaubt. Antwortkarte antippen oder nach oben wischen.",
    "gegenueber": "Ned Land",
    "anzeige": "Neds Haltung",
    "stufen": [
     "ungläubig†",
     "nachdenklich†",
     "wankend"
    ],
    "reaktion": "Ned schüttelt den Kopf.†",
    "runden": [
     {
      "einwand": "Kein Wal, den ich gejagt habe, hätte den Eisenplatten eines Dampfers etwas anhaben können.",
      "karten": [
       {
        "text": "Man kennt doch Schiffe, die der Narwal mit seinem Zahn durch und durch gebohrt hat.",
        "richtig": true
       },
       {
        "text": "† Sie haben eben noch nie einen großen genug gesehen."
       },
       {
        "text": "† Eisenplatten rosten im Meerwasser schnell durch."
       }
      ],
      "antwort": "Hölzerne, wohl möglich. Und dazu hab’ ich solche nie gesehen."
     },
     {
      "einwand": "Ein Riesenpolyp vielleicht …?",
      "karten": [
       {
        "text": "Noch weniger. Der Polyp ist ein Weichtier mit wenig festem Fleisch. Selbst fünfhundert Fuß lang wäre er für Schiffe wie die Scotia ungefährlich.",
        "richtig": true
       },
       {
        "text": "† Ja, ein Polyp könnte das Schiff mit seinen Armen zerdrücken."
       },
       {
        "text": "† Ein Polyp wäre zu langsam für so weite Reisen."
       }
      ],
      "antwort": "Sie beharren also bei einem enormen Seesäugetier …?"
     },
     {
      "einwand": "Und weshalb dieser starke Organismus?",
      "karten": [
       {
        "text": "Weil das Tier in der Tiefe einem ungeheuren Druck widerstehen muss. Einige Zahlen beweisen es.",
        "richtig": true
       },
       {
        "text": "† Weil es im Kampf gegen andere Wale bestehen muss."
       },
       {
        "text": "† Weil es so schnell schwimmt, dass es sonst zerfiele."
       }
      ],
      "rechnung": [
       {
        "vorText": "320 Fuß : 32 Fuß =",
        "nachText": "Atmosphären",
        "loesung": 10,
        "stellen": 2,
        "frage": "Eine Atmosphäre entspricht einer Wassersäule von 32 Fuß. Wie viele Atmosphären lasten in 320 Fuß Tiefe auf Ned?"
       },
       {
        "vorText": "17.568 kg × 10 =",
        "nachText": "kg",
        "loesung": 175680,
        "stellen": 6,
        "frage": "Neds Körper (ca. 17.000 cm²) trägt an der Oberfläche 17.568 kg. In 320 Fuß Tiefe ist der Druck zehnfach."
       },
       {
        "vorText": "17.568 kg × 1.000 =",
        "nachText": "kg",
        "loesung": 17568000,
        "stellen": 8,
        "frage": "In 32.000 Fuß Tiefe ist der Druck tausendfach."
       }
      ],
      "antwort": "Teufel!"
     },
     {
      "einwand": "Sie müssten wohl mit acht Zoll dickem Eisenblech beschlagen sein, wie die Panzerfregatten.",
      "karten": [
       {
        "text": "So ist’s. Und nun denken Sie, was eine solche Masse mit der Schnelligkeit eines Eilzugs an einem Schiffsrumpf anrichten kann.",
        "richtig": true
       },
       {
        "text": "† Nein, einen Panzer bräuchte ein solches Tier nicht."
       },
       {
        "text": "† Eisenblech würde es auf den Grund ziehen."
       }
      ],
      "antwort": "Ja … wirklich … vielleicht."
     }
    ],
    "tipps": [
     "† Arronax argumentiert wie ein Naturforscher: mit Belegen über Narwale, über Weichtiere und mit dem Wasserdruck. 1 Atmosphäre = 32 Fuß Wasser."
    ]
   }
  ],
  "aufloesung": "„Sie haben mich überzeugt“, sagt Ned, „dass solche Tiere, wenn es sie gibt, so stark sein müssen, wie Sie sagen.“ Und das Loch in der Scotia? „Weil … es nicht wahr ist!“ Arronax drängt ihn nicht weiter. Für ihn gehört das Tier zu den Wirbeltieren, zu den Säugetieren, zu den fischförmigen, zu den Walartigen. Welche Familie es ist, kann man erst klären, wenn man es fängt. Und dazu muss man ihm erst einmal begegnen, was Sache des Zufalls ist.",
  "belohnung": {
   "ep": 80,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Wasserdruck",
   "text": "Nach dem Buch entspricht 1 Atmosphäre etwa 32 Fuß Wassersäule. Sachinfo†: Das sind rund 9,75 m; heute rechnet man mit ca. 10 m Meerwasser je bar. 1,7 m² Körperoberfläche sind für Erwachsene realistisch."
  },
  "datei": "k01_l04.json"
 },
 {
  "id": "k01_l05",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 5,
  "titel": "Um Kap Hoorn",
  "buch": "Bd. 1, Kap. 5 (erster Teil)",
  "bild": "bilder/kap01/k01_05_kap-hoorn.webp",
  "szene": "Lange verläuft die Fahrt ohne Zwischenfall. Bei den Falklandinseln bittet der amerikanische Walfänger Kapitän Monroe um Ned Lands Hilfe; mit einem Doppelwurf trifft Ned zwei Wale. Seitdem zweifelt niemand mehr an seinem Geschick. Am 3. Juli erreicht die Fregatte die Einfahrt der Magellanstraße. Farragut will die gewundene Meerenge jedoch nicht nehmen, weil dort der Narwal kaum zu erwarten ist. Er umfährt stattdessen Kap Hoorn, den verlorenen Felsen am Ende des amerikanischen Kontinents. Am 6. Juli läuft die Abraham Lincoln in den Stillen Ozean ein. „Jetzt Achtung! Augen auf!“, rufen die Matrosen, und Tag und Nacht wird das Meer beobachtet. Conseil bemerkt trocken, sein Herr würde mehr sehen, wenn er die Augen weniger aufrisse. Nur Ned verbringt die meiste Zeit lesend oder schlafend in seiner Kabine: Das Tier sei längst weitergezogen. Farragut hält sich von Inseln fern und sucht das tiefe Wasser.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Zeichne Farraguts Kurs mit dem Finger von Wegpunkt zu Wegpunkt. Meide die Sperrzonen. Zurückziehen nimmt Felder zurück.",
    "breite": 7,
    "hoehe": 11,
    "wegpunkte": [
     {
      "x": 6,
      "y": 8,
      "name": "Falklands"
     },
     {
      "x": 5,
      "y": 10,
      "name": "Kap Hoorn"
     },
     {
      "x": 4,
      "y": 6,
      "name": "Wendekreis des Steinbocks, 105°"
     },
     {
      "x": 4,
      "y": 3,
      "name": "Äquator, 110°"
     },
     {
      "x": 4,
      "y": 1,
      "name": "Wendekreis des Krebses, 132°"
     },
     {
      "x": 0,
      "y": 1,
      "name": "Chinesische Meere"
     }
    ],
    "sperren": [
     {
      "x": 5,
      "y": 9,
      "kurz": "Mg",
      "name": "Magellanstraße"
     },
     {
      "x": 3,
      "y": 5,
      "kurz": "Po",
      "name": "Pomotu-Inseln"
     },
     {
      "x": 3,
      "y": 4,
      "kurz": "Mq",
      "name": "Marquesas-Inseln"
     },
     {
      "x": 3,
      "y": 1,
      "kurz": "Sw",
      "name": "Sandwich-Inseln"
     }
    ],
    "minZuege": 19,
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Lage der Felder vereinfacht (Raster ca. 30° × 9°)",
    "tipps": [
     "† Farragut meidet die Magellanstraße und fährt außen um Kap Hoorn. Inseln umfährt er weiträumig."
    ]
   }
  ],
  "aufloesung": "Endlich ist die Fregatte dort, wo das Ungeheuer zuletzt gesehen wurde. Die Mannschaft vergisst Essen und Schlaf; zwanzigmal am Tag löst eine Täuschung Schrecken aus. Drei Monate lang kreuzt die Abraham Lincoln von Japan bis zur amerikanischen Küste. Sie findet nichts als das öde Meer. Die Stimmung an Bord besteht aus drei Zehnteln Scham und sieben Zehnteln Zorn. Am 2. November bittet Farragut, wie einst Kolumbus, um drei Tage Geduld. Danach will er umkehren.",
  "belohnung": {
   "ep": 80,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Kap Hoorn",
   "text": "Im Buch tragen holländische Matrosen den Namen ihrer Heimatstadt Horn dorthin. Sachinfo†: Schouten und Le Maire benannten es 1616 nach der Stadt Hoorn."
  },
  "datei": "k01_l05.json"
 },
 {
  "id": "k01_l06",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 6,
  "titel": "Der fragliche Gegenstand",
  "buch": "Bd. 1, Kap. 5 Ende, Kap. 6 Nacht",
  "bild": "bilder/kap01/k01_06_licht-auf-dem-meer.webp",
  "szene": "Zwei Tage lang lockt man das Tier mit Speck, und Boote suchen in alle Richtungen, vergeblich. Am 5. November läuft die Frist ab. Es ist acht Uhr abends, Japan liegt kaum zweihundert Meilen entfernt, der Mond ist von Wolken verschleiert. Arronax lehnt vorn an der Steuerbordreling, Conseil steht neben ihm. „Zum letzten Mal Gelegenheit, zweitausend Dollar einzustreichen“, sagt Arronax. Conseil hat nie mit dem Preis gerechnet. Man werde sich über den Herrn lustig machen, meint er ruhig, „es widerfährt meinem Herrn nur, was er verdient!“ Da ruft Ned Land: „Oho! Der fragliche Gegenstand unter dem Wind, quer vor uns!“ Zwei Kabellängen entfernt leuchtet das Meer: ein riesiges, langes Oval mit einem Brennpunkt von unerträglichem Glanz in der Mitte. „Nur phosphoreszierende Teilchen“, ruft ein Offizier. „Nein“, widerspricht Arronax, „dieser Glanz ist elektrisch!“ Dann bewegt sich das Licht.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "abfolge",
    "aufgabe": "Wie bewegt sich das Licht? Merke dir die Abfolge.",
    "bewegungen": [
     "Nähert sich doppelt so schnell wie die Fregatte",
     "Umkreist die Fregatte",
     "Entfernt sich 2–3 Meilen, leuchtender Streifen",
     "Schießt auf die Fregatte zu",
     "Stoppt 20 Fuß vor dem Schiff",
     "Erlischt",
     "Erscheint auf der anderen Seite"
    ],
    "runden": [
     3,
     5,
     7
    ],
    "anzeigeMs": 1400,
    "tipps": [
     "† Erst kommt das Licht näher und kreist, dann entfernt es sich und greift an."
    ]
   }
  ],
  "aufloesung": "Farragut will sein Schiff nicht in der Dunkelheit aufs Spiel setzen: „Warten wir den Tag ab, dann sollen die Rollen wechseln.“ Für ihn ist es ein Riesen-Narwal, „und dazu ein elektrischer“. Niemand schläft. Um Mitternacht erlischt das Licht. Sieben Minuten vor eins ertönt ein betäubendes Zischen wie von einem Wasserstrahl. „Ganz dasselbe wie bei den Walen“, sagt Ned, „nur ohne Vergleich stärker.“ Gegen zwei Uhr leuchtet es wieder, fünf Meilen entfernt, und man hört sogar sein keuchendes Atmen. Die Mannschaft macht Harpunen und Geschütze bereit. Mit dem ersten Morgenlicht verschwindet der Glanz.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "gegenstand": "Nacht-Lorgnette",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Meeresleuchten",
   "text": "Arronax hält das Licht nicht für das Leuchten von Pholaden oder Salpen. Sachinfo†: Pholaden sind Bohrmuscheln, die Art Pholas dactylus leuchtet nachweislich; Salpen sind frei schwimmende Manteltiere."
  },
  "datei": "k01_l06.json"
 },
 {
  "id": "k01_l07",
  "kapitel": 1,
  "kapitelTitel": "Das Seeungeheuer",
  "level": 7,
  "titel": "Mit vollem Dampf",
  "buch": "Bd. 1, Kap. 6",
  "bild": "bilder/kap01/k01_07_mit-vollem-dampf.webp",
  "szene": "Am Morgen hält dichter Nebel den Horizont verschlossen. Arronax klettert auf den hinteren Mast, wo schon Offiziere sitzen. Um acht Uhr hebt sich der Nebel, und wieder ruft Ned Land: „Der fragliche Gegenstand hinten links!“ Anderthalb Meilen entfernt ragt ein langer, schwärzlicher Körper einen Meter aus den Wellen. Sein Schwanz wirbelt das Wasser auf, ein blendend weißes Kielwasser zieht eine lange Kurve. Die Fregatte kommt näher, und Arronax kann das Wesen genau beobachten. Die früheren Berichte waren übertrieben: Er schätzt die Länge auf zweihundertfünfzig Fuß, gut proportioniert in allen drei Maßen. Da stößt es aus zwei Luftlöchern zwei Strahlen aus Dampf und Wasser, vierzig Meter hoch. Damit weiß Arronax, wie es atmet. Nun kann er es einordnen, Stufe für Stufe.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "weichen",
    "aufgabe": "Ordne das Wesen ein wie Arronax: Stelle jede Weiche, bevor die Karte sie erreicht.",
    "karte": "Das Ungeheuer",
    "tempo": 4,
    "weichen": [
     {
      "name": "Abteilung",
      "beleg": "Ein fester Körper, um dem Druck der Tiefe zu widerstehen. Der Polyp „gehört nicht zu den Wirbeltieren“ und hat weiches Fleisch. (Kap. 4)",
      "ausgaenge": [
       {
        "text": "Wirbeltiere",
        "richtig": true
       },
       {
        "text": "Weichtiere"
       }
      ]
     },
     {
      "name": "Klasse",
      "beleg": "Zwei Luftlöcher stoßen Strahlen von Dampf und Wasser aus, vierzig Meter hoch: „die Art seines Atmens“. (Kap. 6)",
      "ausgaenge": [
       {
        "text": "Säugetiere",
        "richtig": true
       },
       {
        "text": "Fische†"
       },
       {
        "text": "Reptilien†"
       }
      ]
     },
     {
      "name": "Gruppe",
      "beleg": "Arronax zu Ned (Kap. 4): ein Seesäugetier „wie der Wallfisch, Pottfisch und Delphin“ – „aus allen vorhin angeführten Gründen“.",
      "ausgaenge": [
       {
        "text": "fischförmige",
        "richtig": true
       },
       {
        "text": "andere†"
       }
      ]
     },
     {
      "name": "Ordnung",
      "beleg": "Wie Wallfisch, Pottfisch und Delphin (Kap. 4) – „aus allen vorhin angeführten Gründen“.",
      "ausgaenge": [
       {
        "text": "walartige",
        "richtig": true
       },
       {
        "text": "andere†"
       }
      ]
     },
     {
      "name": "Familie",
      "beleg": "„Über die Familie konnte ich mich noch nicht aussprechen.“",
      "ausgaenge": [
       {
        "text": "Wal"
       },
       {
        "text": "Pottwal"
       },
       {
        "text": "Delphin"
       },
       {
        "text": "? – noch offen",
        "richtig": true
       }
      ]
     }
    ],
    "tipps": [
     "† Atmen durch Luftlöcher verrät ein Säugetier. Bei der Familie legt sich Arronax im Buch nicht fest."
    ]
   }
  ],
  "aufloesung": "Volle Dampfkraft! Die Fregatte jagt dem Tier nach, doch es hält spielend Abstand. Achtzehn, dann neunzehn Meilen in der Stunde; die Ventile stehen auf zehn Atmosphären, die Masten zittern. Das Tier entwischt mit dreißig Meilen. Selbst eine Kanonenkugel gleitet an seiner gewölbten Oberfläche ab. „Der ist sechs Zoll dick gepanzert!“, ruft der Kanonier. Die Jagd dauert den ganzen 6. November, mindestens fünfhundert Kilometer. In der Nacht leuchtet das Tier wieder und liegt still auf den Wellen. Schläft es? Lautlos nähert sich die Fregatte. Ned Land schleudert vom Bugspriet aus zwanzig Fuß Entfernung seine Harpune. Arronax hört sie aufprallen, als träfe sie einen harten Körper. Das Licht erlischt, zwei gewaltige Wassermassen stürzen aufs Deck und werfen die Mannschaft zu Boden. Ein furchtbarer Stoß schleudert Arronax über Bord ins Meer.",
  "belohnung": {
   "ep": 150,
   "perlen": 20,
   "gegenstand": "Log (Fahrtmesser)",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Walartige",
   "text": "Die Einordnung folgt dem Buch. Sachinfo†: Den Narwal ordnet man heute nicht den Delphinen zu, sondern den Gründelwalen (Monodontidae)."
  },
  "datei": "k01_l07.json"
 }
];
