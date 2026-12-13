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
  "bildLoesung": "bilder/kap01/k01_01b_loch-der-scotia.webp",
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
    "aufgabe": "Prüfe die Erklärungen wie Arronax: Lege jeden Befund auf eine Erklärung, gegen die (✗) oder für die (✓) er spricht. Oft passen mehrere.",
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
      "passt": [
       {
        "tafel": "insel",
        "art": "widerlegt"
       },
       {
        "tafel": "privat",
        "art": "stuetzt"
       },
       {
        "tafel": "staat",
        "art": "stuetzt"
       },
       {
        "tafel": "ungeheuer",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Der Bau eines solchen Fahrzeugs bliebe nicht geheim",
      "passt": [
       {
        "tafel": "privat",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Die Regierungen bestreiten es, und die Staaten überwachen sich gegenseitig",
      "passt": [
       {
        "tafel": "staat",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Ein Narwalzahn von 2,25 m im Pariser Museum",
      "passt": [
       {
        "tafel": "ungeheuer",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Loch im Dampfschiff Scotia: ein hartes Werkzeug, das sich selbst wieder herauszog",
      "passt": [
       {
        "tafel": "ungeheuer",
        "art": "stuetzt"
       },
       {
        "tafel": "privat",
        "art": "stuetzt"
       },
       {
        "tafel": "staat",
        "art": "stuetzt"
       }
      ]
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
  "bildLoesung": "bilder/kap01/k01_02b_riesen-narwal.webp",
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
      "name": "Für den Babirussa (Hirscheber†)",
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
      "text": "Gerippe des Urzeittiers† Archiotherium",
      "fach": "hotel"
     },
     {
      "text": "Gerippe des Urzeittiers† Hyracotherium",
      "fach": "hotel"
     },
     {
      "text": "Gerippe des Urzeittiers† Oreodon",
      "fach": "hotel"
     },
     {
      "text": "Gerippe des Urzeittiers† Cheropotamus",
      "fach": "hotel"
     },
     {
      "text": "Kisten mit ausgebalgten (ausgestopften†) Tieren",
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
  "bildLoesung": "bilder/kap01/k01_03b_hundert-faehren.webp",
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
        "text": "Noch weniger. Der Polyp (ein Krake†) ist ein Weichtier mit wenig festem Fleisch. Selbst fünfhundert Fuß lang wäre er für Schiffe wie die Scotia ungefährlich.",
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
      "einwand": "Sie müssten wohl mit acht Zoll dickem Eisenblech beschlagen sein, wie die Panzerfregatten (gepanzerte Kriegsschiffe†).",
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
  "bildLoesung": "bilder/kap01/k01_04b_welche-familie.webp",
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
    "mechanik": "weichenkurs",
    "aufgabe": "Stelle die Weichen für Farraguts Kurs: Tippe ein Feld an, um es zu drehen. Der Kurs muss von 1 bis 6 durch alle Wegpunkte führen und die Sperrzonen meiden. Dann „Volle Fahrt!“.",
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
    "zuglimitPuffer": 6,
    "samen": 11,
    "rasterHinweis": "† Lage der Felder vereinfacht (Raster ca. 30° × 9°)",
    "tipps": [
     "† Folge dem blauen Kurs vom Start: Wo er abbricht, muss das nächste Feld gedreht werden. Farragut fährt außen um Kap Hoorn, nicht durch die Magellanstraße."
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
  "bildLoesung": "bilder/kap01/k01_05b_drei-tage-geduld.webp",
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
  "bildLoesung": "bilder/kap01/k01_06b_bis-zum-morgen.webp",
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
      "beleg": "Ein fester Körper, um dem Druck der Tiefe zu widerstehen. Der Polyp (Krake†) „gehört nicht zu den Wirbeltieren“ und hat weiches Fleisch. (Kap. 4)",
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
  "bildLoesung": "bilder/kap01/k01_07b_zwei-wassermassen.webp",
  "datei": "k01_l07.json"
 },
 {
  "id": "k02_l01",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 1,
  "titel": "„Wenn mein Herr die große Güte haben will“",
  "buch": "Bd. 1, Kap. 7 (erster Teil)",
  "bild": "bilder/kap02/k02_01_conseil-im-meer.webp",
  "szene": "Der Stoß zieht Arronax etwa zwanzig Fuß tief hinab. Er ist ein guter Schwimmer, zwei kräftige Stöße mit den Fersen bringen ihn wieder nach oben. Ringsum herrscht tiefe Dunkelheit. Im Osten verschwindet eine schwarze Masse, ihre Lichter erlöschen in der Ferne: die Fregatte. „Hilfe!“, ruft er und schwimmt ihr nach. Doch die nassen Kleider kleben wie Blei an ihm, er sinkt. Da packt ihn eine kräftige Hand und zieht ihn empor. „Wenn mein Herr die große Güte haben will, sich auf meine Schultern zu stützen, wird er viel bequemer schwimmen.“ Es ist Conseil. Er wurde nicht ins Meer geschleudert, er ist seinem Herrn nachgesprungen. Von der Fregatte erwartet er wenig: Am Steuer hat er rufen hören, Schraube und Steuer seien zerbrochen. Mit seinem Messer schneidet Conseil die Kleider seines Herrn auf, Arronax erweist ihm denselben Dienst. Der Zusammenstoß war gegen elf Uhr abends, bis Sonnenaufgang bleiben acht Stunden. Arronax fasst einen Plan.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "zahlenrad",
    "aufgabe": "Arronax’ Plan: Einer liegt mit gekreuzten Händen und gestreckten Beinen auf dem Rücken, der andere schwimmt und schleppt ihn. In dieser Rolle bleibt jeder nur zehn Minuten.",
    "frage": "Der Zusammenstoß war gegen 23 Uhr, bis Sonnenaufgang bleiben acht Stunden. Wie viele Minuten sind das?",
    "vorText": "8 h × 60 =",
    "nachText": "min",
    "loesung": 480,
    "stellen": 3,
    "tipps": [
     "Eine Stunde hat 60 Minuten."
    ],
    "notiz": "Arronax’ Plan (Kap. 7): Während der eine mit gekreuzten Händen und gestreckten Beinen unbeweglich auf dem Rücken liegt, schwimmt der andere und schleppt ihn. In dieser Rolle darf jeder nur zehn Minuten bleiben. So wollen sie es bis zum Tagesanbruch aushalten."
   },
   {
    "mechanik": "zahlenrad",
    "aufgabe": "Arronax’ Plan: Einer liegt mit gekreuzten Händen und gestreckten Beinen auf dem Rücken, der andere schwimmt und schleppt ihn. In dieser Rolle bleibt jeder nur zehn Minuten.",
    "frage": "Jeder bleibt nur zehn Minuten in einer Rolle. In wie viele Abschnitte zerfällt die Nacht?",
    "vorText": "480 min : 10 min =",
    "nachText": "Abschnitte",
    "loesung": 48,
    "stellen": 2,
    "tipps": [
     "Teile die Minuten durch 10."
    ]
   },
   {
    "mechanik": "zahlenrad",
    "aufgabe": "Arronax’ Plan: Einer liegt mit gekreuzten Händen und gestreckten Beinen auf dem Rücken, der andere schwimmt und schleppt ihn. In dieser Rolle bleibt jeder nur zehn Minuten.",
    "frage": "Die beiden wechseln sich ab. Wie viele Abschnitte muss jeder schwimmen? (Das sind vier Stunden.)",
    "vorText": "48 : 2 =",
    "nachText": "Abschnitte je Person",
    "loesung": 24,
    "stellen": 2,
    "tipps": [
     "Zwei Personen teilen sich die Abschnitte."
    ]
   },
   {
    "mechanik": "bahnenplan",
    "aufgabe": "Plane die erste Stunde: Wähle eine Rolle und tippe die Felder an (oder ziehe die Karte). In jedem Block schwimmt genau einer, keiner bleibt länger als zehn Minuten in einer Rolle.",
    "bahnen": [
     {
      "id": "arronax",
      "name": "Arronax"
     },
     {
      "id": "conseil",
      "name": "Conseil"
     }
    ],
    "bloecke": [
     "23:00",
     "23:10",
     "23:20",
     "23:30",
     "23:40",
     "23:50"
    ],
    "rollen": [
     {
      "id": "schwimmt",
      "kurz": "🏊 schwimmt",
      "text": "schwimmt und schleppt"
     },
     {
      "id": "liegt",
      "kurz": "〰 liegt",
      "text": "liegt auf dem Rücken, Hände gekreuzt, Beine gestreckt"
     }
    ],
    "minZuege": 12,
    "zuglimitPuffer": 4,
    "abschluss": "Richtig! Nach diesem Muster geht es weiter bis Sonnenaufgang: 48 Abschnitte, 24 für jeden.",
    "tipps": [
     "† Wer in einem Block schwimmt, liegt im nächsten auf dem Rücken – und umgekehrt."
    ]
   }
  ],
  "aufloesung": "Das Meer ist ruhig. Doch gegen ein Uhr morgens erfassen Arronax heftige Krämpfe, und Conseil muss ihn allein tragen. Bald keucht auch er. „Lass mich!“ – „Meinen Herrn im Stich lassen! Niemals!“ Da tritt der Mond zwischen den Wolken hervor. Arronax sieht die Fregatte, etwa fünf Meilen entfernt, aber kein Boot. Conseil ruft um Hilfe, und eine Menschenstimme antwortet. Conseil richtet sich halb auf, blickt umher und sinkt erschöpft zurück. Was er gesehen hat, sagt er nicht. Mit letzter Kraft schleppt er seinen Herrn der Stimme entgegen. Arronax versinkt, stößt gegen einen Körper, klammert sich daran – und wird ohnmächtig.",
  "belohnung": {
   "ep": 60,
   "perlen": 5,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Rückenlage",
   "text": "Im Buch ruht der eine mit gekreuzten Händen und gestreckten Beinen auf dem Rücken, während der andere ihn schleppt. Sachinfo†: Die Rückenlage spart Kraft, weil der Auftrieb den Körper trägt."
  },
  "bildLoesung": "bilder/kap02/k02_01b_der-koerper.webp",
  "datei": "k02_l01.json"
 },
 {
  "id": "k02_l02",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 2,
  "titel": "„Von Eisenblech gemacht!“",
  "buch": "Bd. 1, Kap. 7 (zweiter Teil)",
  "bild": "bilder/kap02/k02_02_von-eisenblech.webp",
  "szene": "Kräftiges Reiben weckt Arronax. „Conseil!“ – „Mein Herr hat mir gerufen?“ Im letzten Mondlicht erkennt er eine zweite Gestalt: Ned Land. Auch ihn hat der Stoß ins Meer geschleudert, doch er fand sofort festen Fuß auf einem schwimmenden Inselchen, „oder vielmehr auf unserm Riesen-Narwal“. Seine Harpune konnte nicht eindringen und wurde stumpf. „Weil dies Tier, Herr Professor, von Eisenblech gemacht ist!“ Arronax klettert auf den halb untergetauchten Körper, der ihnen als Zuflucht dient. Er prüft ihn mit dem Fuß, klopft darauf und betrachtet ihn genau. Seit drei Stunden, berichtet Ned, liegt der Körper still und gibt kein Lebenszeichen; er lässt sich nur von den Wellen schaukeln. Arronax muss seine Gedanken sammeln, seine Erinnerungen wiederbeleben und jede Aussage selbst prüfen. Ist es ein Wal mit weichem Leib? Eine knochenartige Schilddecke wie bei urweltlichen Tieren? Oder etwas, das niemand für möglich gehalten hat? Die Einordnung, die er auf der Fregatte Stufe für Stufe begründet hat, muss sich jetzt bewähren.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "suchbild",
    "aufgabe": "Prüfe den Rumpf wie Arronax: Tippe die drei Stellen an, an denen er ihn prüft. Ein Tipp ins Meer oder auf eine Person kostet Fassung.",
    "ziele": [
     {
      "id": "fuss",
      "name": "Mit dem Fuß probieren",
      "x": 31.1,
      "y": 62.1,
      "r": 6.5,
      "befund": "hart, undurchdringlich – nicht der weiche Stoff der großen Seesäugetiere"
     },
     {
      "id": "glanz",
      "name": "Genau ansehen",
      "x": 52.9,
      "y": 71.4,
      "r": 10,
      "befund": "glatt, poliert, nicht schuppig"
     },
     {
      "id": "bolzen",
      "name": "Anklopfen",
      "x": 58.2,
      "y": 65.1,
      "r": 6.5,
      "befund": "ein Metallton – der Rücken scheint aus eingebolzten Platten"
     }
    ],
    "stoerer": [
     {
      "name": "Ned Land",
      "x": 31.7,
      "y": 33.5,
      "r": 13
     },
     {
      "name": "Ned Land",
      "x": 23,
      "y": 59.5,
      "r": 5
     },
     {
      "name": "Ned Land",
      "x": 30,
      "y": 48,
      "r": 7
     },
     {
      "name": "Conseil",
      "x": 76,
      "y": 44.6,
      "r": 10
     },
     {
      "name": "Conseil",
      "x": 82,
      "y": 58,
      "r": 5
     },
     {
      "name": "Arronax",
      "x": 51.6,
      "y": 47.6,
      "r": 7
     }
    ],
    "freiflaechen": [
     {
      "x": 0,
      "y": 63,
      "w": 100,
      "h": 27
     }
    ],
    "freiText": "Hier verrät der Rumpf nichts Neues.",
    "fehlText": "Das ist das Meer.",
    "ausschnitt": {
     "x": 0,
     "y": 25,
     "w": 100,
     "h": 70
    },
    "tipps": [
     "† Gesucht sind: Arronax’ Schuh auf dem Rumpf, seine anklopfende Hand und die glatte, glänzende Fläche vor ihm."
    ],
    "notiz": "Arronax prüft den Rumpf (Kap. 7): Mit dem Fuß spürt er einen harten, undurchdringlichen Körper, nicht den weichen Stoff der großen Seesäugetiere. Hart könnte auch eine knochenartige Schilddecke sein wie bei den Reptilamphibien (Schildkröten, Alligatoren). Doch der Rücken ist glatt, poliert, nicht schuppig. Klopft man an, hört man einen Metallton; er scheint aus eingebolzten Platten gemacht.\n\nArronax’ Schluss: Das Fahrzeug hat eine große Geschwindigkeit. Dazu braucht es eine Maschine und einen Maschinisten, der sie leitet – also sind sie gerettet. Ned dagegen meint, es lasse sich nur von den Wellen schaukeln."
   },
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Was ist der Körper? Lege jeden Befund auf eine Erklärung, gegen die (✗) oder für die (✓) er spricht. Oft passen mehrere.",
    "tafeln": [
     {
      "id": "wal",
      "name": "Walartige (Riesen-Narwal)"
     },
     {
      "id": "reptil",
      "name": "Reptilamphibien (Schildkröte, Alligator)"
     },
     {
      "id": "fahrzeug",
      "name": "Fahrzeug von Menschenhand"
     }
    ],
    "karten": [
     {
      "text": "Hart, undurchdringlich – nicht der weiche Stoff der großen Seesäugetiere",
      "passt": [
       {
        "tafel": "wal",
        "art": "widerlegt"
       },
       {
        "tafel": "reptil",
        "art": "stuetzt"
       },
       {
        "tafel": "fahrzeug",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Neds Harpune „nicht eindringen konnte, und stumpf ward“",
      "passt": [
       {
        "tafel": "wal",
        "art": "widerlegt"
       },
       {
        "tafel": "reptil",
        "art": "stuetzt"
       },
       {
        "tafel": "fahrzeug",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Glatt, poliert, nicht schuppig – keine knochenartige Schilddecke",
      "passt": [
       {
        "tafel": "reptil",
        "art": "widerlegt"
       },
       {
        "tafel": "fahrzeug",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Metallton beim Anklopfen, eingebolzte Platten",
      "passt": [
       {
        "tafel": "fahrzeug",
        "art": "stuetzt"
       },
       {
        "tafel": "wal",
        "art": "widerlegt"
       },
       {
        "tafel": "reptil",
        "art": "widerlegt"
       }
      ]
     }
    ],
    "zuglimitPuffer": 3,
    "tipps": [
     "† Ein Wal ist weich, eine Schildkröte hat einen schuppigen oder knochigen Panzer."
    ]
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Ordne Arronax’ Schlusskette. Eine Karte gehört nicht hinein und bleibt liegen.",
    "plaetze": [
     {
      "id": "g1",
      "label": "1."
     },
     {
      "id": "g2",
      "label": "2."
     },
     {
      "id": "g3",
      "label": "3."
     },
     {
      "id": "g4",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "tempo",
      "platz": "g1",
      "text": "Das Fahrzeug hat eine große Geschwindigkeit."
     },
     {
      "id": "maschine",
      "platz": "g2",
      "text": "Also muss es eine Maschine haben …"
     },
     {
      "id": "maschinist",
      "platz": "g3",
      "text": "… und einen Maschinisten, der sie leitet."
     },
     {
      "id": "gerettet",
      "platz": "g4",
      "text": "Daraus schließe ich: Wir sind gerettet."
     },
     {
      "id": "stoer",
      "platz": null,
      "text": "„Es läßt sich von den Wellen schaukeln, ohne selbst sich zu bewegen.“"
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Neds Beobachtung, dass es still liegt, beweist nichts über seine Maschine."
    ]
   }
  ],
  "aufloesung": "Kein Zweifel ist mehr möglich: Sie stehen auf dem Rücken eines unterseeischen Fahrzeugs in Gestalt eines ungeheuren Fisches aus Stahl. „Hm!“, sagt Ned nur. Da braust am hinteren Teil eine Schraube auf, und das Fahrzeug setzt sich in Bewegung. Die drei klammern sich an den oberen Teil, der etwa achtzig Zentimeter aus dem Wasser ragt. „Wenn es ihm einfällt unterzutauchen“, brummt Ned, „gäb' ich keine zwei Dollars für mein Leben!“ Eine Luke finden sie nicht, die Platten sind wie aus einem Stück. Gegen vier Uhr wird die Fahrt schneller; Ned findet einen eingelassenen Ring zum Festhalten. Manchmal glaubt Arronax ferne Akkorde zu hören. Am Morgen senkt sich die Plattform. Ned tritt gegen die hallende Platte: „So öffnet doch, ungastliche Leute!“ Eisen rasselt, eine Platte öffnet sich, ein Mann stößt einen Schrei aus und verschwindet. Dann ziehen acht starke Männer mit verhüllten Gesichtern die drei schweigend ins Innere.",
  "belohnung": {
   "ep": 80,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Reptilamphibien",
   "text": "Arronax' Sammelbegriff für Schildkröten und Alligatoren. Sachinfo†: Heute zählen Schildkröten und Krokodile zu den Reptilien; Amphibien (Frösche, Molche) bilden eine eigene Klasse."
  },
  "bildLoesung": "bilder/kap02/k02_02b_acht-verhuellte.webp",
  "datei": "k02_l02.json"
 },
 {
  "id": "k02_l03",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 3,
  "titel": "Zwei Unbekannte",
  "buch": "Bd. 1, Kap. 8 (erster Teil)",
  "bild": "bilder/kap02/k02_03_zwei-unbekannte.webp",
  "szene": "Die Platte schließt sich über ihnen, und tiefe Dunkelheit umgibt Arronax. Mit nackten Füßen fühlt er die Sprossen einer eisernen Leiter; unten öffnet sich rasselnd eine Tür und schließt sich wieder. Ned Land tobt: Es fehle nur noch, dass man sie auffresse. „Wir sind noch nicht am Bratspieß“, sagt Conseil gelassen. Arronax tastet sich voran: eine eiserne Wand aus zusammengefügtem Blech, ein hölzerner Tisch mit Schemeln, auf dem Boden eine dichte Matte aus neuseeländischem Flachs. Nirgends eine Spur von Tür oder Fenster. Die Zelle ist zwanzig Fuß lang und zehn breit; die Höhe kann selbst der große Ned nicht messen. Nach einer halben Stunde wird es plötzlich grell hell: Elektrisches Licht strahlt aus einer glatten Halbkugel an der Decke. Kein Geräusch dringt herein. Dann rasseln die Riegel, und zwei Männer treten ein. Sie mustern die Gefangenen schweigend und sprechen in einer unbekannten, wohlklingenden Sprache miteinander. Verstehen kann Arronax kein Wort. Also prägt er sich jede Einzelheit ein.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "blitzbild",
    "aufgabe": "Die beiden Männer stehen kurz im Licht. Präge dir ein, wer wie aussieht.",
    "steckbriefe": [
     {
      "titel": "Der Größere",
      "faecher": [
       "anf",
       "beide"
      ]
     },
     {
      "titel": "Sein Begleiter",
      "faecher": [
       "beg",
       "beide"
      ]
     }
    ],
    "faecher": [
     {
      "id": "anf",
      "name": "Der Größere"
     },
     {
      "id": "beg",
      "name": "Sein Begleiter"
     },
     {
      "id": "beide",
      "name": "beide"
     },
     {
      "id": "keiner",
      "name": "keiner von beiden"
     }
    ],
    "karten": [
     {
      "text": "hohe Statur",
      "fach": "anf"
     },
     {
      "text": "weite Stirn",
      "fach": "anf"
     },
     {
      "text": "gerade Nase",
      "fach": "anf"
     },
     {
      "text": "klar gezeichneter Mund",
      "fach": "anf"
     },
     {
      "text": "schwarze, etwas weit auseinanderstehende Augen",
      "fach": "anf"
     },
     {
      "text": "feine, lange Hände",
      "fach": "anf"
     },
     {
      "text": "Alter zwischen 35 und 50",
      "fach": "anf"
     },
     {
      "text": "kleine Statur",
      "fach": "beg"
     },
     {
      "text": "kräftige Muskeln, breite Schultern",
      "fach": "beg"
     },
     {
      "text": "dicker Kopf",
      "fach": "beg"
     },
     {
      "text": "reichliches schwarzes Haar",
      "fach": "beg"
     },
     {
      "text": "dichter Schnurrbart",
      "fach": "beg"
     },
     {
      "text": "lebhafter, durchdringender Blick",
      "fach": "beg"
     },
     {
      "text": "Mütze aus Seeotterfell",
      "fach": "beide"
     },
     {
      "text": "Seestiefel aus Robbenfell",
      "fach": "beide"
     },
     {
      "text": "Kleider aus einem besonderen Gewebe",
      "fach": "beide"
     },
     {
      "text": "barfuß",
      "fach": "keiner",
      "distraktor": true
     },
     {
      "text": "ein Messer in der Hand",
      "fach": "keiner",
      "distraktor": true
     }
    ],
    "durchgaenge": [
     4,
     6,
     8
    ],
    "anzeigeMs": 10000,
    "tipps": [
     "† Was beide tragen: Mütze, Stiefel und Kleider. Gesicht und Hände gehören zum Größeren."
    ],
    "notiz": "Die Gefangenen sind barfuß, Ned Land hält ein Messer in der Hand (Kap. 8). Die beiden Fremden zeigt das Blitzbild mit ihren Steckbriefen."
   },
   {
    "mechanik": "abfolge",
    "aufgabe": "Vergeblich erzählen die drei ihre Geschichte in vier Sprachen. Merke dir, wer wann spricht.",
    "bewegungen": [
     "Arronax – Französisch",
     "Ned Land – Englisch",
     "Conseil – Deutsch",
     "Arronax – Latein"
    ],
    "runden": [
     3,
     4
    ],
    "anzeigeMs": 1400,
    "tipps": [
     "† Arronax beginnt und endet; dazwischen Ned, dann Conseil."
    ]
   }
  ],
  "aufloesung": "Arronax erzählt ihre Geschichte in gutem Französisch, Silbe für Silbe, und stellt alle vor: Professor Arronax, seinen Diener Conseil, den Harpunier Meister Ned Land. Der Größere hört höflich zu, sagt aber kein Wort. Ned versucht es auf Englisch, laut und lebhaft. Er beruft sich auf das Völkerrecht und die Habeas-Corpus-Akte und macht klar, dass sie Hungers sterben werden. Conseil erzählt alles zum dritten Mal, auf Deutsch, Arronax zuletzt auf Lateinisch. Vergeblich. Die Unbekannten wechseln einige Worte und gehen. „Infam!“, schreit Ned. Arronax vermutet, dass die beiden aus südlichen Breiten stammen. Mehr lässt sich nicht sagen.",
  "belohnung": {
   "ep": 80,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Habeas-Corpus-Akte",
   "text": "Ned beruft sich darauf gegen seine Gefangennahme. Sachinfo†: englisches Gesetz von 1679, das vor Haft ohne richterliche Prüfung schützt."
  },
  "bildLoesung": "bilder/kap02/k02_03b_vier-sprachen.webp",
  "datei": "k02_l03.json"
 },
 {
  "id": "k02_l04",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 4,
  "titel": "Mobilis in Mobile",
  "buch": "Bd. 1, Kap. 8 (zweiter Teil)",
  "bild": "bilder/kap02/k02_04_mobilis-in-mobile.webp",
  "szene": "„Wackerer Ned“, sagt Arronax, „dieses Schurkenland ist auf den Karten noch nicht genügend bestimmt.“ Ned ist überzeugt, dass die Fremden eine eigene Sprache erfunden haben, nur um hungrige Leute zur Verzweiflung zu bringen. Da öffnet sich die Tür. Ein Steward, stumm, vielleicht auch taub, bringt Hosen und Westen aus einem unbekannten Stoff. Die drei ziehen sie sofort an. Unterdessen deckt der Steward wortlos den Tisch für drei. „Das hat etwas Gutes zu bedeuten“, meint Conseil. Ned erwartet Schildkrötenleber, Haifischlende und Seehundsteak. Doch die Gerichte stehen unter silbernen Glocken, symmetrisch angeordnet wie im Grand-Hotel zu Paris. Gewiss haben sie es mit Leuten von Bildung zu tun. Brot und Wein fehlen, das Wasser ist frisch und klar, was Ned nicht behagt. Einige Fische erkennt Arronax; bei anderen Speisen weiß er nicht einmal, ob sie aus dem Pflanzen- oder dem Tierreich stammen. Das Tafelgerät ist elegant und geschmackvoll. Auf jedem Löffel, jeder Gabel, jedem Messer und jedem Teller steht dieselbe Aufschrift.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "suchbild",
    "aufgabe": "Auf jedem Löffel, jeder Gabel, jedem Messer und jedem Teller steht dieselbe Aufschrift. Tippe alle an, auch das Besteck in den Händen.",
    "ziele": [
     {
      "id": "teller1",
      "gruppe": "teller",
      "name": "Teller",
      "r": 6.5,
      "x": 27.8,
      "y": 57.4
     },
     {
      "id": "teller2",
      "gruppe": "teller",
      "name": "Teller",
      "r": 6,
      "x": 52.9,
      "y": 53.7
     },
     {
      "id": "teller3",
      "gruppe": "teller",
      "name": "Teller",
      "r": 6,
      "x": 67.7,
      "y": 58
     },
     {
      "id": "gabel4",
      "gruppe": "gabel",
      "name": "Gabel",
      "r": 4.5,
      "x": 27.1,
      "y": 54.8
     },
     {
      "id": "gabel5",
      "gruppe": "gabel",
      "name": "Gabel",
      "r": 4.5,
      "x": 49.6,
      "y": 52.1
     },
     {
      "id": "gabel6",
      "gruppe": "gabel",
      "name": "Gabel",
      "r": 4.5,
      "x": 69.4,
      "y": 55.1
     },
     {
      "id": "gabel7",
      "gruppe": "gabel",
      "name": "Gabel",
      "r": 5,
      "x": 62.8,
      "y": 59.9
     },
     {
      "id": "messer8",
      "gruppe": "messer",
      "name": "Messer",
      "r": 5,
      "x": 22.5,
      "y": 59.3
     },
     {
      "id": "messer9",
      "gruppe": "messer",
      "name": "Messer",
      "r": 4.5,
      "x": 44.3,
      "y": 54.8
     },
     {
      "id": "loeffel10",
      "gruppe": "loeffel",
      "name": "Löffel",
      "r": 5,
      "x": 19.2,
      "y": 60.4
     }
    ],
    "stoerer": [
     {
      "name": "eine Glocke",
      "x": 38.4,
      "y": 59.9,
      "r": 8
     },
     {
      "name": "eine Glocke",
      "x": 75.7,
      "y": 50.7,
      "r": 6.5
     },
     {
      "name": "die Wasserkaraffe",
      "x": 65.7,
      "y": 51.1,
      "r": 5
     }
    ],
    "freiflaechen": [
     {
      "x": 46,
      "y": 55.5,
      "w": 13,
      "h": 2.8
     }
    ],
    "freiText": "Die Fischplatte.",
    "fehlText": "Darauf steht keine Aufschrift.",
    "ausschnitt": {
     "x": 12,
     "y": 47,
     "w": 68,
     "h": 17
    },
    "gruppen": [
     {
      "id": "loeffel",
      "name": "Löffel"
     },
     {
      "id": "gabel",
      "name": "Gabeln"
     },
     {
      "id": "messer",
      "name": "Messer"
     },
     {
      "id": "teller",
      "name": "Teller"
     }
    ],
    "tipps": [
     "† Drei Teller, vier Gabeln (drei davon in den Händen), zwei Messer und ein Löffel. Glocken und Karaffe tragen keine Aufschrift."
    ],
    "notiz": "Auf jedem Löffel, jeder Gabel, jedem Messer und jedem Teller steht dieselbe Aufschrift (Kap. 8). Die Speisen stehen unter silbernen Glocken; dazu gibt es frisches Wasser."
   },
   {
    "mechanik": "wahl",
    "ohneZeit": true,
    "keinTipp": true,
    "aufgabe": "Die Aufschrift auf dem Tafelgerät:",
    "einblendung": {
     "gross": "MOBILIS IN MOBILE · N",
     "klein": "„Beweglich im beweglichen Element“"
    },
    "frage": "Wofür steht das N?",
    "hinweis": "Jede Antwort wird angenommen.",
    "optionen": [
     {
      "text": "Für den Namen des Fahrzeugs†",
      "folge": "Arronax vermutet: Das N ist der Anfangsbuchstabe des rätselhaften Mannes, der auf dem Meeresgrund herrscht."
     },
     {
      "text": "Für den Namen seines Herrn",
      "folge": "Arronax vermutet: Das N ist der Anfangsbuchstabe des rätselhaften Mannes, der auf dem Meeresgrund herrscht."
     },
     {
      "text": "Für den Norden†",
      "folge": "Arronax vermutet: Das N ist der Anfangsbuchstabe des rätselhaften Mannes, der auf dem Meeresgrund herrscht."
     }
    ]
   }
  ],
  "aufloesung": "Beweglich im beweglichen Element! Die Devise passt genau auf das unterseeische Fahrzeug. Das N, vermutet Arronax, ist der Anfangsbuchstabe des rätselhaften Mannes, der auf dem Meeresgrund herrscht. Ned und Conseil verschlingen das Essen, Arronax folgt bald ihrem Beispiel. Seit vierzehn Stunden haben sie nichts gegessen. Nun ist er beruhigt: Man wird sie nicht Hungers sterben lassen. Danach strecken sich Ned und Conseil auf der Matte aus und schlafen sofort ein. Arronax findet keine Ruhe. Wo sind sie? Er glaubt zu spüren, wie das Fahrzeug in die Tiefe sinkt. Endlich verschwimmen seine Gedanken, und auch er schläft ein.",
  "belohnung": {
   "ep": 80,
   "perlen": 10,
   "gegenstand": "Löffel mit Devise",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Mobilis in mobili",
   "text": "Die Hartleben-Ausgabe druckt MOBILIS IN MOBILE. Sachinfo†: Im französischen Original lautet die Devise „Mobilis in mobili“; lateinisch korrekt steht nach „in“ der Ablativ."
  },
  "bildLoesung": "bilder/kap02/k02_04b_schlaflos.webp",
  "datei": "k02_l04.json"
 },
 {
  "id": "k02_l05",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 5,
  "titel": "Seeluft",
  "buch": "Bd. 1, Kap. 9 (erster Teil)",
  "bild": "bilder/kap02/k02_05_seeluft.webp",
  "szene": "Arronax erwacht als Erster; seine Gefährten liegen noch regungslos auf der Matte. Sein Kopf ist klar, doch die Brust ist ihm beklommen, er atmet schwer. Die Zelle ist unverändert, nur die Tafel hat der Steward abgeräumt. Arronax fragt sich ernstlich, ob sie für immer in diesem Käfig leben sollen. Die schwüle Luft genügt seinen Lungen nicht mehr: Die drei haben einen großen Teil ihres Sauerstoffs verbraucht. Jeder Mensch, so weiß Arronax, verbraucht in einer Stunde den Sauerstoff aus hundert Litern Luft. Danach ist diese Luft mit fast ebenso viel Kohlensäure beladen und zum Atmen untauglich. Die Luft der Zelle muss erneuert werden, und ohne Zweifel auch die des ganzen Fahrzeugs. Doch wie macht das der Kommandant dieser schwimmenden Wohnung? Arronax wägt drei Verfahren gegeneinander ab, und jedes hätte Folgen, die sich prüfen lassen. Schon muss er schneller atmen, um den geringen Rest an Sauerstoff herauszuziehen. Da erfrischt ihn plötzlich ein Strom reiner Luft, und zugleich spürt er ein regelmäßiges, mäßiges Schwanken.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Wie erneuert der Kommandant die Luft? Wische jedes Merkmal zu seinem Verfahren – oder tippe das Fach an.",
    "tempo": 2.5,
    "faecher": [
     {
      "id": "chemie",
      "name": "(a) chemisch",
      "symbol": "⚗",
      "richtung": "links"
     },
     {
      "id": "druck",
      "name": "(b) Behälter mit Druckluft",
      "symbol": "🛢",
      "richtung": "rechts"
     },
     {
      "id": "wal",
      "name": "(c) wie ein Wal auftauchen",
      "symbol": "🐋",
      "richtung": "oben"
     }
    ],
    "karten": [
     {
      "text": "Sauerstoff aus chlorsaurem Kali (Kaliumchlorat†), mit Wärme",
      "fach": "chemie"
     },
     {
      "text": "Kaustisches Kali (Ätzkali†) verzehrt die Kohlensäure",
      "fach": "chemie"
     },
     {
      "text": "Braucht Verbindung zum Festland für die Stoffe",
      "fach": "chemie"
     },
     {
      "text": "Luft unter Hochdruck in Behältern sammeln",
      "fach": "druck"
     },
     {
      "text": "Nach Bedarf der Bemannung zuteilen",
      "fach": "druck"
     },
     {
      "text": "An die Oberfläche kommen",
      "fach": "wal"
     },
     {
      "text": "Atmosphäre für 24 Stunden erneuern",
      "fach": "wal"
     },
     {
      "text": "Bequemer, sparsamer, folglich wahrscheinlicher",
      "fach": "wal"
     }
    ],
    "tipps": [
     "† Chemie braucht Stoffe vom Festland, Behälter speichern Luft, der Wal holt sie oben."
    ],
    "notiz": "Die drei Verfahren, die Arronax abwägt (Kap. 9):\n\n(a) Chemisch: Mit Wärme den Sauerstoff aus chlorsaurem Kali entwickeln und mit kaustischem Kali die Kohlensäure verzehren. Dafür bräuchte der Kommandant Verbindung zum Festland, um die Stoffe zu beschaffen.\n\n(b) Die Luft unter Hochdruck in Behältern sammeln und nach Bedarf der Bemannung zuteilen.\n\n(c) Wie ein Wal an die Oberfläche kommen und die Atmosphäre für 24 Stunden erneuern. Das ist bequemer, sparsamer, folglich wahrscheinlicher.\n\nWas Arronax dann bemerkt: einen Strom salziger, jodhaltiger Seeluft und ein regelmäßiges Schwanken von mäßigem Umfang – so schwankt ein Fahrzeug nur an der Oberfläche. Ned erinnert sich an das zischende Brausen beim Abraham Lincoln: Es war das Atmen des Fahrzeugs. Das Luftloch über der Tür findet Arronax erst danach; es zeigt nur, wo die Luft hereinkommt, nicht wie sie erneuert wird."
   },
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Welches Verfahren belegen die Befunde? Was nichts über das Verfahren verrät, kommt zu „nicht belegt“.",
    "tempo": 2.5,
    "faecher": [
     {
      "id": "chemie",
      "name": "(a) chemisch",
      "symbol": "⚗",
      "richtung": "links"
     },
     {
      "id": "druck",
      "name": "(b) Behälter mit Druckluft",
      "symbol": "🛢",
      "richtung": "rechts"
     },
     {
      "id": "wal",
      "name": "(c) wie ein Wal auftauchen",
      "symbol": "🐋",
      "richtung": "oben"
     },
     {
      "id": "nicht",
      "name": "nicht belegt",
      "symbol": "?",
      "richtung": "unten"
     }
    ],
    "karten": [
     {
      "text": "Ein Strom salziger, jodhaltiger Seeluft",
      "fach": "wal"
     },
     {
      "text": "Ein regelmäßiges Schwanken von mäßigem Umfang",
      "fach": "wal"
     },
     {
      "text": "Ned erinnert sich an das zischende Brausen beim Abraham Lincoln",
      "fach": "wal"
     },
     {
      "text": "Ein Luftloch über der Tür",
      "fach": "nicht"
     }
    ],
    "tipps": [
     "† Schwanken kommt von Wellen, also von der Oberfläche. Das Luftloch zeigt nur, wo die Luft hereinkommt."
    ]
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Conseil schätzt, dass sie vierundzwanzig Stunden geschlafen haben.",
    "frage": "Jeder Mensch verbraucht in einer Stunde den Sauerstoff aus hundert Litern Luft. Wie viel Luft verbrauchen die drei in einer Stunde?",
    "vorText": "3 × 100 l =",
    "nachText": "l pro Stunde",
    "loesung": 300,
    "stellen": 3,
    "tipps": [
     "Drei Personen, je 100 Liter."
    ]
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Conseil schätzt, dass sie vierundzwanzig Stunden geschlafen haben.",
    "frage": "Und in vierundzwanzig Stunden?",
    "vorText": "300 l × 24 =",
    "nachText": "l",
    "loesung": 7200,
    "stellen": 4,
    "tipps": [
     "300 × 24 = 300 × 20 + 300 × 4."
    ]
   }
  ],
  "aufloesung": "Es ist die belebende, jodhaltige Seeluft! Das Ungeheuer aus Eisenblech ist an die Oberfläche gestiegen, um nach Art der Wale zu atmen. Über der Tür entdeckt Arronax ein Luftloch, durch das die frische Strömung hereinkommt. Davon erwachen auch Ned und Conseil. Ned erkennt die Seeluft sofort: „Das erklärt das zischende Brausen, das wir hörten, als der vermeintliche Narwal dem Abraham Lincoln in Sicht war.“ – „Vollständig, Meister Ned, es war sein Atmen!“ Conseil schließt, dass sie vierundzwanzig Stunden geschlafen haben. Für Ned ist es Zeit fürs Mittagessen, für Arronax fürs Frühstück. „Das eine und das andere“, meint Conseil.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Atemluft",
   "text": "Nach dem Buch verbraucht ein Mensch stündlich den Sauerstoff aus 100 Litern Luft. Sachinfo†: 100 l Luft enthalten rund 21 l Sauerstoff; ein ruhender Erwachsener verbraucht etwa 15–20 l pro Stunde, die Buchangabe liegt also in der richtigen Größenordnung. Chlorat-Sauerstoffgeneratoren gibt es noch heute, z. B. für die Notsauerstoffmasken in Flugzeugen."
  },
  "bildLoesung": "bilder/kap02/k02_05b_auftauchen.webp",
  "datei": "k02_l05.json"
 },
 {
  "id": "k02_l06",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 6,
  "titel": "Ned Lands Zorn",
  "buch": "Bd. 1, Kap. 9 (zweiter Teil)",
  "bild": "bilder/kap02/k02_06_ned-lands-zorn.webp",
  "szene": "Die Mahlzeit bleibt aus. Ned fragt Arronax geradeheraus, wie lange man sie in diesem eisernen Käfig festhalten werde. Arronax weiß es nicht. Er vermutet, dass ihnen das Schicksal ein wichtiges Geheimnis in die Hand gegeben hat. Wiegt dieses Geheimnis für die Mannschaft schwerer als drei Menschenleben, dann ist ihr Leben in Gefahr; andernfalls wird man sie bei erster Gelegenheit freilassen. Conseil hält es auch für möglich, dass man sie an Bord behalten will. Arronax rät abzuwarten, denn es sei nichts zu tun. „Im Gegenteil“, widerspricht Ned, „es muss etwas getan werden: uns retten.“ Wer aus seinem Kerker nicht entkommen könne, müsse eben bleiben. „Besser noch drinnen als darunter oder darüber!“, meint Conseil. Aber erst, ergänzt Ned, nachdem man Kerkermeister, Schließer und Hüter hinausgeworfen habe. Ned denkt ernsthaft daran, sich des Fahrzeugs zu bemächtigen. Seien nicht mehr als zwanzig Mann an Bord, würden sie ihnen nicht weichen. Arronax muss ihn beruhigen, bevor sein Zorn alles verdirbt.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "ueberzeugen",
    "aufgabe": "Beruhige Ned Land, bevor sein Zorn alles verdirbt. Antwortkarte antippen oder nach oben wischen.",
    "gegenueber": "Ned Land",
    "anzeige": "Neds Haltung",
    "stufen": [
     "trotzig†",
     "wankend†",
     "Versprechen"
    ],
    "reaktion": "Ned schnaubt und ballt die Fäuste.†",
    "runden": [
     {
      "einwand": "Reden Sie offen heraus. Glauben Sie, dass sie uns lange in diesem eisernen Käfig einbehalten werden?",
      "karten": [
       {
        "text": "Die Wahrheit zu sagen, weiß ich die Dauer so wenig wie Sie. Ich vermute, dass uns das Schicksal ein wichtiges Geheimnis in die Hand gegeben hat.",
        "richtig": true
       },
       {
        "text": "† Nur bis zum nächsten Hafen, so will es das Seerecht."
       },
       {
        "text": "† Höchstens ein paar Tage, dann lässt man uns gewiss frei."
       }
      ]
     },
     {
      "einwand": "Es muss etwas getan werden: uns retten.",
      "karten": [
       {
        "text": "Aus einem Kerker zu Lande entkommen ist oft schwierig, aber aus einem unterseeischen scheint mir durchaus unausführbar.",
        "richtig": true
       },
       {
        "text": "† Gut, beim nächsten Auftauchen schwimmen wir davon."
       },
       {
        "text": "† Wir bitten den Steward, uns hinauszulassen."
       }
      ],
      "antwort": "Dann müssen sie sich bequemen zu bleiben. Aber nachdem man Kerkermeister, Schließer und Hüter hinausgeworfen!"
     },
     {
      "einwand": "Wenn nicht mehr als zwanzig Mann an Bord sind, werden zwei Franzosen und ein Canadier ihnen nicht weichen!",
      "karten": [
       {
        "text": "Lassen wir die Umstände herankommen. Man kann nur mit List zum Handeln schreiten, und durch Erzürnen bewirken Sie nicht, dass sich günstige Gelegenheiten ergeben.",
        "richtig": true
       },
       {
        "text": "† Recht so, Ned. Beim nächsten Besuch handeln wir."
       },
       {
        "text": "† Zwanzig Mann sind zu viele. Geben Sie jeden Gedanken daran auf."
       }
      ]
     }
    ],
    "tipps": [
     "† Arronax weiß nichts Sicheres, hält Flucht für unmöglich und rät zu Geduld und List."
    ],
    "notiz": "Arronax’ Haltung (Kap. 9): Wie lange man sie festhält, weiß er so wenig wie Ned; er vermutet, dass sie ein wichtiges Geheimnis kennen. Aus einem Kerker zu Lande zu entkommen ist schwierig, aus einem unterseeischen hält er es für unausführbar. Er rät, die Umstände abzuwarten: Handeln könne man nur mit List, und Zorn schaffe keine günstige Gelegenheit."
   }
  ],
  "aufloesung": "„Ich verspreche es Ihnen, Herr Professor“, sagt Ned, doch sein Ton beruhigt wenig. Die Zeit verrinnt, der Steward lässt auf sich warten, der Hunger quält. Ned flucht, läuft wie ein wildes Tier im Käfig umher und schlägt mit der Faust auf den Boden. Zwei Stunden lang wächst sein Zorn. Die eisernen Wände sind taub, kein Geräusch dringt herein, das Fahrzeug liegt still in der Tiefe. Arronax' Hoffnung schwindet; er fürchtet, der rätselhafte Mann wolle sie Hungers sterben lassen. Conseil bleibt gelassen. Endlich hallen Schritte, die Tür öffnet sich, der Steward tritt ein. Ehe Arronax ihn zurückhalten kann, stürzt Ned sich auf den Mann und wirft ihn zu Boden. Conseil will ihn aus Neds Händen befreien, Arronax eilt hinzu. Da lässt ihn eine Stimme erstarren, auf Französisch: „Beruhigen Sie sich, Meister Land, und Sie, Herr Professor, wollen mich anhören!“",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Ein halber Franzose",
   "text": "Arronax nennt einen Kanadier einen halben Franzosen; Ned spricht Arronax' alte Sprache (Kap. 4). Sachinfo†: In der Provinz Québec ist Französisch bis heute die einzige Amtssprache."
  },
  "bildLoesung": "bilder/kap02/k02_06b_beruhigen-sie-sich.webp",
  "datei": "k02_l06.json"
 },
 {
  "id": "k02_l07",
  "kapitel": 2,
  "kapitelTitel": "Gefangen im Nautilus",
  "level": 7,
  "titel": "Der Mann des Meeres",
  "buch": "Bd. 1, Kap. 10",
  "bild": "bilder/kap02/k02_07_der-mann-des-meeres.webp",
  "szene": "Es ist der Kommandant. Auf seinen Wink verlässt der Steward wankend die Zelle; keine Geste verrät Groll gegen Ned. Der Kommandant lehnt an einer Ecke des Tisches, die Arme gekreuzt, und beobachtet die drei mit gespannter Aufmerksamkeit. Nach einer Pause spricht er ruhig und eindringlich: „Meine Herren, ich spreche Französisch, Englisch, Deutsch und Latein.“ Er hätte ihnen gleich antworten können, doch er habe sie erst kennenlernen und dann überlegen wollen. Ihre vierfache, übereinstimmende Erzählung habe ihn über ihre Personen versichert. Er nennt Arronax mit Namen und Amt, dazu Conseil und Ned Land, Harpunier der Fregatte Abraham Lincoln. Lange habe er geschwankt, was er mit ihnen anfangen solle. Sehr bedauerliche Umstände hätten sie in die Nähe eines Mannes gebracht, der mit der Menschheit gebrochen hat. „Sie stören durch Ihre Anwesenheit meine Existenz.“ Arronax spürt, dass nun viel von seinen Antworten abhängt. Das Interesse, mit dem er den Unbekannten betrachtet, ist mit Schrecken gemischt.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "ueberzeugen",
    "aufgabe": "Antworte dem Kommandanten gefasst und so, wie Arronax es tut. Antwortkarte antippen oder nach oben wischen.",
    "gegenueber": "Der Kommandant",
    "anzeige": "Arronax’ Fassung†",
    "stufen": [
     "erschrocken†",
     "gefasst†",
     "standhaft†"
    ],
    "festeHaltung": "Der Kommandant: unerbittlich",
    "reaktion": "Der Kommandant sieht ihn kalt an.†",
    "runden": [
     {
      "einwand": "Sehr bedauerliche Umstände haben Sie in die Nähe eines Mannes gebracht, der mit der Menschheit gebrochen hat. Sie stören durch Ihre Anwesenheit meine Existenz.",
      "karten": [
       {
        "text": "Ohne es zu wollen.",
        "richtig": true
       },
       {
        "text": "† Dann setzen Sie uns an Land, und wir stören nicht länger."
       },
       {
        "text": "† Wir haben Sie gesucht, um Sie kennenzulernen."
       }
      ]
     },
     {
      "einwand": "Ohne zu wollen? Verfolgt mich der Abraham Lincoln wider Willen auf allen Meeren? Hat mich Meister Ned Land wider Willen mit seiner Harpune getroffen?",
      "karten": [
       {
        "text": "Der Abraham Lincoln meinte, ein starkes Seeungeheuer zu verfolgen, von welchem der Ozean um jeden Preis befreit werden müsse.",
        "richtig": true
       },
       {
        "text": "† Der Abraham Lincoln wollte Ihr Fahrzeug unversehrt erbeuten."
       },
       {
        "text": "† Meister Land hat ohne Befehl geworfen."
       }
      ]
     },
     {
      "einwand": "Ihre Fregatte hätte ebenso wohl ein unterseeisches Boot verfolgt und kanoniert. Sie begreifen also, dass ich Sie als Feinde zu behandeln berechtigt bin.",
      "karten": [
       {
        "text": "Schweigen – die Antwort schuldig bleiben",
        "richtig": true,
        "stumm": "(Arronax bleibt die Antwort schuldig.)"
       },
       {
        "text": "† Nein, ein Fahrzeug hätte Kommandant Farragut verschont."
       },
       {
        "text": "† Wir sind nicht Ihre Feinde, nur Gelehrte."
       }
      ]
     },
     {
      "einwand": "Ich ließ Sie wieder auf die Plattform bringen, tauchte in die Tiefe und vergaß Ihr Dasein. War ich nicht dazu berechtigt?",
      "bedenkzeit": 15,
      "karten": [
       {
        "text": "Es war vielleicht die Berechtigung eines Wilden, aber nicht eines zivilisierten Menschen.",
        "richtig": true
       },
       {
        "text": "† Es war vielleicht die Berechtigung eines Kapitäns, aber nicht eines Gelehrten."
       },
       {
        "text": "† Es war Ihr gutes Recht, mein Herr."
       }
      ],
      "antwort": "Ich gehöre nicht zu denen, welche Sie zivilisiert nennen!"
     },
     {
      "einwand": "Sie sollen frei sein: die Freiheit, hin und her zu gehen, zu sehen, selbst alles, was hier vorgeht, zu beobachten.",
      "bedenkzeit": 15,
      "karten": [
       {
        "text": "Diese Freiheit besteht nur in derjenigen, welche jeder Gefangene hat, in seinem Kerker hin- und herzugehen! Diese kann uns nicht genügen.",
        "richtig": true
       },
       {
        "text": "† Diese Freiheit nehmen wir dankbar an."
       },
       {
        "text": "† Diese Freiheit genügt uns, wenn wir an Land dürfen."
       }
      ],
      "antwort": "Doch muss sie Ihnen genügen!"
     }
    ],
    "tipps": [
     "† Arronax bleibt höflich, gibt aber nichts zu, was ihn bindet. Auf den Vorwurf der Feindschaft weiß er nichts zu sagen."
    ],
    "notiz": "So antwortet Arronax dem Kommandanten (Kap. 10): Er stört ihn ohne es zu wollen. Der Abraham Lincoln glaubte, ein Seeungeheuer zu jagen, von dem der Ozean befreit werden müsse. Auf den Vorwurf, die Fregatte hätte ebenso ein Boot beschossen, bleibt er die Antwort schuldig, denn Farragut hätte es getan. Die Gefangenen einfach auf dem Meer zurückzulassen, nennt er die Berechtigung eines Wilden, nicht eines zivilisierten Menschen. Eine Freiheit, wie sie jeder Gefangene in seinem Kerker hat, kann ihm nicht genügen."
   }
  ],
  "aufloesung": "„Sie geben uns also nur die Wahl zwischen Leben und Tod?“ – „Ganz einfach.“ Arronax nimmt die Bedingung an: Wenn es nötig ist, lassen sie sich für Stunden oder Tage in ihre Kabine einschließen. Doch kein Wort bindet sie. Ned erklärt, er werde niemals versprechen, sich nicht zu retten. „Ich fordere Ihnen nicht Ihr Wort ab“, erwidert der Kommandant kalt. Dann wird sein Ton sanfter. Er kennt Arronax' Buch über die großen Tiefen des Meeres; auf einer Reise um die Welt soll Arronax sehen, was noch kein Mensch gesehen hat. „Ich bin für Sie nur der Kapitän Nemo, und Sie nebst Ihren Gefährten sind für mich nur die Passagiere des Nautilus.“ Ned und Conseil erhalten ein Mahl, Arronax frühstückt mit Nemo im Speisesaal. Alles stammt aus dem Meer: Meerschildkröte, Delphinleber, Holothurien, Zucker vom großen Fucus des Nordmeers. „Im Meeresschoß allein ist Unabhängigkeit!“, ruft Nemo und verstummt plötzlich. Dann: „Jetzt, Herr Professor, wenn Sie den Nautilus besichtigen wollen, stehe ich zu Ihren Diensten.“",
  "belohnung": {
   "ep": 150,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Passagier des Nautilus"
  },
  "logbuch": {
   "titel": "Holothurien",
   "text": "Nemo serviert eine Konserve davon, die ein Malaie für das beste Gericht der Welt halten würde. Sachinfo†: Holothurien sind Seegurken (Stachelhäuter); getrocknet sind sie in Ost- und Südostasien bis heute eine gesuchte Speise."
  },
  "bildLoesung": "bilder/kap02/k02_07b_speisesaal.webp",
  "datei": "k02_l07.json"
 }
];
