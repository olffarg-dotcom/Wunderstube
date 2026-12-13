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
 },
 {
  "id": "k03_l01",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 1,
  "titel": "Zwölftausend Bände",
  "buch": "Bd. 1, Kap. 11 (erster Teil)",
  "bild": "bilder/kap03/k03_01_zwoelftausend-baende.webp",
  "szene": "Kapitän Nemo steht auf. Eine Doppeltür öffnet sich, und Arronax tritt in einen Saal von gleicher Größe: eine Bibliothek. Hohe Gestelle aus schwarzem Palisander, mit Kupfer ausgelegt, laufen um alle Wände; darauf stehen unzählige, gleich gebundene Bücher. Unten schließen sich Diwane aus dunkelbraunem Leder an, leichte Pulte lassen sich zum Lesen heranrücken. Auf dem großen Tisch in der Mitte liegen Broschüren und einige alte Zeitschriften. Vier polierte Halbkugeln an der Decke spenden elektrisches Licht. „Wo fände man einen stilleren Aufenthalt?“, fragt Nemo. Arronax schätzt sechs- bis siebentausend Bände. „Zwölftausend, Herr Arronax. Diese einzigen Bande fesseln mich noch an die Erde.“ An dem Tag, an dem sein Nautilus zum ersten Mal tauchte, hat Nemo seine letzten Bücher, Broschüren und Zeitschriften gekauft. Seitdem lebt er in dem Gedanken, die Menschheit habe nichts mehr gedacht und geschrieben. Die Bücher stehen Arronax zur Verfügung. Er tritt näher: Schriften aus allen Sprachen, nach Sachgebieten geordnet, ohne Unterschied der Sprache. Und mittendrin ein Werk des Mathematikers Joseph Bertrand, von dem Arronax weiß, dass es 1865 erschienen ist.",
  "sternzeit": 50,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Stelle die Bände in Nemos Regale: Wische jeden Band zu seinem Sachgebiet – oder tippe das Fach an.",
    "tempo": 3,
    "faecher": [
     {
      "id": "lit",
      "name": "Literatur und Moral",
      "symbol": "📜",
      "richtung": "links"
     },
     {
      "id": "wiss",
      "name": "Wissenschaften",
      "symbol": "⚙",
      "richtung": "rechts"
     },
     {
      "id": "nicht",
      "name": "kein einziger Band",
      "symbol": "∅",
      "richtung": "unten"
     }
    ],
    "karten": [
     {
      "text": "Homer",
      "fach": "lit"
     },
     {
      "text": "Meisterwerke der neueren Dichter",
      "fach": "lit"
     },
     {
      "text": "Schriften zur Moral",
      "fach": "lit"
     },
     {
      "text": "Mechanik",
      "fach": "wiss"
     },
     {
      "text": "Ballistik",
      "fach": "wiss"
     },
     {
      "text": "Meteorologie",
      "fach": "wiss"
     },
     {
      "text": "Geographie",
      "fach": "wiss"
     },
     {
      "text": "Geologie",
      "fach": "wiss"
     },
     {
      "text": "Naturgeschichte",
      "fach": "wiss"
     },
     {
      "text": "Arronax’ zwei Bände über die großen Meerestiefen",
      "fach": "wiss"
     },
     {
      "text": "Staatswirtschaft",
      "fach": "nicht"
     }
    ],
    "tipps": [
     "† Dichter und Moral links, alles, was die Natur und die Technik erklärt, rechts. Eines fehlt an Bord ganz."
    ],
    "notiz": "Die Bibliothek (Kap. 11): Schriften aus der Moral und Literatur und aus den exakten Wissenschaften, aus allen Sprachen. Die Meisterwerke alter und neuer Literatur, von Homer bis zu den lebenden Dichtern. Vor allem aber wissenschaftliche Werke: Mechanik, Ballistik, Meteorologie, Geographie, Geologie und die gesamte Naturgeschichte; darunter Arronax’ eigene zwei Bände über die großen Meerestiefen. Aus der Staatswirtschaft dagegen kein einziges Buch; sie scheint an Bord streng geächtet.\n\nAlle Bücher stehen nach Sachgebieten, ohne Unterschied der Sprache – ein Beweis, dass Nemo sie alle geläufig liest.\n\nNemo kaufte seine letzten Bücher an dem Tag, an dem der Nautilus zum ersten Mal tauchte. Ein Werk von Joseph Bertrand ist, wie Arronax weiß, 1865 erschienen. Daraus schließt er: Nemo führt sein Leben unter dem Meer seit höchstens drei Jahren."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wie lange lebt Nemo schon unter dem Meer? Ordne Arronax’ Schlusskette. Eine Karte gehört nicht hinein und bleibt liegen.",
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
      "id": "kauf",
      "platz": "g1",
      "text": "Nemo kaufte seine letzten Bücher an dem Tag, an dem der Nautilus zum ersten Mal tauchte."
     },
     {
      "id": "bertrand",
      "platz": "g2",
      "text": "Unter ihnen steht ein Werk von Joseph Bertrand, erschienen 1865."
     },
     {
      "id": "nichtvor",
      "platz": "g3",
      "text": "Also tauchte der Nautilus nicht vor 1865 zum ersten Mal."
     },
     {
      "id": "schluss",
      "platz": "g4",
      "text": "Nemo lebt höchstens seit drei Jahren unter dem Meer."
     },
     {
      "id": "stoer",
      "platz": null,
      "text": "Die Bücher stehen nach Sachgebieten, ohne Unterschied der Sprache."
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Die Ordnung nach Sachgebieten zeigt nur, dass Nemo alle Sprachen liest – über die Zeit sagt sie nichts."
    ]
   }
  ],
  "aufloesung": "„Dieser Saal ist nicht bloß eine Bibliothek, sondern auch ein Rauchzimmer“, sagt Nemo. „Also raucht man an Bord? Dann stehen Sie wohl noch in Verbindung mit Havanna?“ – „Durchaus nicht.“ Nemo reicht ihm eine Zigarre, geformt wie eine Londres, aber scheinbar aus Goldblättern. Arronax zündet sie an einem kleinen Kohlenbecken mit Bronzefuß an und raucht mit dem Wohlgefühl eines Mannes, der zwei Tage entbehren musste. „Vortrefflich, aber Tabak ist es nicht.“ Es ist ein nikotinhaltiges Seegras, das ihm das Meer liefert, etwas sparsam. „Kapitän, von jetzt an mag ich die Londres nicht mehr.“ Da öffnet Nemo eine zweite Tür, gegenüber der ersten.",
  "belohnung": {
   "ep": 90,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Joseph Bertrand",
   "text": "Aus einem Werk Bertrands von 1865 schließt Arronax, dass Nemo höchstens seit drei Jahren unter dem Meer lebt. Sachinfo†: Joseph Bertrand (1822–1900) war ein französischer Mathematiker."
  },
  "bildLoesung": "bilder/kap03/k03_01b_seegras-zigarre.webp",
  "datei": "k03_l01.json"
 },
 {
  "id": "k03_l02",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 2,
  "titel": "Das Museum",
  "buch": "Bd. 1, Kap. 11 (zweiter Teil)",
  "bild": "bilder/kap03/k03_02_das-museum.webp",
  "szene": "Hinter der Tür liegt ein sehr großer, glänzend erleuchteter Saal, vierseitig mit abgestumpften Ecken, zehn Meter lang, sechs breit, fünf hoch. Eine leuchtende Decke mit leichten Arabesken spendet helles, mildes Licht. Es ist ein Museum, in dem eine freigebige Hand alle Schätze der Natur und der Kunst vereinigt hat. Dreißig Meisterwerke in gleichen Rahmen schmücken die Wände, in den Ecken stehen Statuen aus Marmor und Bronze, Nachbildungen antiker Vorbilder. Auf einem Orgel-Piano liegen Partituren von Weber, Rossini, Mozart, Beethoven, Haydn, Meyerbeer, Wagner und anderen. „Einen Kunstliebhaber höchstens“, sagt Nemo. „Dies sind meine letzten Erinnerungen an die Erde, die nun für mich tot ist.“ In der Mitte des Saals plätschert ein Springbrunnen. Sein Becken ist eine einzige riesige Muschel, deren Rand sechs Meter Umfang hat. Ringsum liegen in Glaskästen mit Kupferbeschlag die kostbarsten Meereserzeugnisse, mit Schildern geordnet, und in eigenen Fächern Perlenschnüre, manche Perle so groß wie ein Taubenei. „Sie haben für mich den besonderen Reiz“, sagt Nemo, „dass ich sie alle eigenhändig gesammelt habe.“",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "suchbild",
    "aufgabe": "Tippe alle Schätze an, die Nemo eigenhändig aus dem Meer geholt hat. Werke der Menschenhand kosten Fassung.",
    "ziele": [
     {
      "id": "muschel",
      "gruppe": "muschel",
      "name": "Muschelbecken",
      "x": 50,
      "y": 70,
      "r": 15,
      "befund": "eine einzige riesige Muschel, der Rand misst sechs Meter"
     },
     {
      "id": "glas1",
      "gruppe": "glas",
      "name": "Glaskasten",
      "x": 50,
      "y": 59,
      "r": 10,
      "befund": "Polypen und Echinodermen, mit Schildern geordnet"
     },
     {
      "id": "glas2",
      "gruppe": "glas",
      "name": "Glaskasten",
      "x": 50,
      "y": 87,
      "r": 13,
      "befund": "Mollusken, so kostbar, dass sie einen Muschelkenner außer sich bringen"
     },
     {
      "id": "perlen1",
      "gruppe": "perlen",
      "name": "Perlenschnüre",
      "x": 8,
      "y": 67,
      "r": 8,
      "befund": "rosenfarbene, grüne, gelbe Perlen"
     },
     {
      "id": "perlen2",
      "gruppe": "perlen",
      "name": "Perlenschnüre",
      "x": 92,
      "y": 67,
      "r": 8,
      "befund": "schwarze und blaue Perlen, manche so groß wie ein Taubenei"
     }
    ],
    "gruppen": [
     {
      "id": "muschel",
      "name": "Muschelbecken"
     },
     {
      "id": "glas",
      "name": "Glaskästen"
     },
     {
      "id": "perlen",
      "name": "Perlenschnüre"
     }
    ],
    "stoerer": [
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 6,
      "y": 36,
      "r": 5
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 17,
      "y": 36,
      "r": 6
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 32,
      "y": 36,
      "r": 7
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 50,
      "y": 36,
      "r": 8
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 68,
      "y": 36,
      "r": 7
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 83,
      "y": 36,
      "r": 6
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 94,
      "y": 35,
      "r": 5
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 5,
      "y": 52,
      "r": 5
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 94,
      "y": 52,
      "r": 5
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 18,
      "y": 46,
      "r": 4
     },
     {
      "name": "ein Werk der Menschenhand – eine Erinnerung an die Erde",
      "x": 50,
      "y": 48,
      "r": 10
     }
    ],
    "freiflaechen": [
     {
      "x": 0,
      "y": 0,
      "w": 100,
      "h": 100
     }
    ],
    "freiText": "Hier liegt nichts aus dem Meer.",
    "fehlText": "Daneben.",
    "tipps": [
     "† Gesucht: das Becken des Springbrunnens, zwei Glaskästen und zwei Perlenschnüre. Bilder, Statuen und das Orgel-Piano sind Kunst."
    ],
    "notiz": "Kunst und Natur im Salon (Kap. 11): Gemälde, Statuen aus Marmor und Bronze und die Partituren auf dem Orgel-Piano sind Werke der Menschenhand. Nemo sammelte sie früher – „meine letzten Erinnerungen an die Erde“.\n\nDie Schätze aus dem Meer hat er dagegen „alle eigenhändig gesammelt“: das Becken des Springbrunnens, eine einzige riesige Muschel; die Glaskästen mit Kupferbeschlag voller Meereserzeugnisse; die Perlenschnüre in eigenen Fächern."
   }
  ],
  "aufloesung": "„Eine solche Sammlung findet sich in keinem Museum Europas“, sagt Arronax. Doch mehr noch reizt ihn das Schiff selbst: die bewegende Kraft, die Vorrichtungen zum Lenken, die Instrumente an den Wänden. „Sie sind an Bord frei“, antwortet Nemo, „kein Teil des Nautilus ist Ihnen untersagt. Ich mache mir ein Vergnügen daraus, Ihr Cicerone zu sein.“ Zuerst führt er Arronax in dessen eigenes Zimmer im Vorderteil, elegant, mit Bett und Waschtisch. Gleich daneben liegt Nemos Zimmer. Es sieht ernst aus, fast wie eine Mönchszelle: ein eisernes Bett, ein Arbeitstisch, im Halbdunkel. Nur das streng Notwendige. „Belieben Sie, Platz zu nehmen.“",
  "belohnung": {
   "ep": 90,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Zoophyten",
   "text": "In Nemos Glaskästen liegen Musterstücke aus den Gruppen der Polypen und Echinodermen. Sachinfo†: „Zoophyten“ (Pflanzentiere) ist ein alter Sammelbegriff für Tiere, die wie Pflanzen wirken, etwa Korallen; Echinodermen sind Stachelhäuter wie Seesterne und Seeigel."
  },
  "bildLoesung": "bilder/kap03/k03_02b_nemos-zimmer.webp",
  "datei": "k03_l02.json"
 },
 {
  "id": "k03_l03",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 3,
  "titel": "Alles durch Elektrizität",
  "buch": "Bd. 1, Kap. 12 (erster Teil)",
  "bild": "bilder/kap03/k03_03_alles-durch-elektrizitaet.webp",
  "szene": "An den Wänden von Nemos Zimmer hängen dieselben Instrumente wie im Salon. „Sie zeigen mir genau, wo ich mich befinde und in welcher Richtung ich fahre.“ Einige kennt Arronax: Thermometer und Barometer für Wärme und Gewicht der Luft, das Hygrometer für ihre Trockenheit, das Wetterglas, das Stürme ankündigt, den Kompass für die Richtung, den Sextanten, der aus der Sonnenhöhe die Breite zeigt, das Chronometer, um die Länge zu berechnen, und Fernrohre für Tag und Nacht. Andere dienen dem Nautilus allein: das Manometer, das den Druck des Wassers und damit die Tiefe anzeigt, und thermometrische Sonden für die Wärme der Wasserschichten. „Es gibt einen starken, folgsamen, raschen Agenten, der an meinem Bord herrscht: die Elektrizität.“ Doch woher, fragt Arronax, nimmt Nemo das Zink für seine Elemente, ohne Verbindung mit dem Land? Nemo hat von den Metallen der Erde nichts entliehen. Er gewinnt alles aus dem Meer: Meerwasser enthält Chlorsodium. Daraus zieht er das Sodium, vermischt es mit Merkur zu einem Amalgam und ersetzt damit das Zink in den Bunsen-Elementen.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Wozu dient jedes Instrument an Nemos Wand? Wische es zu seinem Zweck – oder tippe das Fach an.",
    "tempo": 2.5,
    "faecher": [
     {
      "id": "wetter",
      "name": "Wetter und Luft",
      "symbol": "☁",
      "richtung": "links"
     },
     {
      "id": "ort",
      "name": "Ort und Kurs",
      "symbol": "🧭",
      "richtung": "rechts"
     },
     {
      "id": "tiefe",
      "name": "Tiefe und Wasser",
      "symbol": "⚓",
      "richtung": "unten"
     }
    ],
    "karten": [
     {
      "text": "Thermometer",
      "fach": "wetter"
     },
     {
      "text": "Barometer",
      "fach": "wetter"
     },
     {
      "text": "Hygrometer",
      "fach": "wetter"
     },
     {
      "text": "Wetterglas",
      "fach": "wetter"
     },
     {
      "text": "Kompass",
      "fach": "ort"
     },
     {
      "text": "Sextant",
      "fach": "ort"
     },
     {
      "text": "Chronometer",
      "fach": "ort"
     },
     {
      "text": "Fernrohre für Tag und Nacht",
      "fach": "ort"
     },
     {
      "text": "Manometer",
      "fach": "tiefe"
     },
     {
      "text": "Thermometrische Sonden",
      "fach": "tiefe"
     }
    ],
    "tipps": [
     "† Was Wärme, Gewicht, Trockenheit der Luft und Stürme misst, gehört zum Wetter. Richtung, Breite, Länge und Horizont zum Kurs."
    ],
    "notiz": "Die Instrumente an Nemos Wand (Kap. 12):\n\nThermometer und Barometer zeigen Wärme und Gewicht der Luft, das Hygrometer ihre Trockenheit, das Wetterglas kündigt Stürme an.\n\nDer Kompass zeigt die Richtung der Fahrt, der Sextant aus der Sonnenhöhe den Breitengrad, mit dem Chronometer berechnet Nemo die Länge, mit den Fernrohren für Tag und Nacht durchforscht er den Horizont.\n\nNur der Nautilus braucht das Manometer (es zeigt den Druck des Wassers und damit die Tiefe) und die thermometrischen Sonden (Wärme der Wasserschichten).\n\nNemos Kraft: Meerwasser enthält Chlorsodium. Daraus zieht er das Sodium, und zwar mit der Wärme der Meerkohle. Mit Merkur vermischt, bildet es ein Amalgam, das in den Bunsen-Elementen das Zink ersetzt. Von den Metallen der Erde, auch von Zink aus Minen am Meeresgrund, hat er nichts entliehen. Arronax’ Einwand: Das Sodium mit den Säulen selbst herzustellen, würde mehr verbrauchen, als es erzeugt."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Woher nimmt Nemo seine Kraft? Ordne die Kette vom Meer bis zur Elektrizität. Zwei Karten gehören nicht hinein.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "Ergebnis"
     }
    ],
    "karten": [
     {
      "id": "meer",
      "platz": "g1",
      "text": "Meerwasser enthält Chlorsodium."
     },
     {
      "id": "kohle",
      "platz": "g2",
      "text": "Mit der Wärme der Meerkohle zieht Nemo daraus das Sodium."
     },
     {
      "id": "merkur",
      "platz": "g3",
      "text": "Mit Merkur vermischt, bildet das Sodium ein Amalgam."
     },
     {
      "id": "bunsen",
      "platz": "g4",
      "text": "Das Amalgam ersetzt das Zink in den Bunsen-Elementen."
     },
     {
      "id": "kraft",
      "platz": "g5",
      "text": "Die Elektrizität gibt dem Nautilus Wärme, Licht und Bewegung."
     },
     {
      "id": "zink",
      "platz": null,
      "text": "Zink aus den Minen auf dem Meeresgrund."
     },
     {
      "id": "saeule",
      "platz": null,
      "text": "Das Sodium mit den Säulen selbst herstellen."
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Nemo entleiht nichts von den Metallen der Erde, und mit den Säulen würde er mehr verbrauchen, als er gewinnt."
    ]
   }
  ],
  "aufloesung": "„Dem Meer verdanke ich alles“, sagt Nemo. „Es verschafft die Elektrizität, und diese gibt dem Nautilus Wärme, Licht, Bewegung, kurz sein Leben.“ – „Aber doch nicht die Luft?“ Die könnte er herstellen, doch er steigt ja nach Belieben an die Oberfläche. Immerhin treibt die Elektrizität gewaltige Pumpen, die Luft in besondere Behälter pressen. So kann er länger in der Tiefe bleiben. Nemo zeigt auf eine elektrische Uhr, in vierundzwanzig Stunden geteilt wie die italienischen Uhren: „Für mich gibt es weder Nacht noch Tag. Jetzt ist es zehn Uhr vormittags.“ Ein anderes Zifferblatt, durch einen Draht mit der Schraube des Logs verbunden, zeigt die Geschwindigkeit: fünfzehn Meilen in der Stunde. „Wir sind noch nicht fertig, Herr Arronax.“",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Bunsen-Element",
   "text": "Nemo ersetzt darin das Zink durch ein Amalgam aus Sodium und Merkur. Sachinfo†: Das Bunsen-Element ist eine galvanische Zelle, die Robert Bunsen 1841 entwickelte, mit Zink und Kohle; Sodium heißt heute Natrium, Merkur ist Quecksilber."
  },
  "bildLoesung": "bilder/kap03/k03_03b_elektrische-uhr.webp",
  "datei": "k03_l03.json"
 },
 {
  "id": "k03_l04",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 4,
  "titel": "Rundgang durch den Nautilus",
  "buch": "Bd. 1, Kap. 12 (zweiter Teil)",
  "bild": "bilder/kap03/k03_04_rundgang.webp",
  "szene": "Den Vorderteil kennt Arronax nun. Von der Mitte nach vorn folgen der Speisesaal, fünf Meter lang, die Bibliothek, fünf Meter, der große Salon, zehn Meter, Nemos Zimmer, fünf Meter, sein eigenes, zweieinhalb Meter, und bis zum Bug ein Luftbehälter von siebeneinhalb Metern. Wasserdichte Scheidewände trennen die Räume; springt ein Leck, bleibt der Rest sicher. Nun führt Nemo ihn durch die Gänge zur Mitte des Schiffs. Zwischen zwei Scheidewänden steigt eine eiserne Leiter in einem Schacht empor. „Sie endigt beim Boot.“ Ein leichtes, wasserdichtes Boot sitzt in einer Aushöhlung des Rumpfes; durch eine doppelte Öffnung steigt man hinein, löst die Bolzen und schießt zur Oberfläche. Zurück kommt nicht das Boot: Der Nautilus holt es, auf ein Telegramm durch einen elektrischen Draht. Dann geht es weiter nach hinten: vorbei an der Leiter zur Plattform, an der Kabine von Ned und Conseil, durch Küche und Badesaal, an der verschlossenen Tür der Mannschaft vorbei bis ins Maschinenzimmer.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Arronax rechnet den Vorderteil zusammen.",
    "frage": "Speisesaal 5 m, Bibliothek 5 m, Salon 10 m, Nemos Zimmer 5 m, Arronax’ Zimmer 2,5 m, Luftbehälter 7,5 m. Wie lang ist der Vorderteil?",
    "vorText": "5 + 5 + 10 + 5 + 2,5 + 7,5 =",
    "nachText": "m",
    "loesung": 35,
    "stellen": 2,
    "tipps": [
     "2,5 + 7,5 ergibt eine glatte Zahl."
    ],
    "notiz": "Der Vorderteil von der Mitte zum Bug (Kap. 12): Speisesaal 5 m, Bibliothek 5 m, Salon 10 m, Nemos Zimmer 5 m, Arronax’ Zimmer 2,5 m, Luftbehälter 7,5 m. Wasserdichte Scheidewände trennen die Abschnitte.\n\nNemos Rundgang nach hinten: von seinem Zimmer durch die Gänge zur Mitte, zum Schacht mit der Leiter zum Boot, vorbei an der Leiter zur Plattform, zur Kabine von Ned und Conseil, in die Küche, in den Badesaal daneben. Die Tür zum Posten der Mannschaft bleibt verschlossen. Dahinter liegt das Maschinenzimmer."
   },
   {
    "mechanik": "kurs",
    "aufgabe": "Folge Nemo auf dem Rundgang: Ziehe den Weg von 1 bis 7 durch die Wegpunkte. Durch die Scheidewände kommt man nur an den Türen; die Tür der Mannschaft bleibt verschlossen.",
    "breite": 7,
    "hoehe": 13,
    "wegpunkte": [
     {
      "x": 1,
      "y": 0,
      "name": "Nemos Zimmer"
     },
     {
      "x": 3,
      "y": 7,
      "name": "Schacht zum Boot"
     },
     {
      "x": 1,
      "y": 8,
      "name": "Leiter zur Plattform"
     },
     {
      "x": 2,
      "y": 10,
      "name": "Kabine von Ned und Conseil"
     },
     {
      "x": 4,
      "y": 10,
      "name": "Küche"
     },
     {
      "x": 6,
      "y": 10,
      "name": "Badesaal"
     },
     {
      "x": 3,
      "y": 12,
      "name": "Maschinenzimmer"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 1,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 1,
      "y": 1,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 2,
      "y": 1,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 3,
      "y": 1,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 4,
      "y": 1,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 6,
      "y": 1,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 0,
      "y": 4,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 2,
      "y": 4,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 3,
      "y": 4,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 5,
      "y": 4,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 6,
      "y": 4,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 0,
      "y": 6,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 1,
      "y": 6,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 2,
      "y": 6,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 3,
      "y": 6,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 4,
      "y": 6,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 6,
      "y": 6,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 1,
      "y": 9,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 2,
      "y": 9,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 3,
      "y": 9,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 4,
      "y": 9,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 5,
      "y": 9,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 6,
      "y": 9,
      "kurz": "▬",
      "name": "wasserdichte Scheidewand"
     },
     {
      "x": 0,
      "y": 11,
      "kurz": "M",
      "name": "Mannschaftsposten (Tür verschlossen)"
     },
     {
      "x": 1,
      "y": 11,
      "kurz": "M",
      "name": "Mannschaftsposten (Tür verschlossen)"
     },
     {
      "x": 2,
      "y": 11,
      "kurz": "M",
      "name": "Mannschaftsposten (Tür verschlossen)"
     },
     {
      "x": 3,
      "y": 11,
      "kurz": "M",
      "name": "Mannschaftsposten (Tür verschlossen)"
     },
     {
      "x": 4,
      "y": 11,
      "kurz": "M",
      "name": "Mannschaftsposten (Tür verschlossen)"
     },
     {
      "x": 5,
      "y": 11,
      "kurz": "M",
      "name": "Mannschaftsposten (Tür verschlossen)"
     }
    ],
    "zuglimitPuffer": 6,
    "rasterHinweis": "† Grundriss vereinfacht; das Buch nennt nur Reihenfolge und Längen der Räume.",
    "tipps": [
     "† Suche in jeder Scheidewand die Lücke. Am Mannschaftsposten führt nur der Gang am Rand vorbei."
    ],
    "minZuege": 38
   }
  ],
  "aufloesung": "In der Küche verrichtet die Elektrizität alles Kochen; sie heizt auch Destillierapparate, die durch Verdunstung vortreffliches Trinkwasser liefern. Im Badesaal spenden Hähne kaltes und warmes Wasser. Hinter der verschlossenen Tür der Mannschaft und einer vierten Scheidewand liegt das Maschinenzimmer, zwanzig Meter lang. Ein eigentümlicher Geruch: etwas Gas aus dem Sodium, die Luft wird täglich erneuert. „Ich verwende Bunsen'sche Elemente, wenige, aber stark und groß.“ Riesige Elektromagnete treiben Hebel und Räder, die die Welle der Schraube drehen. Die Schraube hat sechs Meter Durchmesser und macht bis zu hundertzwanzig Umdrehungen in der Sekunde: „Eine Geschwindigkeit von fünfzig Meilen in der Stunde.“ Wie man in die Tiefe kommt und wieder hinauf? „Kommen Sie in den Salon. Da sollen Sie alles vernehmen, was Sie wissen dürfen.“",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Wasserdichte Scheidewand",
   "text": "Wände mit hermetischem Verschluss teilen den Nautilus in Abschnitte; „im Fall ein Leck sich ergab“, bleibt der Rest trocken. Sachinfo†: Solche Schotten sind bis heute Pflicht im Schiffbau."
  },
  "bildLoesung": "bilder/kap03/k03_04b_maschinenzimmer.webp",
  "datei": "k03_l04.json"
 },
 {
  "id": "k03_l05",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 5,
  "titel": "Wie der Nautilus taucht",
  "buch": "Bd. 1, Kap. 13 (erster Teil)",
  "bild": "bilder/kap03/k03_05_wie-der-nautilus-taucht.webp",
  "szene": "Auf einem Diwan im Salon, die Zigarre im Mund, legt Nemo Grundriss, Durchschnitt und Aufriss des Nautilus vor. Das Boot ist ein langer Zylinder mit zugespitzten Enden, siebzig Meter lang, acht Meter breit. Ganz untergetaucht verdrängt es fünfzehnhundert Kubikmeter Wasser, also fünfzehnhundert Tonnen. Nemo hat es so gebaut, dass es im Gleichgewicht nur mit einem Zehntel aus dem Wasser ragt. Zwei Rümpfe aus Stahlplatten, durch eiserne Klammern in T-Form verbunden, halten wie ein Block. Für das Zehntel gibt es Wasserbehälter im Vorderteil: Er dreht die Hähne, sie füllen sich, und das Schiff sinkt bis zum Meeresspiegel. Arronax wendet ein: Tiefer unten drückt das Wasser; je dreißig Fuß kommt eine Atmosphäre hinzu, etwa ein Kilogramm auf den Quadratzentimeter. Nemo erklärt: Ergänzungsbehälter von hundert Tonnen bringen ihn in Tiefen von fünfzehnhundert bis zweitausend Metern, und die Pumpen sind stark genug, sie gegen den Druck zu leeren. Gelenkt wird mit einem Steuerruder am Hintersteven und mit zwei geneigten Flächen an den Seiten. Hemmt er die Schraube, treibt ihn das Wasser senkrecht empor wie einen Ballon.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Wie viel Wasser braucht der Nautilus zum Untertauchen?",
    "frage": "Ganz untergetaucht verdrängt er 1500 Tonnen. Aufgetaucht ragt ein Zehntel heraus. Wie viele Tonnen Wasser müssen die Behälter fassen, damit er ganz untertaucht?",
    "vorText": "1500 t : 10 =",
    "nachText": "t (gerundet)",
    "loesung": 150,
    "stellen": 3,
    "tipps": [
     "Ein Zehntel: durch 10 teilen."
    ],
    "notiz": "Nemos Zahlen (Kap. 13): Ganz untergetaucht verdrängt der Nautilus 1500 Tonnen; aufgetaucht ragt er mit einem Zehntel heraus. Je dreißig Fuß Wasser kommt eine Atmosphäre Druck hinzu; in tausend Metern Tiefe sind es hundert Atmosphären.\n\nSo lenkt Nemo: Nach rechts und links schwenkt er mit dem Steuerruder am Hintersteven (Rad und Taue). Mit zwei geneigten Flächen an den Seiten fährt er schräg abwärts oder aufwärts; stehen sie parallel zum Boot, fährt es waagerecht. Füllt er die Wasserbehälter, sinkt das Schiff bis zum Meeresspiegel; mit den Ergänzungsbehältern gelangt er in 1500 bis 2000 m Tiefe; pumpt er sie leer, ragt wieder ein Zehntel hervor. Hemmt er die Schraube, treibt ihn das Wasser senkrecht empor wie einen Ballon."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Arronax’ Einwand: der Druck der Tiefe.",
    "frage": "Je dreißig Fuß, also rund zehn Meter Wasser, kommt eine Atmosphäre Druck hinzu. Wie viele Atmosphären drücken in tausend Metern Tiefe?",
    "vorText": "1000 m : 10 m =",
    "nachText": "Atmosphären",
    "loesung": 100,
    "stellen": 3,
    "tipps": [
     "Wie oft passen zehn Meter in tausend?"
    ]
   },
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Am Steuerstand: Wische jedes Manöver zu der Vorrichtung, die es bewirkt – oder tippe das Fach an.",
    "tempo": 2.5,
    "faecher": [
     {
      "id": "ruder",
      "name": "Steuerruder",
      "symbol": "⎈",
      "richtung": "links"
     },
     {
      "id": "flaechen",
      "name": "geneigte Seitenflächen",
      "symbol": "⟋",
      "richtung": "rechts"
     },
     {
      "id": "behaelter",
      "name": "Wasserbehälter",
      "symbol": "▤",
      "richtung": "unten"
     },
     {
      "id": "schraube",
      "name": "Schraube hemmen",
      "symbol": "✋",
      "richtung": "oben"
     }
    ],
    "karten": [
     {
      "text": "Nach rechts schwenken",
      "fach": "ruder"
     },
     {
      "text": "Nach links schwenken",
      "fach": "ruder"
     },
     {
      "text": "Schräg abwärts gleiten",
      "fach": "flaechen"
     },
     {
      "text": "Schräg aufwärts steigen",
      "fach": "flaechen"
     },
     {
      "text": "Flächen parallel: waagerecht fahren",
      "fach": "flaechen"
     },
     {
      "text": "Bis zum Meeresspiegel sinken",
      "fach": "behaelter"
     },
     {
      "text": "In 1500 bis 2000 m Tiefe gelangen",
      "fach": "behaelter"
     },
     {
      "text": "Leer gepumpt: ein Zehntel ragt hervor",
      "fach": "behaelter"
     },
     {
      "text": "Rasch senkrecht emporsteigen wie ein Ballon",
      "fach": "schraube"
     }
    ],
    "tipps": [
     "† Rechts und links: Ruder. Schräg: Flächen. Sinken und Steigen durch Gewicht: Behälter. Senkrecht wie ein Ballon: Schraube anhalten."
    ]
   }
  ],
  "aufloesung": "Doch wie sieht der Steuerer im dunklen Wasser? Er sitzt in einem Gehäuse, das oben auf dem Rumpf vorspringt, mit linsenförmigen Gläsern, in der Mitte einundzwanzig Zentimeter dick. Dahinter steht ein elektrischer Reflektor, der das Meer eine halbe Meile weit erleuchtet. „Bravo, dreimal Bravo! Jetzt ist mir die Phosphoreszenz des vermeintlichen Narwals erklärlich.“ Der Stoß gegen die Scotia war reiner Zufall. Und der Abraham Lincoln? „Ich wurde angegriffen und musste mich verteidigen. Ich habe die Fregatte nur außerstande gesetzt, mir zu schaden.“ Mit wahrer Rührung spricht Nemo von seinem Schiff: Kein Leck, kein Sturm, kein Kohlenmangel ist zu fürchten. „Ich liebe ihn wie mein Fleisch und Blut!“",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Atmosphäre (Druck)",
   "text": "Nach dem Buch drückt je dreißig Fuß Wasser eine Atmosphäre mehr, etwa ein Kilogramm auf den Quadratzentimeter; in tausend Metern Tiefe sind es hundert Atmosphären. Sachinfo†: In Meerwasser kommt etwa alle zehn Meter ein bar hinzu."
  },
  "bildLoesung": "bilder/kap03/k03_05b_steuergehaeuse.webp",
  "datei": "k03_l05.json"
 },
 {
  "id": "k03_l06",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 6,
  "titel": "Kapitän, Erbauer und Ingenieur",
  "buch": "Bd. 1, Kap. 13 (zweiter Teil)",
  "bild": "bilder/kap03/k03_06_kapitaen-erbauer-ingenieur.webp",
  "szene": "„Wenn der Ingenieur mehr Vertrauen in das Schiff setzt als der Erbauer, und der Erbauer mehr als der Kapitän“, sagt Nemo, „dann begreifen Sie mein Vertrauen. Ich bin Kapitän, Erbauer und Ingenieur in einer Person.“ – „Sie sind also Ingenieur?“ – „Ich habe in London, Paris und New York studiert, als ich noch auf dem Festland wohnte.“ Doch wie konnte er ein solches Schiff im Stillen bauen? Jedes Stück, erklärt Nemo, hat er von einem anderen Ort bezogen, unter falscher Angabe des Zwecks. Den Kiel schmiedete man in Creuzot, die Welle der Schraube lieferten Pen & Cie. in London, die Platten des Rumpfes Leard in Liverpool, die Schraube Scott in Glasgow. Die Behälter baute Cail & Cie. in Paris, die Maschine Krupp in Preußen, den Schnabel Motala in Schweden, die Instrumente die Gebrüder Hart in New York. Jeder Lieferant erhielt die Pläne unter einem anderen Namen. Zusammengesetzt wurde alles in Werkstätten auf einer einsamen Insel im Ozean, mit seinen Gefährten. Danach zerstörte das Feuer jede Spur.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "blitzbild",
    "aufgabe": "Nemos Lieferliste ist kurz zu sehen. Merke dir, woher jedes Bauteil kam.",
    "merkText": "Präge dir die Lieferliste ein.",
    "kartenWort": "Bauteil",
    "frageText": "Aus welchem Land kam es?",
    "steckbriefe": [
     {
      "titel": "Frankreich",
      "faecher": [
       "fr"
      ]
     },
     {
      "titel": "Großbritannien",
      "faecher": [
       "gb"
      ]
     },
     {
      "titel": "Preußen und Schweden",
      "faecher": [
       "ps"
      ]
     },
     {
      "titel": "Amerika",
      "faecher": [
       "am"
      ]
     }
    ],
    "faecher": [
     {
      "id": "fr",
      "name": "Frankreich"
     },
     {
      "id": "gb",
      "name": "Großbritannien"
     },
     {
      "id": "ps",
      "name": "Preußen und Schweden"
     },
     {
      "id": "am",
      "name": "Amerika"
     },
     {
      "id": "keiner",
      "name": "nennt Nemo nicht"
     }
    ],
    "karten": [
     {
      "text": "der Kiel",
      "fach": "fr"
     },
     {
      "text": "die Behälter",
      "fach": "fr"
     },
     {
      "text": "die Welle der Schraube",
      "fach": "gb"
     },
     {
      "text": "die Platten des Rumpfes",
      "fach": "gb"
     },
     {
      "text": "die Schraube",
      "fach": "gb"
     },
     {
      "text": "die Maschine",
      "fach": "ps"
     },
     {
      "text": "der Schnabel",
      "fach": "ps"
     },
     {
      "text": "die Instrumente",
      "fach": "am"
     },
     {
      "text": "das Boot",
      "fach": "keiner",
      "distraktor": true
     },
     {
      "text": "die Gemälde",
      "fach": "keiner",
      "distraktor": true
     }
    ],
    "durchgaenge": [
     4,
     6
    ],
    "anzeigeMs": 12000,
    "tipps": [
     "† Frankreich: Kiel und Behälter. Großbritannien: Welle, Platten, Schraube. Preußen und Schweden: Maschine und Schnabel. Amerika: Instrumente."
    ],
    "notiz": "Nemos Lieferliste (Kap. 13): Kiel aus Creuzot, Behälter von Cail & Cie. in Paris (Frankreich). Welle der Schraube von Pen & Cie. in London, Platten des Rumpfes von Leard in Liverpool, Schraube von Scott in Glasgow (Großbritannien). Maschine von Krupp in Preußen, Schnabel aus Motala in Schweden. Instrumente von den Gebrüdern Hart in New York (Amerika). Woher Boot und Gemälde stammen, sagt Nemo nicht.\n\nEin eisernes Schiff kostet 1125 Francs je Tonne; der Nautilus wiegt 1500 Tonnen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "„Ein eisernes Schiff kostet elfhundertfünfundzwanzig Francs die Tonne.“",
    "frage": "Der Nautilus wiegt 1500 Tonnen. Was kostet er ohne Einrichtung?",
    "vorText": "1125 Fr. × 1500 =",
    "nachText": "Francs",
    "loesung": 1687500,
    "stellen": 7,
    "tipps": [
     "1125 × 1000 = 1.125.000, dazu die Hälfte davon."
    ]
   }
  ],
  "aufloesung": "Mit Einrichtung kostet der Nautilus zwei Millionen, mit den Kunstwerken und Sammlungen vier bis fünf Millionen. „Noch eine Frage, die letzte: Sie sind also reich?“ – „Unendlich reich, mein Herr. Ich könnte, ohne mir wehzutun, die zehn Milliarden Schulden Frankreichs übernehmen!“ Arronax blickt den seltsamen Mann starr an. Macht er sich über seine Leichtgläubigkeit lustig? Die Zukunft wird es ihn lehren.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "gegenstand": "Grundriss des Nautilus",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Creuzot",
   "text": "Dort ließ Nemo den Kiel des Nautilus schmieden. Sachinfo†: heute Le Creusot in Burgund, im 19. Jahrhundert Sitz großer Eisen- und Stahlwerke."
  },
  "bildLoesung": "bilder/kap03/k03_06b_unendlich-reich.webp",
  "datei": "k03_l06.json"
 },
 {
  "id": "k03_l07",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 7,
  "titel": "Der schwarze Strom",
  "buch": "Bd. 1, Kap. 14 (erster Teil)",
  "bild": "bilder/kap03/k03_07_der-schwarze-strom.webp",
  "szene": "„Es ist drei Viertel auf zwölf. Ich will zur Oberfläche aufsteigen.“ Die Pumpen treiben das Wasser aus den Behältern, der Zeiger des Manometers fällt und steht still. Arronax steigt die Leiter hinauf auf die Plattform. Sie ragt nur achtzig Zentimeter aus dem Wasser. Der Nautilus gleicht einer langen Zigarre; seine Eisenplatten liegen wie Dachziegel übereinander, wie der Schuppenpanzer großer Reptilien. Kein Wunder, dass man ihn für ein Seetier hielt. In der Mitte wölbt sich das halb eingelassene Boot, vorn und hinten stehen zwei Gehäuse mit dicken Linsengläsern. Das Meer ist prachtvoll, kein Schiff, keine Insel in Sicht. Nemo misst mit dem Sextanten die Höhe der Sonne, so ruhig, als wäre seine Hand aus Marmor. „Zwölf Uhr mittags.“ Im Salon berechnet er die Länge: Sie sind etwa dreihundert Meilen vor der Küste Japans. „Heute ist der 8. November. Unsere unterseeische Forschungsreise beginnt.“ Arronax bleibt mit der Seekarte allein. An dieser Stelle fließt einer der großen Ströme des Meeres: der Schwarze Fluss, den die Japaner Kuro-Scivo nennen.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Verfolge den Schwarzen Fluss auf der Seekarte, wie Arronax es mit dem Finger tut: Ziehe den Strom von 1 bis 5 durch die Wegpunkte, ohne über Land zu fahren.",
    "breite": 7,
    "hoehe": 11,
    "wegpunkte": [
     {
      "x": 0,
      "y": 8,
      "name": "Bengalischer Golf"
     },
     {
      "x": 1,
      "y": 10,
      "name": "Enge von Malakka"
     },
     {
      "x": 3,
      "y": 7,
      "name": "Küste Asiens"
     },
     {
      "x": 4,
      "y": 5,
      "name": "Nautilus vor Japan"
     },
     {
      "x": 6,
      "y": 1,
      "name": "Aleuten"
     }
    ],
    "sperren": [
     {
      "x": 1,
      "y": 7,
      "kurz": "M",
      "name": "Malaiische Halbinsel"
     },
     {
      "x": 1,
      "y": 8,
      "kurz": "M",
      "name": "Malaiische Halbinsel"
     },
     {
      "x": 1,
      "y": 9,
      "kurz": "M",
      "name": "Malaiische Halbinsel"
     },
     {
      "x": 2,
      "y": 6,
      "kurz": "A",
      "name": "Festland Asien"
     },
     {
      "x": 2,
      "y": 5,
      "kurz": "A",
      "name": "Festland Asien"
     },
     {
      "x": 2,
      "y": 4,
      "kurz": "A",
      "name": "Festland Asien"
     },
     {
      "x": 3,
      "y": 4,
      "kurz": "A",
      "name": "Festland Asien"
     },
     {
      "x": 3,
      "y": 3,
      "kurz": "A",
      "name": "Festland Asien"
     },
     {
      "x": 3,
      "y": 2,
      "kurz": "A",
      "name": "Festland Asien"
     },
     {
      "x": 4,
      "y": 3,
      "kurz": "J",
      "name": "Japan"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "J",
      "name": "Japan"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Seekarte vereinfacht (ein Feld etwa 13 Längen- und 5 Breitengrade).",
    "tipps": [
     "† Um die Malaiische Halbinsel geht es unten herum durch die Enge, dann an der Küste entlang nach Norden."
    ],
    "minZuege": 17,
    "notiz": "Der Schwarze Fluss (Kap. 14): Er kommt vom Bengalischen Golf, zieht durch die Enge von Malakka, läuft längs der Küste Asiens, an der Stelle vorbei, wo der Nautilus etwa dreihundert Meilen vor Japan liegt, und dann im Norden des Stillen Ozeans in runder Krümmung bis zu den Aleuten."
   }
  ],
  "aufloesung": "Allein am Kartentisch denkt Arronax an den Kommandanten. Welcher Nation gehört der Mann an, der sich keiner zuzugehören rühmt? Woher sein Hass auf die menschliche Gesellschaft? Ein verkannter Gelehrter, ein moderner Galilei? Nemo hat ihn kalt, aber gastlich aufgenommen. Nur ergriff er nie die Hand, die Arronax ihm reichte. Der Kuro-Scivo kommt vom Bengalischen Golf, wo ihn die tropische Sonne wärmt, und trägt Stämme von Kampferbäumen mit sich. Mit dem reinen Indigo seiner warmen Wasser sticht er vom Ozean ab. Mit diesem Strom wird der Nautilus fahren. Da erscheinen Ned Land und Conseil an der Tür des Salons.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Kuro-Scivo",
   "text": "Der Schwarze Fluss, ein warmer Meeresstrom; das Buch lässt ihn vom Bengalischen Golf durch die Enge von Malakka bis zu den Aleuten laufen. Sachinfo†: Heute heißt er Kuroshio. Er entsteht östlich der Philippinen und fließt an Japan vorbei nach Nordosten; mit dem Indischen Ozean ist er nicht verbunden."
  },
  "bildLoesung": "bilder/kap03/k03_07b_seekarte.webp",
  "datei": "k03_l07.json"
 },
 {
  "id": "k03_l08",
  "kapitel": 3,
  "kapitelTitel": "Das Wunderschiff",
  "level": 8,
  "titel": "Vor den Fenstern",
  "buch": "Bd. 1, Kap. 14 (zweiter Teil)",
  "bild": "bilder/kap03/k03_08_vor-den-fenstern.webp",
  "szene": "„Wo sind wir?“, ruft Ned. „Im Museum zu Quebec?“ – „Eher im Hôtel Sommerard“, meint Conseil. „Weder noch“, sagt Arronax, „an Bord des Nautilus, fünfzig Meter unter dem Meer.“ Conseil beugt sich schon über die Glaskästen und murmelt Klassen und Familien. Ned will wissen, wie viele Mann an Bord sind. Arronax weiß es nicht und rät ihm, den Gedanken an Flucht aufzugeben: Dieses Schiff ist ein Meisterwerk. „Man sieht ja nichts in diesem eisernen Gefängnis!“, ruft Ned. Da wird es plötzlich stockfinster. Die Wandfüllungen gleiten zur Seite, und durch zwei längliche Fenster strahlt das elektrisch erleuchtete Meer herein. Nur zwei Glasplatten trennen sie vom Ozean: kein erleuchtetes Wasser, sondern flüssiges Licht. „Aber die Fische?“, fragt Ned. „Ich sehe keine Fische!“ – „Sie kennen sie ja nicht“, sagt Conseil. Ned teilt die Fische in solche, die man isst, und solche, die man nicht isst. Conseil dagegen erklärt ihm geduldig die Knochenfische und die Knorpelfische mit ihren Ordnungen, und Ned gibt zu jedem Beispiel sein Urteil ab.",
  "sternzeit": 60,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Conseil ordnet: Wische jeden Fisch zu seiner Abteilung – oder tippe das Fach an.",
    "tempo": 2.5,
    "faecher": [
     {
      "id": "knochen",
      "name": "Knochenfische",
      "symbol": "🦴",
      "richtung": "links"
     },
     {
      "id": "knorpel",
      "name": "Knorpelfische",
      "symbol": "◌",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Barsch",
      "fach": "knochen"
     },
     {
      "text": "Karpfen",
      "fach": "knochen"
     },
     {
      "text": "Hecht",
      "fach": "knochen"
     },
     {
      "text": "Butte",
      "fach": "knochen"
     },
     {
      "text": "Meerzunge",
      "fach": "knochen"
     },
     {
      "text": "Aal",
      "fach": "knochen"
     },
     {
      "text": "Seepferd",
      "fach": "knochen"
     },
     {
      "text": "Mondfisch",
      "fach": "knochen"
     },
     {
      "text": "Lamprete",
      "fach": "knorpel"
     },
     {
      "text": "Rochen",
      "fach": "knorpel"
     },
     {
      "text": "Hai",
      "fach": "knorpel"
     },
     {
      "text": "Stör",
      "fach": "knorpel"
     }
    ],
    "tipps": [
     "† Zu den Knorpelfischen zählt Conseil nur vier Beispiele: Lamprete, Rochen, Hai und Stör."
    ],
    "notiz": "Conseils Einteilung (Kap. 14): Knochenfische (Rückgrat aus knochigen Wirbeln) in sechs Ordnungen, z. B. Barsch; Karpfen und Hecht; Butten, Plattfische, Meerzungen; Aal; Seepferd; Mondfisch. Knorpelfische in drei Ordnungen: Lampreten; Rochen und Hai; Stör.\n\nNeds Urteile: Barsch „schmeckt ziemlich gut“. Karpfen und Hecht: „Pfui, Süßwasserfische!“ Butten und Meerzungen: „Vortrefflich!“ Aal: „Mittelmäßig!“ Seepferd: „Nicht gut!“ Mondfisch: „Schande für eine Pfanne!“ Lampreten: „Die sind zu schätzen.“ Stör: „Das Beste bis zuletzt aufgehoben.“"
   },
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Ned urteilt: Wische jeden Fisch zu Neds Urteil über ihn.",
    "tempo": 2.5,
    "faecher": [
     {
      "id": "gut",
      "name": "schmeckt",
      "symbol": "😋",
      "richtung": "links"
     },
     {
      "id": "mittel",
      "name": "mittelmäßig",
      "symbol": "😐",
      "richtung": "unten"
     },
     {
      "id": "pfui",
      "name": "pfui",
      "symbol": "🤢",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Barsch",
      "fach": "gut"
     },
     {
      "text": "Butte",
      "fach": "gut"
     },
     {
      "text": "Meerzunge",
      "fach": "gut"
     },
     {
      "text": "Lamprete",
      "fach": "gut"
     },
     {
      "text": "Stör",
      "fach": "gut"
     },
     {
      "text": "Aal",
      "fach": "mittel"
     },
     {
      "text": "Karpfen",
      "fach": "pfui"
     },
     {
      "text": "Seepferd",
      "fach": "pfui"
     },
     {
      "text": "Mondfisch",
      "fach": "pfui"
     }
    ],
    "tipps": [
     "† Süßwasserfische mag Ned nicht. Den Stör hebt er sich als das Beste auf, der Aal ist ihm nur mittelmäßig."
    ]
   }
  ],
  "aufloesung": "„Nennen Sie sie doch beim Namen!“, sagt Ned. „Das verstehe ich nicht“, gesteht Conseil, „das ist Sache meines Herrn.“ Conseil ordnet, kann aber einen Thunfisch nicht von einem Bonito unterscheiden; Ned kennt alle beim Namen. „Ein chinesischer Hornfisch!“ Zusammen hätten die beiden einen ausgezeichneten Naturforscher abgegeben. Zwei Stunden lang begleitet ein ganzes Heer von Meerestieren den Nautilus, angelockt vom elektrischen Licht, „frei wie die Vögel in der Luft“. Dann wird es hell im Salon, die eisernen Tafeln schieben sich zurück. Kompass Nord-Nord-Ost, fünf Atmosphären, also fünfzig Meter Tiefe, fünfzehn Meilen in der Stunde. Nemo erscheint nicht mehr. Arronax isst in seinem Zimmer Suppe von der Karettschildkröte, liest, schreibt und schläft auf seinem Seegraslager ein, während der Nautilus durch den Schwarzen Fluss fährt.",
  "belohnung": {
   "ep": 150,
   "perlen": 20,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Knorpelfische",
   "text": "Conseil zählt Lampreten, Rochen, Haie und Störe dazu. Sachinfo†: Heute gelten Haie und Rochen als Knorpelfische; Neunaugen (Lampreten) gehören zu den kieferlosen Rundmäulern, und der Stör ist ein Knochenfisch mit weitgehend knorpeligem Skelett."
  },
  "bildLoesung": "bilder/kap03/k03_08b_hornfische.webp",
  "datei": "k03_l08.json"
 },
 {
  "id": "k04_l01",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 1,
  "titel": "„Nautron respoc lorni virch“",
  "buch": "Bd. 1, Kap. 15 (erster Teil)",
  "bild": "bilder/kap04/k04_01_nautron-respoc.webp",
  "szene": "Am 9. November erwacht Arronax erst nach zwölf Stunden Schlaf. Er zieht seine Kleider aus Byssus an, den glänzenden, seidenartigen Fasern, mit denen sich eine Muschel des Mittelmeers an die Felsen heftet. Der Salon ist leer. Kapitän Nemo lässt sich nicht sehen, den ganzen Tag nicht, auch nicht am nächsten. Die Fensterläden bleiben geschlossen. Ist der seltsame Mann krank? Will er seine Absicht ändern? Doch es fehlt den dreien an nichts, und Nemo hält sich an ihren Vertrag. Am 10. November beginnt Arronax sein Tagebuch, auf Papier aus Seegras. Am 11. November verrät ihm frische Luft, dass der Nautilus aufgetaucht ist. Um sechs Uhr steigt er auf die Plattform. Die Sonne zerstreut den Nebel, das Meer gerät in Flammen wie ein Lauffeuer. Da kommt jemand die Treppe herauf: nicht Nemo, sondern sein Lieutenant. Er sucht mit dem Fernrohr den Horizont ab, tritt an die Luke und spricht einen Satz, den Arronax sich Silbe für Silbe merkt. Jeden Morgen derselbe Mann, derselbe Satz.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "abfolge",
    "aufgabe": "Jeden Morgen spricht der Lieutenant denselben Satz. Merke ihn dir Silbe für Silbe wie Arronax.",
    "wort": "Wörter",
    "bewegungen": [
     "Nautron",
     "respoc",
     "lorni",
     "virch"
    ],
    "runden": [
     2,
     3,
     4
    ],
    "anzeigeMs": 1200,
    "tipps": [
     "† Der Satz lautet: Nautron respoc lorni virch."
    ],
    "notiz": "Arronax’ Tage (Kap. 15): Am 9. November erwacht er spät; der Salon ist leer, Nemo erscheint den ganzen Tag nicht. Am 10. November beginnt er sein Tagebuch auf Papier aus Seegras. Am 11. November steigt er zum ersten Mal morgens auf die Plattform; der Lieutenant spricht den Satz „Nautron respoc lorni virch“. Fünf Tage geht es so. Am 16. November findet er einen Brief auf seinem Tisch. Am 17. November liegt der Nautilus still, und Nemo erwartet ihn im Salon."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Arronax’ Tagebuch: Lege jedes Ereignis auf seinen Tag.",
    "plaetze": [
     {
      "id": "d9",
      "label": "9. Nov."
     },
     {
      "id": "d10",
      "label": "10. Nov."
     },
     {
      "id": "d11",
      "label": "11. Nov."
     },
     {
      "id": "d16",
      "label": "16. Nov."
     },
     {
      "id": "d17",
      "label": "17. Nov."
     }
    ],
    "karten": [
     {
      "id": "a",
      "platz": "d9",
      "text": "Der Salon ist leer, Nemo erscheint nicht."
     },
     {
      "id": "b",
      "platz": "d10",
      "text": "Arronax beginnt sein Tagebuch auf Seegraspapier."
     },
     {
      "id": "c",
      "platz": "d11",
      "text": "Der Lieutenant spricht zum ersten Mal seinen Satz."
     },
     {
      "id": "d",
      "platz": "d16",
      "text": "Ein Brief liegt auf Arronax’ Tisch."
     },
     {
      "id": "e",
      "platz": "d17",
      "text": "Der Nautilus liegt still, Nemo wartet im Salon."
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Der Brief kommt am Abend vor dem Ausflug, das Tagebuch beginnt am zweiten Tag."
    ]
   }
  ],
  "aufloesung": "Was der Satz bedeutet, kann Arronax nicht sagen. Fünf Tage vergehen so. Am 16. November findet er auf seinem Tisch ein Billett, in freier, klarer, etwas gotischer Schrift, die an deutsche Schrift erinnert: „Der Kapitän Nemo ladet den Herrn Professor Arronax zu einer Jagdpartie ein, welche morgen früh in den Wäldern der Insel Crespo stattfinden soll.“ Seine Gefährten seien willkommen. „Eine Jagd!“, ruft Ned. „Da wird der Sonderling doch an Land gehen?“ Ned hofft auf frisches Wildbret, und auf festem Boden, meint er, werde man schon wissen, was zu tun sei.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Byssus",
   "text": "Die glänzenden, seidenartigen Fasern, mit denen sich eine im Mittelmeer häufige Muschel an die Felsen heftet. Früher machte man daraus Stoffe, Strümpfe und Handschuhe. Sachinfo†: Die Muschel ist die Edle Steckmuschel; aus ihren Fäden wurde die „Muschelseide“ gewebt."
  },
  "bildLoesung": "bilder/kap04/k04_01b_billett.webp",
  "datei": "k04_l01.json"
 },
 {
  "id": "k04_l02",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 2,
  "titel": "Eine briefliche Einladung",
  "buch": "Bd. 1, Kap. 15 (zweiter Teil)",
  "bild": "bilder/kap04/k04_02_eine-briefliche-einladung.webp",
  "szene": "Auf der Karte findet Arronax die Insel Crespo: ein Felsen mitten im nördlichen Stillen Ozean, 1801 von Kapitän Crespo entdeckt, auf alten spanischen Karten „Rocca de la Plata“, Silberfelsen. „Wenn Nemo an Land geht, wählt er wenigstens gänzlich verlassene Inseln.“ Am 17. November liegt der Nautilus völlig still. Nemo erwartet ihn im Salon und erwähnt seine achttägige Abwesenheit mit keinem Wort. Wie kann ein Mann, der mit der Erde gebrochen hat, Wälder auf einer Insel besitzen? „Meine Wälder brauchen weder Licht noch Wärme der Sonne. Es hausen dort weder Löwen noch Tiger noch sonst ein vierfüßiges Tier. Ich allein kenne sie. Es sind keine Landforsten, sondern unterseeische.“ Zu Fuß, sagt Nemo, und sogar trockenen Fußes. Arronax hält ihn für verrückt. Beim Frühstück erklärt Nemo: Der Taucher im Skaphander ist an die Pumpe gebunden, der Schlauch ist eine Kette. Arronax bringt Einwand auf Einwand vor: Die Luft verbraucht sich, ab fünfzehn Prozent Sauerstoff wird sie unbrauchbar. Auf dem Meeresgrund ist der Druck gewaltig. Und wie soll man in der Tiefe etwas sehen?",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Streiche Arronax’ Einwände: Lege jede Antwort Nemos auf den Einwand, den sie widerlegt.",
    "tafeln": [
     {
      "id": "pumpe",
      "name": "An die Pumpe gefesselt"
     },
     {
      "id": "luft",
      "name": "Die Luft verbraucht sich"
     },
     {
      "id": "druck",
      "name": "Der Druck auf dem Meeresgrund"
     },
     {
      "id": "licht",
      "name": "Dunkel in der Tiefe"
     }
    ],
    "karten": [
     {
      "text": "Ein Behälter aus dickem Blech, mit Tragriemen wie ein Tornister auf dem Rücken",
      "passt": [
       {
        "tafel": "pumpe",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Luft unter fünfzig Atmosphären, mit den Pumpen noch stärker gepresst: reicht neun bis zehn Stunden",
      "passt": [
       {
        "tafel": "luft",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Der Kopf steckt in einer Hohlkugel aus Kupfer, darin enden die Röhren",
      "passt": [
       {
        "tafel": "druck",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Rühmkorff-Apparat am Gürtel: eine Bunsen-Säule mit Sodium",
      "passt": [
       {
        "tafel": "licht",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Eine gläserne Serpentine mit einem Rest Kohlensäure leuchtet weißlich",
      "passt": [
       {
        "tafel": "licht",
        "art": "widerlegt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Tornister: frei von der Pumpe. Stark gepresste Luft: reicht lange. Kupferkugel: gegen den Druck. Lampe und Serpentine: Licht."
    ],
    "notiz": "Nemos Antworten (Kap. 15): Der Apparat Rouquayrol-Denayrouze ist ein Behälter aus dickem Blech, mit Tragriemen wie ein Tornister auf dem Rücken – kein Schlauch zur Pumpe. Darin ist die Luft unter fünfzig Atmosphären gepresst; mit den Pumpen des Nautilus presst Nemo sie noch stärker, sodass sie neun bis zehn Stunden reicht. Wegen des großen Drucks auf dem Meeresgrund steckt der Kopf in einer Hohlkugel aus Kupfer, in der die Atemröhren enden. Licht gibt der Rühmkorff-Apparat am Gürtel: eine Bunsen-Säule mit Sodium; ihre Elektrizität bringt eine gläserne Serpentine mit einem Rest Kohlensäure zum weißlichen Leuchten."
   }
  ],
  "aufloesung": "„Auf alle meine Einwendungen haben Sie so überwältigende Antworten, dass ich nicht mehr zu zweifeln wage.“ Bleibt die Büchse: Es ist eine Windbüchse, erklärt Nemo, denn Pulver kann er an Bord nicht herstellen; statt Pulver treibt Pressluft aus den Pumpen. Arronax streitet nicht weiter. „Wo Sie hingehen, gehe ich mit!“ Nemo führt ihn nach hinten. Im Vorbeigehen ruft Arronax Ned und Conseil aus ihrer Kabine. Neben dem Maschinenzimmer liegt eine kleine Zelle, in der sie die Kleidung für den Spaziergang anlegen sollen.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Apparat Rouquayrol-Denayrouze",
   "text": "Nach dem Buch von zwei Franzosen ersonnen, von Nemo verbessert: ein Luftbehälter auf dem Rücken statt eines Schlauchs zur Pumpe. Sachinfo†: Benoît Rouquayrol und Auguste Denayrouze stellten 1864 ein Tauchgerät mit Druckluftbehälter und Atemregler vor, einen frühen Vorläufer heutiger Atemregler."
  },
  "bildLoesung": "bilder/kap04/k04_02b_kleiderkammer.webp",
  "datei": "k04_l02.json"
 },
 {
  "id": "k04_l03",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 3,
  "titel": "Die Taucherkammer",
  "buch": "Bd. 1, Kap. 16 (erster Teil)",
  "bild": "bilder/kap04/k04_03_die-taucherkammer.webp",
  "szene": "Die Zelle ist Arsenal und Kleiderkammer des Nautilus. Ein Dutzend Taucheranzüge hängt an der Wand. Ned zeigt offenen Widerwillen: Unterseeische Wälder, kein frisches Fleisch! Er wird einen solchen Anzug niemals anziehen, es sei denn mit Gewalt. „Man wird Sie nicht nötigen, Meister Ned“, sagt Nemo. Conseil dagegen ist überall dabei, wo sein Herr hingeht. Zwei Männer der Besatzung helfen beim Anziehen: Hose und Weste aus Kautschuk, die großen Druck aushalten, die Füße in dichten Schuhen mit schweren Bleisohlen, auf der Brust Kupferplättchen als Panzer, an den Ärmeln geschmeidige Handschuhe. Nemo, ein Gefährte von herkulischer Gestalt, Conseil und Arronax sind bald fertig. Der Nautilus liegt in sechs Metern Tiefe fest. „Aber wie gelangen wir hinaus?“ – „Sie werden es gleich sehen.“ Nun fehlt nur noch die kupferne Kugel für den Kopf. Ned wünscht ihnen ironisch „Glück zur Jagd“.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wie kommt man hinaus? Ordne die Schritte vom Anziehen bis zum Meeresgrund. Eine Karte gehört erst zum Rückweg.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Draußen"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Anzug aus Kautschuk mit Bleisohlen anziehen"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Kopf in die Kugel, Helm auf das kupferne Halsband geschraubt"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Der Apparat Rouquayrol arbeitet, Arronax atmet leicht"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "In eine kleine Kammer geschoben, die Tür schließt sich, tiefes Dunkel"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Zischen: Wasser strömt ein, Kälte steigt von den Füßen zur Brust"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Eine Tür in der Seitenwand öffnet sich: Meeresgrund unter den Füßen"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Pumpen leeren die Kammer, das Wasser sinkt"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst muss die Kammer voll Wasser sein, bevor sich die äußere Tür öffnen kann."
    ],
    "notiz": "So steigen sie aus (Kap. 16): Anzug aus Kautschuk mit Bleisohlen anziehen. Kopf in die Kugel; der Helm wird auf das kupferne Halsband geschraubt. Sofort arbeitet der Apparat Rouquayrol, und Arronax atmet leicht. Man schiebt sie in eine kleine Kammer; eine Tür schließt sich über ihnen, tiefes Dunkel. Ein Zischen: Wasser strömt ein, Kälte steigt von den Füßen zur Brust. Dann öffnet sich eine zweite Tür in der Seitenwand, und sie stehen auf dem Meeresgrund. (Erst beim Rückweg leeren Pumpen die Kammer.)"
   }
  ],
  "aufloesung": "Dämmerlicht umgibt sie, unter den Füßen ist feiner Sand. Die Schwere der Kleidung spürt Arronax nicht mehr: Im Wasser verliert jeder Körper so viel Gewicht, wie das Wasser wiegt, das er verdrängt, das Gesetz des Archimedes. In der Kugel schlottert sein Kopf wie ein Mandelkern in der Schale. Dreißig Fuß tief ist es hell wie am Tag, auf hundert Meter erkennt er alles deutlich, dahinter verliert sich das Blau im Dunkel. Hinter ihm fällt das Wasser wie ein Vorhang zusammen und verwischt seine Fußstapfen. Der Nautilus bleibt wie eine lange Klippe zurück.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Gesetz des Archimedes",
   "text": "Im Wasser verliert ein Körper so viel Gewicht, wie das von ihm verdrängte Wasser wiegt; deshalb spürt Arronax die schwere Ausrüstung nicht mehr. Sachinfo†: Diese Kraft heißt Auftrieb."
  },
  "bildLoesung": "bilder/kap04/k04_03b_auf-dem-meeresgrund.webp",
  "datei": "k04_l03.json"
 },
 {
  "id": "k04_l04",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 4,
  "titel": "Spaziergang im Freien",
  "buch": "Bd. 1, Kap. 16 (zweiter Teil)",
  "bild": "bilder/kap04/k04_04_spaziergang-im-freien.webp",
  "szene": "Nemo schreitet voran, sein Gefährte folgt einige Schritte hinter Arronax und Conseil. Eine Viertelstunde gehen sie über feinen, heißen Sand, bestreut mit Muschelstaub. Dann tauchen Felsen auf, wie mit einem Teppich aus Pflanzentieren bedeckt. Es ist zehn Uhr vormittags. Die Sonnenstrahlen fallen schräg auf das Meer und brechen sich wie in einem Prisma: Blumen, Felsen, Muscheln und Polypen tragen am Rand die Farben des Regenbogens, eine kaleidoskopartige Mischung, grüngelb, orange, violett, indigo, hellblau. Korallen, pilzförmige Fongiten, Anemonen, Seesterne bedecken den Boden; über ihren Köpfen treiben Physalien mit ultramarinblauen Fäden und Medusen mit opal- und rosenfarbenen Schirmen. Dann folgt klebriger Schlamm aus Muscheln, danach eine Wiese aus Algen, so dicht wie gewebte Teppiche. Gegen Mittag erlischt das Farbenspiel; die Sonne steht senkrecht. Jeder Schritt hallt laut wider, denn das Wasser leitet den Schall viermal so schnell wie die Luft. Dann senkt sich der Boden steil.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "abfolge",
    "aufgabe": "Um zehn Uhr bricht sich das Licht wie in einem Prisma. Merke dir die Farben in ihrer Reihenfolge.",
    "wort": "Farben",
    "bewegungen": [
     "grüngelb",
     "orange",
     "violett",
     "indigo",
     "hellblau"
    ],
    "runden": [
     3,
     4,
     5
    ],
    "anzeigeMs": 1100,
    "tipps": [
     "† grüngelb, orange, violett, indigo, hellblau."
    ],
    "notiz": "Um zehn Uhr bricht sich das Licht wie in einem Prisma (Kap. 16); die Ränder leuchten in den Farben grüngelb, orange, violett, indigo, hellblau. Am Abhang erreichen sie hundert Meter Tiefe. Nach dem Buch kommt je dreißig Fuß, also rund zehn Meter, eine Atmosphäre hinzu."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Boden senkt sich steil. Sie erreichen hundert Meter Tiefe.",
    "frage": "Je zehn Meter Wasser kommt eine Atmosphäre Druck hinzu. Wie viele Atmosphären drücken auf den Anzug?",
    "vorText": "100 m : 10 m =",
    "nachText": "Atmosphären",
    "loesung": 10,
    "stellen": 2,
    "tipps": [
     "Wie oft passen zehn Meter in hundert?"
    ]
   }
  ],
  "aufloesung": "Zehn Atmosphären drücken auf den Anzug, doch Arronax spürt nur ein wenig Unbehagen in den Fingergelenken. Nach zwei Stunden ist er nicht im mindesten müde. In dreihundert Fuß Tiefe dringt das Sonnenlicht kaum noch herab, ein rötliches Dämmerlicht folgt. Die Lampen müssen noch nicht brennen. Da bleibt Nemo stehen, wartet auf Arronax und zeigt auf einige dunkle Massen, die nicht weit entfernt aus dem Schatten treten. Das ist der Wald der Insel Crespo.",
  "belohnung": {
   "ep": 100,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Schall unter Wasser",
   "text": "Nach dem Buch pflanzt sich der Schall im Wasser viermal so schnell fort wie in der Luft. Sachinfo†: In Meerwasser sind es etwa 1500 m in der Sekunde, in Luft etwa 340 m, also gut viermal so schnell."
  },
  "bildLoesung": "bilder/kap04/k04_04b_wald-am-abhang.webp",
  "datei": "k04_l04.json"
 },
 {
  "id": "k04_l05",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 5,
  "titel": "Der unterseeische Wald",
  "buch": "Bd. 1, Kap. 17 (erster Teil)",
  "bild": "bilder/kap04/k04_05_der-unterseeische-wald.webp",
  "szene": "Der Wald besteht aus großen, baumartigen Pflanzen. Keine wächst waagerecht oder rankt: Alle Stängel steigen senkrecht dem Meeresspiegel zu, die dünnsten Bänder stehen aufrecht, als wären sie aus Eisen. Schiebt Arronax sie auseinander, kehren sie sofort in ihre Lage zurück. Die Pflanzen haben keine Wurzeln; sie haften nur in einer dünnen Schicht am Boden und nehmen ihre Nahrung aus dem Wasser. Statt Blättern tragen sie Bänder mit schmalen Farbsäumen, rosa, karmin, grün, olivfarben, falb und braun. Blüten haben viele nicht. „Seltsames Element, wo das Tierreich Blüten treibt, das Pflanzenreich nicht!“ Ein paar Minuten lang verwechselt Arronax unwillkürlich Tierreich und Pflanzenreich, Pflanzentiere und Wasserpflanzen. Fauna und Flora stehen hier dicht nebeneinander. Zwischen den Büschen leben Hecken aus Pflanzentieren, und kleine Fische fliegen wie Kolibris von Zweig zu Zweig. Gegen ein Uhr gibt Nemo das Zeichen zur Rast.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Tier oder Pflanze? Arronax verwechselt sie selbst. Wische jede Karte ins richtige Reich – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "tier",
      "name": "Tierreich",
      "symbol": "🐚",
      "richtung": "links"
     },
     {
      "id": "pflanze",
      "name": "Pflanzenreich",
      "symbol": "🌿",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Korallen",
      "fach": "tier"
     },
     {
      "text": "Fongiten",
      "fach": "tier"
     },
     {
      "text": "Anemonen",
      "fach": "tier"
     },
     {
      "text": "Porpiten",
      "fach": "tier"
     },
     {
      "text": "Seesterne",
      "fach": "tier"
     },
     {
      "text": "Physalien",
      "fach": "tier"
     },
     {
      "text": "Medusen",
      "fach": "tier"
     },
     {
      "text": "Mückenfische",
      "fach": "tier"
     },
     {
      "text": "Algen",
      "fach": "pflanze"
     },
     {
      "text": "Fucus",
      "fach": "pflanze"
     },
     {
      "text": "Bänder mit Farbsaum",
      "fach": "pflanze"
     },
     {
      "text": "Meergräser",
      "fach": "pflanze"
     },
     {
      "text": "Schlingpflanzen",
      "fach": "pflanze"
     }
    ],
    "tipps": [
     "† Alles, was Polyp, Stern, Qualle oder Fisch ist, gehört zum Tierreich – auch wenn es wie eine Blume aussieht."
    ],
    "notiz": "Tierreich und Pflanzenreich (Kap. 16–17): Zu den Pflanzentieren und Tieren gehören Korallen, die pilzförmigen Fongiten, Anemonen, Porpiten, Seesterne, die Physalien mit ihren blauen Fäden, die Medusen mit ihren Schirmen und die Mückenfische, die wie Kolibris von Zweig zu Zweig fliegen. Zum Pflanzenreich gehören die Algen, der riesige Fucus, die Bänder mit Farbsaum statt Blättern, Meergräser und Schlingpflanzen."
   }
  ],
  "aufloesung": "Die vier strecken sich aus. Reden kann man in den Kupferkugeln nicht; Arronax nähert seinen Kopf dem Conseils und sieht dessen Augen vor Vergnügen glänzen. Hunger hat er nach vier Stunden nicht, wohl aber eine unwiderstehliche Lust zu schlafen, wie alle Taucher. Als er erwacht, steht die Sonne schon tief. Wenige Schritte entfernt starrt ihn eine riesige, einen Meter hohe Meeresspinne an. Nemos Gefährte streckt sie mit einem Schlag des Gewehrkolbens nieder. Arronax denkt an gefährlichere Tiere, gegen die ihn der Anzug nicht schützen würde. Doch Nemo setzt den Ausflug fort, tiefer hinab.",
  "belohnung": {
   "ep": 110,
   "perlen": 10,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Pflanzentiere",
   "text": "Tiere, die wie Pflanzen aussehen und festsitzen, z. B. Korallen und Anemonen; Arronax verwechselt sie im Wald kurz mit Wasserpflanzen. Sachinfo†: Die Algen des Buchs sind keine Landpflanzen; sie haben keine echten Wurzeln, nur Haftorgane."
  },
  "bildLoesung": "bilder/kap04/k04_05b_rast-im-wald.webp",
  "datei": "k04_l05.json"
 },
 {
  "id": "k04_l06",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 6,
  "titel": "Im Licht der Lampen",
  "buch": "Bd. 1, Kap. 17 (zweiter Teil)",
  "bild": "bilder/kap04/k04_06_im-licht-der-lampen.webp",
  "szene": "Gegen drei Uhr erreichen sie ein enges Tal zwischen steilen Wänden, etwa hundertfünfzig Meter tief, neunzig Meter tiefer, als die Natur bisher den Tauchern erlaubt zu haben schien. Es wird völlig dunkel, auf zehn Schritte ist nichts mehr zu erkennen. Da leuchtet ein weißes Licht auf: Nemo hat seinen Rühmkorff-Apparat eingeschaltet. Sein Gefährte und dann Conseil und Arronax tun es ihm nach; Arronax dreht eine Schraube, und die vier Laternen erhellen das Meer auf fünfundzwanzig Meter im Umkreis. Die Pflanzen werden seltener, die Tiere zahlreicher. Gegen vier Uhr ragt eine Wand aus gewaltigen Granitblöcken mit dunklen Grotten vor ihnen auf, ohne Aufstieg. Hier enden Nemos Besitzungen. Darüber hinaus will er nicht. Der Rückweg beginnt, auf einem anderen, steilen Weg rasch nach oben, doch langsam genug, dass der Druck nicht schadet. Bei zehn Metern Tiefe schwimmen Schwärme kleiner Fische um sie. Dann folgt eine Sandebene, oft nur zwei Meter unter dem Wasserspiegel, wo Arronax ihr Spiegelbild umgekehrt über sich sieht. Danach Seegraswiesen, auf denen man schwer vorankommt.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Der Rückweg: Ziehe den Weg von der Granitwand bis zur Leuchte des Nautilus durch alle Wegpunkte. Spitze Blöcke und dichtes Seegras versperren den Weg.",
    "breite": 7,
    "hoehe": 12,
    "wegpunkte": [
     {
      "x": 3,
      "y": 11,
      "name": "Granitwand"
     },
     {
      "x": 6,
      "y": 8,
      "name": "Steiler Weg nach oben"
     },
     {
      "x": 1,
      "y": 6,
      "name": "Sandebene, 2 m unter dem Spiegel"
     },
     {
      "x": 5,
      "y": 3,
      "name": "Seegraswiese"
     },
     {
      "x": 3,
      "y": 0,
      "name": "Leuchte des Nautilus"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 11,
      "kurz": "G",
      "name": "Granitwand und Grotten"
     },
     {
      "x": 1,
      "y": 11,
      "kurz": "G",
      "name": "Granitwand und Grotten"
     },
     {
      "x": 2,
      "y": 11,
      "kurz": "G",
      "name": "Granitwand und Grotten"
     },
     {
      "x": 4,
      "y": 11,
      "kurz": "G",
      "name": "Granitwand und Grotten"
     },
     {
      "x": 5,
      "y": 11,
      "kurz": "G",
      "name": "Granitwand und Grotten"
     },
     {
      "x": 6,
      "y": 11,
      "kurz": "G",
      "name": "Granitwand und Grotten"
     },
     {
      "x": 2,
      "y": 9,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 3,
      "y": 9,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 4,
      "y": 9,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 5,
      "y": 9,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 2,
      "y": 8,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 4,
      "y": 7,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 3,
      "y": 6,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 3,
      "y": 5,
      "kurz": "▲",
      "name": "spitze Blöcke"
     },
     {
      "x": 2,
      "y": 3,
      "kurz": "≋",
      "name": "dichtes Seegras"
     },
     {
      "x": 3,
      "y": 3,
      "kurz": "≋",
      "name": "dichtes Seegras"
     },
     {
      "x": 2,
      "y": 2,
      "kurz": "≋",
      "name": "dichtes Seegras"
     },
     {
      "x": 3,
      "y": 2,
      "kurz": "≋",
      "name": "dichtes Seegras"
     },
     {
      "x": 4,
      "y": 1,
      "kurz": "≋",
      "name": "dichtes Seegras"
     }
    ],
    "zuglimitPuffer": 5,
    "rasterHinweis": "† Karte vereinfacht; das Buch nennt nur die Abfolge der Wegstücke.",
    "tipps": [
     "† Vom steilen Weg aus geht es links an den Blöcken vorbei zur Sandebene, dann rechts herum um das Seegras."
    ],
    "minZuege": 25,
    "notiz": "Der Rückweg (Kap. 17): Von der Granitwand mit ihren Grotten führt ein steiler Weg rasch nach oben. Dann folgt eine Sandebene, oft nur zwei Meter unter dem Wasserspiegel, danach Wiesen aus Seegras, auf denen man schwer vorankommt. Schließlich ist die Leuchte des Nautilus zu sehen. Der Waldboden ist mit spitzen Blöcken bedeckt."
   }
  ],
  "aufloesung": "Unterwegs erlegt Nemo einen Seeotter, das einzige vierfüßige Tier, das nur im Meer lebt; sein Fell gilt auf den Pelzmärkten mindestens zweitausend Francs. Sein Gefährte holt einen Albatros vom Himmel, als er dicht über den Wellen streicht. Arronax ist erschöpft und seine Luft wird knapp, als ein schwacher Lichtschein auftaucht: die Leuchte des Nautilus, eine halbe Meile entfernt. Da stürzt Nemo auf ihn zu und drückt ihn zu Boden, sein Gefährte ebenso Conseil. Unter einem Büschel Seegras liegen sie still. Über ihnen ziehen riesige Haifische mit phosphoreszierenden Augen vorbei, streifen sie fast mit ihren Flossen und sehen sie nicht. Eine halbe Stunde später sind sie an Bord, die Pumpen leeren die Kammer.",
  "belohnung": {
   "ep": 120,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Seeotter",
   "text": "Nach dem Buch das einzige vierfüßige Tier, das nur im Meer lebt, von Fischern verjagt und selten geworden. Sachinfo†: Der Seeotter wurde bis 1911 fast ausgerottet; heute ist er geschützt."
  },
  "bildLoesung": "bilder/kap04/k04_06b_spiegelbild.webp",
  "datei": "k04_l06.json"
 },
 {
  "id": "k04_l07",
  "kapitel": 4,
  "kapitelTitel": "Spaziergang unter Wasser",
  "level": 7,
  "titel": "Viertausend Meilen unter dem Stillen Ozean",
  "buch": "Bd. 1, Kap. 18",
  "bild": "bilder/kap04/k04_07_viertausend-meilen.webp",
  "szene": "Am 18. November spricht der Lieutenant wieder seinen Satz; Arronax vermutet jetzt, er bedeute: „Wir haben nichts in Sicht.“ Etwa zwanzig Matrosen holen die Netze ein, Iren, Franzosen, Slawen, ein Grieche, ein Kreter, alle wortkarg. Der Fang wiegt an die tausend Pfund. Dann spricht Nemo, mehr zu sich selbst als zu Arronax: Der Ozean lebt. Die Wärme schafft verschiedene Dichte und damit Ströme. Ein Wassertropfen an der Oberfläche nimmt das Salz auf, das die Verdunstung zurücklässt, wird schwer und sinkt. In der Tiefe verzehren winzige Infusionstierchen die Meersalze und bauen daraus Korallen und Madreporen. Ohne seine Salze wird der Tropfen leichter, steigt wieder auf und holt neues Salz. „Daraus entsteht eine doppelte Strömung, aufwärts und abwärts, stets Bewegung, stets Leben!“ Wasser, sagt Nemo, erreicht bei zwei Grad unter Null seine größte Dichte; deshalb gefriert es nur an der Oberfläche. Dann geht er hinunter. Der Nautilus fährt mit zwanzig Meilen nach Südosten.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Nemos Kreislauf des Meeres: Ordne, was mit dem Wassertropfen geschieht. Eine Karte widerspricht Nemo.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ein Tropfen an der Oberfläche nimmt das Salz auf, das die Verdunstung zurücklässt."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Er wird schwer und sinkt in die Tiefe."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Infusionstierchen verzehren seine Salze und bauen daraus Korallen."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Leichter geworden, steigt der Tropfen wieder auf."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Doppelte Strömung, aufwärts und abwärts: stets Bewegung, stets Leben."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Das Meer gefriert vom Grund her."
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Salz macht schwer, ohne Salz wird der Tropfen leicht. Gefrieren kann das Meer nach Nemo nur an der Oberfläche."
    ],
    "notiz": "Nemos Kreislauf (Kap. 18): Ein Wassertropfen an der Oberfläche verschlingt das Salz, das die Verdunstung zurücklässt, und wird schwer; er sinkt hinab. Dort verzehren Infusionstierchen die Meersalze und bauen Korallen und Madreporen. Ohne seine Salze wird der Tropfen leichter und steigt wieder zur Oberfläche: eine doppelte Strömung, stets Bewegung, stets Leben. Das Gefrieren kann nach Nemo nur an der Oberfläche vorgehen.\n\nDie Fahrt: von der Insel Crespo nach Südosten. 26. November über den Wendekreis des Krebses, 27. November die Sandwich-Inseln (Hawaii) in Sicht, 1. Dezember über den Äquator, 4. Dezember die Marquesas in Sicht (Nukahiva). Nemo will dem Land nicht näher kommen."
   },
   {
    "mechanik": "kurs",
    "aufgabe": "Nach Südosten: Ziehe die Fahrt des Nautilus von der Insel Crespo durch die Wegpunkte bis zu den Marquesas. Ans Land will Nemo nicht.",
    "breite": 6,
    "hoehe": 11,
    "wegpunkte": [
     {
      "x": 1,
      "y": 0,
      "name": "Insel Crespo"
     },
     {
      "x": 0,
      "y": 3,
      "name": "Wendekreis des Krebses (26. Nov.)"
     },
     {
      "x": 3,
      "y": 5,
      "name": "Sandwich-Inseln in Sicht (27. Nov.)"
     },
     {
      "x": 4,
      "y": 8,
      "name": "Äquator (1. Dez.)"
     },
     {
      "x": 4,
      "y": 10,
      "name": "Marquesas in Sicht (4. Dez.)"
     }
    ],
    "sperren": [
     {
      "x": 3,
      "y": 4,
      "kurz": "H",
      "name": "Hawaii"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "H",
      "name": "Hawaii"
     },
     {
      "x": 5,
      "y": 9,
      "kurz": "N",
      "name": "Nukahiva"
     },
     {
      "x": 5,
      "y": 10,
      "kurz": "N",
      "name": "Nukahiva"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Seekarte vereinfacht (ein Feld etwa 8 Längen- und 4,5 Breitengrade).",
    "tipps": [
     "† Erst nach Südwesten zum Wendekreis, dann südlich an Hawaii vorbei, über den Äquator zu den Marquesas."
    ],
    "minZuege": 15
   }
  ],
  "aufloesung": "Vom 4. bis 11. Dezember legt der Nautilus etwa zweitausend Meilen zurück. In einer Nacht fährt er stundenlang durch ein Heer von Millionen Kalmaren. Am 11. Dezember liest Arronax im Salon, der Nautilus schwebt still in tausend Metern Tiefe. „Kommen Sie doch einen Augenblick“, sagt Conseil mit sonderbarer Stimme. Im elektrischen Licht schwebt eine große schwärzliche Masse: ein gesunkenes Schiff, erst vor wenigen Stunden untergegangen, die Masten zwei Fuß über dem Deck abgehauen. Auf dem Deck liegen Tote, im Tauwerk verfangen, darunter eine junge Frau, die ihr Kind über den Kopf hebt; der Steuermann steht noch am Ruder. Stumm, mit klopfendem Herzen sehen die drei hinüber. Der Nautilus umfährt das Wrack, und Arronax liest auf einem Schild: Florida, Sunderland.",
  "belohnung": {
   "ep": 150,
   "perlen": 20,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Infusionstierchen",
   "text": "Nach Nemo Milliarden winziger Geschöpfe, achthunderttausend wiegen ein Milligramm; sie verzehren die Meersalze und bauen Korallen. Sachinfo†: „Infusorien“ ist ein alter Sammelbegriff für Kleinstlebewesen; Korallenriffe bauen tatsächlich kleine Polypen aus Kalk, den sie aus dem Meerwasser gewinnen."
  },
  "bildLoesung": "bilder/kap04/k04_07b_florida-sunderland.webp",
  "datei": "k04_l07.json"
 },
 {
  "id": "k05_l01",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 1,
  "titel": "Die Baumeister der Inseln",
  "buch": "Bd. 1, Kap. 19 (erster Teil)",
  "bild": "bilder/kap05/k05_01_die-baumeister-der-inseln.webp",
  "szene": "Am 11. Dezember erreicht der Nautilus den Pomotou-Archipel, Bougainvilles „gefährliche Gruppe“: etwa sechzig Inselgruppen, alle aus Korallen entstanden. Eines Tages, sagt Arronax, werden die Polypen sie zu einem neuen Kontinent verbinden. „Nicht neuer Kontinente bedarf's auf der Erde“, antwortet Nemo kalt, „sondern neuer Menschen!“ Vor der Insel Clermont-Tonnère sieht Arronax die Felswände aus der Nähe: Madreporen, nicht mit Korallen zu verwechseln, Milleporen, Poriten, Mäandrinen. Milliarden kleiner Tierchen setzen Kalk ab, und daraus werden Felsen, Riffe, Inseln. Die Sonde misst an der senkrechten Wand mehr als dreihundert Meter Tiefe. Als der Nautilus auftaucht, liegt die Insel niedrig und bewaldet vor ihnen. Wie wurde aus nacktem Kalk ein grünes Land?",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wie wurde aus nacktem Kalk eine grüne Insel? Ordne, was nacheinander geschah. Eine Karte gehört zu der Theorie, die Arronax ablehnt.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ein Samenkorn fällt auf Kalkgrund mit Humus aus Fischen und Seepflanzen."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Eine Kokosnuss treibt an die Küste, der Keim wurzelt."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Der Baum hemmt die Verdunstung, ein Bach entsteht."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Würmer und Insekten kommen auf Baumstämmen."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Schildkröten brüten ihre Eier aus."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Vögel nisten im jungen Wald."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Der Mensch erscheint."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Ein Vulkangipfel unter dem Meer trägt den Bau."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst Boden und Pflanzen, dann Wasser, dann die Tiere vom kleinsten bis zu den Vögeln, zuletzt der Mensch."
    ],
    "notiz": "Wie die Inseln entstehen (Kap. 19): Ein Samenkorn, vom Sturm hergetragen, fällt auf Kalkgrund, vermischt mit verwesten Fischen und Seepflanzen (Humus). Eine Kokosnuss treibt an die neue Küste; der Keim wurzelt. Der wachsende Baum hemmt die Verdunstung; es entsteht ein Bach. Die Pflanzen nehmen zu. Würmer und Insekten kommen auf Baumstämmen, die der Wind von anderen Inseln wegtrieb. Schildkröten brüten ihre Eier aus. Vögel nisten im jungen Wald. Zuletzt erscheint der Mensch.\n\nDie andere Theorie, die Arronax ablehnt: Grundlage der Bauten seien Gipfel von Bergen oder Vulkanen dicht unter dem Meeresspiegel.\n\nZuwachs der Felswände nach den Gelehrten: ein Achtel Zoll in hundert Jahren."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Conseil fragt, wie lange die Felswände gewachsen sind.",
    "frage": "Die Gelehrten schätzen den Zuwachs auf ein Achtel Zoll in hundert Jahren. Wie viele Jahre braucht ein ganzer Zoll?",
    "vorText": "8 × 100 =",
    "nachText": "Jahre",
    "loesung": 800,
    "stellen": 3,
    "tipps": [
     "Ein Zoll sind acht Achtel."
    ]
   }
  ],
  "aufloesung": "So entstehen diese Inseln, unermessliche Werke mikroskopischer Tiere. Conseil staunt über die Zeit: Für die Felswände, rechnet Arronax, brauchte es hundertzweiundneunzigtausend Jahre. Die Polypen bauen von oben, in den bewegten Schichten nahe der Oberfläche, und der Bau sinkt allmählich tiefer, so erklärt Darwin die Atolle. Gegen Abend schwindet Clermont-Tonnère aus dem Blick. Am 15. Dezember liegt Tahiti östlich, am 25. Dezember fährt der Nautilus durch die Neuen Hebriden. Es ist Weihnachten, und Ned vermisst das Fest sehr.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Atoll",
   "text": "Ein Ring aus Korallenkalk um einen Binnensee, der durch Lücken mit dem Meer verbunden ist. Nach Darwins Theorie, die Arronax vorzieht, bauen die Polypen nahe der Oberfläche und der Bau sinkt langsam. Sachinfo†: Darwins Erklärung der Atolle gilt heute im Kern als bestätigt."
  },
  "bildLoesung": "bilder/kap05/k05_01b_clermont-tonnere.webp",
  "datei": "k05_l01.json"
 },
 {
  "id": "k05_l02",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 2,
  "titel": "Vanikoro",
  "buch": "Bd. 1, Kap. 19 (zweiter Teil)",
  "bild": "bilder/kap05/k05_02_vanikoro.webp",
  "szene": "Am 27. Dezember tritt Nemo in den Salon, legt einen Finger auf die Karte und sagt nur ein Wort: „Vanikoro.“ Hier gingen einst die Schiffe von La Pérouse verloren. „Wann werden wir dort sein?“ – „Wir sind schon da.“ Vor ihnen liegen zwei vulkanische Inseln, umgeben von einem Korallenriff, und der kleine Hafen Vanou. Was weiß Arronax vom Schiffbruch? Er erzählt, was jeder weiß: La Pérouse fuhr mit den Korvetten Boussole und Astrolabe ab und kehrte nie zurück. D'Entrecasteaux suchte vergeblich und fuhr sogar an Vanikoro vorbei. Kapitän Dillon kaufte auf Tikopia einen silbernen Degengriff und fand später im Hafen Vanou Anker, eine achtzehnpfündige Kugel und eine Glocke mit der Inschrift „Bazin hat mich verfertigt“. Dumont d'Urville holte einen Anker von achtzehn Zentnern herauf und errichtete ein Denkmal. „Man weiß also noch nicht, wo das dritte Schiff unterging?“, fragt Nemo.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Was jeder weiß: Lege jedes Ereignis der Suche nach La Pérouse auf sein Jahr.",
    "plaetze": [
     {
      "id": "g1",
      "label": "1785"
     },
     {
      "id": "g2",
      "label": "1791"
     },
     {
      "id": "g3",
      "label": "1824"
     },
     {
      "id": "g4",
      "label": "1827"
     },
     {
      "id": "g5",
      "label": "1828"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "La Pérouse fährt mit Boussole und Astrolabe ab."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "D’Entrecasteaux sucht vergeblich und fährt an Vanikoro vorbei."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Dillon kauft auf Tikopia einen silbernen Degengriff."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Dillon findet im Hafen Vanou die Glocke von Brest."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Dumont d’Urville errichtet ein Denkmal."
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Nach Nemo fuhr La Pérouse 1785 ab; Dillon kam zweimal, erst nach Tikopia, dann nach Vanikoro."
    ],
    "notiz": "Die Suche nach La Pérouse (Kap. 19): Nach Nemo fuhr La Pérouse am 7. Dezember 1785 mit den Korvetten Boussole und Astrolabe ab. 1791 suchte d’Entrecasteaux mit Recherche und Espérance vergeblich und fuhr sogar an Vanikoro vorbei. 1824 kaufte Kapitän Dillon auf der Insel Tikopia einen silbernen Degengriff mit Inschrift. 1827 ankerte Dillon im Hafen Vanou auf Vanikoro und fand eiserne Geräte, Anker, eine achtzehnpfündige Kugel und eine bronzene Glocke mit der Inschrift „Bazin hat mich verfertigt“. 1828 holte Dumont d’Urville einen Anker von achtzehn Zentnern, eine Kanone, Bleiblöcke und zwei kupferne Steinmörser herauf und errichtete ein Denkmal. Nemo fand an der Stelle des zweiten Schiffbruchs eine blecherne Büchse mit dem Wappen Frankreichs; darin die Instruktionen des Marineministers mit Randbemerkungen Ludwigs XVI."
   },
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Wer fand was? Lege jeden Fund zu dem, der ihn fand.",
    "tafeln": [
     {
      "id": "dillon",
      "name": "Kapitän Dillon"
     },
     {
      "id": "durville",
      "name": "Dumont d’Urville"
     },
     {
      "id": "nemo",
      "name": "Kapitän Nemo"
     }
    ],
    "karten": [
     {
      "text": "Silberner Degengriff mit Inschrift",
      "passt": [
       {
        "tafel": "dillon",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Bronzene Glocke: „Bazin hat mich verfertigt“",
      "passt": [
       {
        "tafel": "dillon",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Eine achtzehnpfündige Kugel",
      "passt": [
       {
        "tafel": "dillon",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Ein Anker von achtzehn Zentnern",
      "passt": [
       {
        "tafel": "durville",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Zwei kupferne Steinmörser",
      "passt": [
       {
        "tafel": "durville",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Blechbüchse mit dem Wappen Frankreichs",
      "passt": [
       {
        "tafel": "nemo",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Instruktionen mit Randbemerkungen Ludwigs XVI.",
      "passt": [
       {
        "tafel": "nemo",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Dillon: Degengriff, Glocke, Kugel. D’Urville: Anker und Mörser. Nemo: die Büchse mit den Papieren."
    ]
   }
  ],
  "aufloesung": "Nemo öffnet die Fensterläden. Unter Korallen, mit Seepflanzen bedeckt, liegen Trümmer, die die Suchmaschinen nicht fassen konnten. Mit ernster Stimme erzählt er: Die Boussole blieb an der Südküste stecken, die Astrolabe kam ihr zu Hilfe und scheiterte ebenfalls. Die Schiffbrüchigen bauten aus den Trümmern ein kleineres Schiff. Einige Matrosen blieben freiwillig auf Vanikoro, die anderen fuhren mit La Pérouse zu den Salomon-Inseln und gingen alle an der Ostküste der Hauptinsel unter, zwischen Kap Deception und Kap Satisfaction. „Woher wissen Sie das?“ Nemo zeigt eine blecherne Büchse mit dem Wappen Frankreichs, zerfressen vom Salzwasser: darin die Original-Instruktionen des Marineministers, mit Randbemerkungen von der Hand Ludwigs XVI. „Ein schöner Tod für einen Seemann! Dieses Korallengrab ist eine ruhige Gruft, und gebe der Himmel, dass ich mit meinen Gefährten nie ein anderes bekomme!“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "La Pérouse",
   "text": "Französischer Seefahrer; brach am 7. Dezember 1785 mit Boussole und Astrolabe zu einer Weltumsegelung auf. Beide Schiffe scheiterten an den Riffen von Vanikoro. Sachinfo†: Erst Funde des 20. Jahrhunderts bestätigten die Schiffbruchstellen vor Vanikoro."
  },
  "bildLoesung": "bilder/kap05/k05_02b_die-blecherne-buechse.webp",
  "datei": "k05_l02.json"
 },
 {
  "id": "k05_l03",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 3,
  "titel": "Ein glückliches Neues Jahr",
  "buch": "Bd. 1, Kap. 20 (erster Teil)",
  "bild": "bilder/kap05/k05_03_ein-glueckliches-neues-jahr.webp",
  "szene": "In drei Tagen legt der Nautilus die siebenhundertfünfzig Lieues von Vanikoro bis zur Südostspitze Papuasiens zurück. Am 1. Januar 1868 kommt Conseil früh auf die Plattform. „Darf man Ihnen ein glückliches Neues Jahr wünschen?“ Was aber heißt glücklich, fragt Arronax, für Gefangene? Conseil und Ned sind, sagt Conseil, genau entgegengesetzter Meinung. Er selbst denkt so eifrig ans Hierbleiben wie Ned ans Entfliehen. „Wenn das Jahr nicht glücklich für mich ist, wird es gut für ihn sein, und umgekehrt. Dann ist stets einer befriedigt.“ Ein Neujahrsgeschenk hat Arronax nicht bei sich, nur einen herzlichen Handschlag. „Mein Herr ist nie so freigebig gewesen“, sagt Conseil.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Neujahr an Bord: Wer denkt so? Wische jede Aussage zu Conseil oder zu Ned – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "conseil",
      "name": "Conseil",
      "symbol": "🙂",
      "richtung": "links"
     },
     {
      "id": "ned",
      "name": "Ned Land",
      "symbol": "⚓",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Ein gutes Jahr ließe uns alles sehen",
      "fach": "conseil"
     },
     {
      "text": "Eine solche Gelegenheit bekommen wir nie wieder",
      "fach": "conseil"
     },
     {
      "text": "Denkt eifrig ans Hierbleiben",
      "fach": "conseil"
     },
     {
      "text": "Richtet sich gern nach der Regel an Bord",
      "fach": "conseil"
     },
     {
      "text": "Positiver Geist und gebieterischer Magen",
      "fach": "ned"
     },
     {
      "text": "Vermisst Wein, Brot und Fleisch",
      "fach": "ned"
     },
     {
      "text": "Denkt ans Entfliehen",
      "fach": "ned"
     },
     {
      "text": "Fische betrachten und essen genügt ihm nicht",
      "fach": "ned"
     }
    ],
    "tipps": [
     "† Conseil will sehen und bleiben, Ned will essen und fliehen."
    ],
    "notiz": "Neujahr 1863 (Kap. 20): Conseil meint, ein gutes Jahr wäre eines, das sie alles sehen lässt; eine solche Gelegenheit bekämen sie nie wieder. Er richtet sich gern nach der Regel an Bord und denkt so eifrig ans Hierbleiben wie Ned ans Entfliehen. Ned ist nach Conseil ein positiver Geist mit gebieterischem Magen: Fische betrachten und stets Fische essen genügt ihm nicht, ihm fehlen Wein, Brot und Fleisch.\n\nVon Vanikoro bis zur Südostspitze Papuasiens legt der Nautilus in drei Tagen 750 Lieues zurück."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Von Vanikoro bis zur Südostspitze Papuasiens fährt der Nautilus sehr schnell.",
    "frage": "Er legt 750 Lieues in drei Tagen zurück. Wie viele Lieues sind das an einem Tag?",
    "vorText": "750 : 3 =",
    "nachText": "Lieues",
    "loesung": 250,
    "stellen": 3,
    "tipps": [
     "Teile 750 durch 3."
    ]
   }
  ],
  "aufloesung": "Am 2. Januar zeigt das Log elftausenddreihundertvierzig Meilen seit Japan. Vor dem Bug liegt das Korallenmeer an der Nordostküste Australiens. Hier wäre Cook am 10. Juni 1770 beinahe gescheitert: Sein Schiff stieß auf einen Felsen und sank nur deshalb nicht, weil das abgebrochene Korallenstück im Leck stecken blieb. Arronax hätte das dreihundertsechzig Lieues lange Riff gern gesehen, doch der Nautilus taucht tief hinab. Am 4. Januar ist Papuasien in Sicht, und Nemo lässt wissen: Er will durch die Torres-Straße in den Indischen Ozean.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Lieue",
   "text": "Altes französisches Längenmaß, im Buch neben der Seemeile gebraucht. Sachinfo†: Eine Seemeile misst 1852 m; eine französische See-Lieue entspricht etwa drei Seemeilen."
  },
  "bildLoesung": "bilder/kap05/k05_03b_das-korallenmeer.webp",
  "datei": "k05_l03.json"
 },
 {
  "id": "k05_l04",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 4,
  "titel": "Die Torres-Straße",
  "buch": "Bd. 1, Kap. 20 (zweiter Teil)",
  "bild": "bilder/kap05/k05_04_die-torres-strasse.webp",
  "szene": "Die Torres-Straße trennt Neu-Holland von Papuasien und gilt als die gefährlichste Enge der Welt. Hier scheiterten 1840 beinahe die Korvetten Dumont d'Urvilles. Sie ist etwa dreißig Lieues breit, aber voller Inseln, Eilande, Klippen und Felsen. Der Nautilus fährt langsam an der Oberfläche, Nemo steuert vermutlich selbst. Die Strömung treibt mit zweieinhalb Meilen von Südost nach Nordwest und bricht sich an den Korallenspitzen. „Ein schlimmes Meer!“, sagt Ned. Doch der Nautilus gleitet wie durch Zauber durch die Klippen: nördlich an der Insel Murray vorbei, dann südwestlich zur Cumberland-Straße, dann nordwestlich durch viele Eilande auf die Insel Tound und den Schlimmen Kanal zu, und schließlich gerade westlich auf die Insel Queboroar.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Durch die Torres-Straße: Ziehe den Weg des Nautilus von der Einfahrt durch alle Wegpunkte. Inseln und Korallenspitzen versperren den Weg.",
    "breite": 8,
    "hoehe": 9,
    "wegpunkte": [
     {
      "x": 7,
      "y": 5,
      "name": "Einfahrt im Osten"
     },
     {
      "x": 5,
      "y": 1,
      "name": "Nördlich an der Insel Murray vorbei"
     },
     {
      "x": 3,
      "y": 7,
      "name": "Vor der Cumberland-Straße"
     },
     {
      "x": 2,
      "y": 3,
      "name": "Vor Tound und dem Schlimmen Kanal"
     },
     {
      "x": 0,
      "y": 3,
      "name": "Vor der Insel Queboroar"
     }
    ],
    "sperren": [
     {
      "x": 5,
      "y": 2,
      "kurz": "M",
      "name": "Insel Murray"
     },
     {
      "x": 5,
      "y": 3,
      "kurz": "M",
      "name": "Insel Murray"
     },
     {
      "x": 2,
      "y": 2,
      "kurz": "T",
      "name": "Insel Tound"
     },
     {
      "x": 0,
      "y": 1,
      "kurz": "Q",
      "name": "Insel Queboroar"
     },
     {
      "x": 1,
      "y": 1,
      "kurz": "Q",
      "name": "Insel Queboroar"
     },
     {
      "x": 0,
      "y": 2,
      "kurz": "Q",
      "name": "Insel Queboroar"
     },
     {
      "x": 6,
      "y": 4,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 6,
      "y": 6,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 3,
      "y": 3,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 3,
      "y": 4,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 5,
      "y": 6,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 0,
      "y": 6,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 1,
      "y": 7,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 3,
      "y": 5,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 1,
      "y": 4,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 1,
      "y": 2,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 6,
      "y": 0,
      "kurz": "✳",
      "name": "Korallenspitzen"
     },
     {
      "x": 3,
      "y": 1,
      "kurz": "✳",
      "name": "Korallenspitzen"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Seekarte vereinfacht, Norden oben; das Buch nennt nur die Folge der Richtungen.",
    "tipps": [
     "† Erst nach Norden um Murray herum, dann nach Südwesten, dann nach Nordwesten, zuletzt gerade nach Westen."
    ],
    "minZuege": 21,
    "notiz": "Der Weg durch die Torres-Straße (Kap. 20): Der Nautilus hält sich nördlich, an der Insel Murray vorbei, dann wieder südwestlich auf die Cumberland-Straße zu. Dann fährt er nordwestlich durch viele Eilande auf die Insel Tound und den Schlimmen Kanal zu. Mit abermals veränderter Richtung fährt er schließlich gerade westlich auf die Insel Queboroar zu."
   }
  ],
  "aufloesung": "Es ist drei Uhr nachmittags, die Flut fast voll. Plötzlich wirft ein Stoß Arronax zu Boden: Der Nautilus sitzt auf einer Klippe fest, leicht nach links geneigt. „Ein Unfall?“ – „Nein, ein Zwischenfall.“ Der Rumpf ist unbeschädigt. In der Torres-Straße, erklärt Nemo, steigt das Wasser zwischen Ebbe und Flut noch um anderthalb Meter, und in fünf Tagen ist Vollmond. Der „gefällige Trabant“ wird den Nautilus heben. Ned glaubt nicht daran: „Dies Stück Eisen wird nimmer fahren. Man wird's nur nach dem Pfund verkaufen.“ Zu Arronax' Erstaunen erlaubt Nemo einen Landgang auf Queboroar, ohne auch nur ein Versprechen der Rückkehr zu verlangen.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Gezeiten",
   "text": "Ebbe und Flut, vom Mond verursacht. Im Stillen Ozean sind sie mäßig; in der Torres-Straße beträgt der Unterschied nach Nemo noch anderthalb Meter. Bei Vollmond steigt die Flut höher. Sachinfo†: Bei Voll- und Neumond wirken Mond und Sonne zusammen (Springflut)."
  },
  "bildLoesung": "bilder/kap05/k05_04b_festgefahren.webp",
  "datei": "k05_l04.json"
 },
 {
  "id": "k05_l05",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 5,
  "titel": "Einige Tage auf dem Lande",
  "buch": "Bd. 1, Kap. 21 (erster Teil)",
  "bild": "bilder/kap05/k05_05_einige-tage-auf-dem-lande.webp",
  "szene": "Am 5. Januar rudern Conseil und Arronax, Ned steuert das kleine Boot durch die Riffe. Um halb neun läuft es auf den Sand von Queboroar. Ned prüft den Boden mit dem Fuß, als wolle er ihn in Besitz nehmen. Bis zu zweihundert Fuß hohe Bäume, verbunden durch Girlanden von Lianen. Ned schlägt Kokosnüsse ab, sie trinken die Milch. Conseil schlägt vor, im Boot drei Plätze freizuhalten: einen für Obst, einen für Gemüse und einen für Wildbret, von dem er noch kein Pröbchen gesehen hat. Dann finden sie den Brotfruchtbaum. Ned kennt die Frucht und weiß, wie man sie zubereitet.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Conseil hält im Boot Plätze frei. Wische jede Ernte auf ihren Platz – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "brot",
      "name": "Brot und Mehl",
      "symbol": "🍞",
      "richtung": "links"
     },
     {
      "id": "obst",
      "name": "Obst",
      "symbol": "🍌",
      "richtung": "rechts"
     },
     {
      "id": "gemuese",
      "name": "Gemüse",
      "symbol": "🥬",
      "richtung": "oben"
     }
    ],
    "karten": [
     {
      "text": "Brotfrucht",
      "fach": "brot"
     },
     {
      "text": "Sago",
      "fach": "brot"
     },
     {
      "text": "Bananen",
      "fach": "obst"
     },
     {
      "text": "Jacks",
      "fach": "obst"
     },
     {
      "text": "Mangos",
      "fach": "obst"
     },
     {
      "text": "Ananas",
      "fach": "obst"
     },
     {
      "text": "Palmkohl",
      "fach": "gemuese"
     },
     {
      "text": "Kleine Bohnen",
      "fach": "gemuese"
     },
     {
      "text": "Yams",
      "fach": "gemuese"
     }
    ],
    "tipps": [
     "† Brotfrucht und Sago geben Brot und Mehl; Bananen, Jacks, Mangos, Ananas sind Obst; Palmkohl, Bohnen und Yams sind Gemüse."
    ],
    "notiz": "Die Ernte auf Queboroar (Kap. 21): Conseil will drei Plätze im Boot freihalten: für Obst, für Gemüse und für Wildbret. Brot liefert der Brotfruchtbaum; Mehl, der Sago, kommt aus dem Stamm der Sagopalme. Als Obst sammeln sie Bananen, riesige Jacks, Mangos und Ananas. Auf dem Heimweg holen sie Palmkohl, kleine Bohnen und Yams (Gemüse).\n\nNeds Brotfrucht: Er zündet mit einem Brennglas ein Feuer an. Conseil bringt ihm ein Dutzend Früchte. Ned zerlegt sie in dicke Schnitten und setzt sie über das Kohlenfeuer. Nach einigen Minuten sind sie völlig von Kohle umgeben; darin ein weißer Teig, eine zarte Krume wie Artischocke.\n\nDen Sago will Ned später aus dem Stamm klauben, durchsieben, an der Sonne trocknen und in Formen hart werden lassen."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Neds Brotpastete: Ordne die Zubereitung. Eine Karte gehört zum Sago.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ned zündet mit einem Brennglas ein Feuer an."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Conseil bringt ein Dutzend Früchte."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Ned schneidet sie in dicke Schnitten."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Die Schnitten kommen über das Kohlenfeuer."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Sie sind ganz von Kohle umgeben."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Darin: weißer Teig, zarte Krume wie Artischocke."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Mehl durchsieben und in Formen hart werden lassen."
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst Feuer, dann Früchte holen, schneiden, rösten. Sieben und Formen gehören zum Sagomehl."
    ]
   }
  ],
  "aufloesung": "Das Brot ist vortrefflich. Frisch halten lässt es sich nicht, aber Ned will aus dem Fruchtfleisch einen gegorenen Teig machen, der lange hält. Um Mittag haben sie Bananen, die die Malaien „Pisang“ nennen, riesige Jacks, Mangos und Ananas. Auf dem Rückweg holen sie Palmkohl von den Baumgipfeln, kleine Bohnen und Yams. Am Boot fällt Ned mit dem Beil zwei, drei Sagopalmen; ihre Reife erkennt man am weißen Staub auf den Blättern. Das Mehl will er später herausklauben, durchsieben, an der Sonne trocknen und in Formen hart werden lassen. Um fünf Uhr fahren sie, beladen mit ihren Schätzen, zurück. Der Nautilus scheint verlassen.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Brotfruchtbaum",
   "text": "Artocarpus; gerader, vierzig Fuß hoher Stamm, große gezackte Blätter, kugelrunde Früchte von einem Dezimeter Durchmesser mit sechseckig gemusterter Schale; trägt ohne Pflege acht Monate im Jahr. Die Sorte ohne Kerne heißt malaiisch „Rima“."
  },
  "bildLoesung": "bilder/kap05/k05_05b_das-beladene-boot.webp",
  "datei": "k05_l05.json"
 },
 {
  "id": "k05_l06",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 6,
  "titel": "Der Sonnenvogel",
  "buch": "Bd. 1, Kap. 21 (zweiter Teil)",
  "bild": "bilder/kap05/k05_06_der-sonnenvogel.webp",
  "szene": "Am 6. Januar gehen sie noch einmal an Land. Ned führt sie westwärts an der Küste entlang, durch Bäche, auf eine Hochebene. Eisvögel lassen sie nicht nahe kommen: Die Insel ist zwar nicht bewohnt, schließt Arronax, aber sie wird von Menschen besucht. In einem Gehölz schwatzen Papageien, Kakadus, Loris und lasurblaue Papuas. Auf einer Ebene fliegen prachtvolle Vögel auf, die wegen ihrer langen Federn gegen den Wind fliegen müssen. „Paradiesvögel!“ Treffen kann im Flug keiner. Dann bückt sich Conseil unter einem Muskatbaum und kommt mit einem Paradiesvogel in der Hand zurück, lebend. „Mein Verdienst ist nicht groß. Der Vogel ist betrunken, von den Nüssen des Muskatbaums.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der große Smaragdvogel: Lege jede Farbe auf ihren Körperteil.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Schnabel"
     },
     {
      "id": "g2",
      "label": "Füße und Krallen"
     },
     {
      "id": "g3",
      "label": "Flügel"
     },
     {
      "id": "g4",
      "label": "Kopf und Hinterhals"
     },
     {
      "id": "g5",
      "label": "Kehle"
     },
     {
      "id": "g6",
      "label": "Bauch und Brust"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "gelb"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "braun"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "nussfarbig mit purpurnen Spitzen"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "blassgelb"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "smaragden"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "kastanienbraun"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Gelb und blassgelb nicht verwechseln: blass ist der Kopf. Kastanienbraun sind Bauch und Brust."
    ],
    "notiz": "Der große Smaragdvogel (Kap. 21): Der Schnabel ist gelb, Füße und Krallen braun, die Flügel nussfarbig mit purpurfarbenen Spitzen, Kopf und Hinterhals blassgelb, die Kehle smaragden, Bauch und Brust kastanienbraun.\n\nFalsche Paradiesvögel: Zur Zeit der Ostpassatwinde verlieren die Paradiesvögel ihre Schwanzfedern. Die Fälscher sammeln sie und passen sie einem zugestutzten Papagei geschickt an. Dann färben sie die Anfügung, firnissen den Vogel und schicken ihn an Museen und Liebhaber in Europa.\n\nGefangen werden Paradiesvögel dagegen mit Schlingen oder mit Leim."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wie man Paradiesvögel fälscht: Ordne, was die Fälscher tun. Eine Karte gehört zum Fang.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Zur Zeit der Ostpassatwinde verlieren die Vögel ihre Schwanzfedern."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Fälscher sammeln die Federn."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Sie passen sie einem zugestutzten Papagei an."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Sie färben die Anfügung."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Sie firnissen den Vogel."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Versand an Museen und Liebhaber in Europa."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Sie fangen den Vogel mit Leim."
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Federn sammeln, anpassen, färben, firnissen, verschicken. Mit Leim wird gefangen, nicht gefälscht."
    ]
   }
  ],
  "aufloesung": "Arronax lässt den Vogel seinen Rausch ausschlafen. Er ist drei Dezimeter lang, mit zwei langen, sehr leichten Federn am Schwanz; die Eingeborenen nennen ihn „Sonnenvogel“. Arronax möchte ihn lebend nach Paris bringen, denn der Jardin des Plantes besitzt keinen lebendigen. Ned ist erst zufrieden, als er gegen zwei Uhr ein Waldschwein erlegt, das die Eingeborenen „Bari-Outang“ nennen; später erlegen er und Conseil noch ein Dutzend Känguru-Kaninchen. Um sechs Uhr abends sind sie am Ufer, und Ned bereitet ein Festmahl: Koteletts vom Rost, Sagopastete, Brotfrucht, Mangos, Ananas und gegorener Kokostrank. „Wenn wir nie wieder dahin zurückkehrten?“, sagt Ned. In diesem Augenblick fällt ein Stein vor ihre Füße.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "gegenstand": "Feder des Sonnenvogels",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Paradiesvogel",
   "text": "Acht Arten auf Papuasien und den Nachbarinseln; der „große Smaragdvogel“ gehört zu den seltensten. Wegen der langen Federn fliegen sie gegen den Wind, in Wellenlinien. Sachinfo†: Paradiesvögel stehen heute unter Schutz; der Handel mit ihren Federn ist verboten."
  },
  "bildLoesung": "bilder/kap05/k05_06b_paradiesvoegel-im-flug.webp",
  "datei": "k05_l06.json"
 },
 {
  "id": "k05_l07",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 7,
  "titel": "Steine aus dem Wald",
  "buch": "Bd. 1, Kap. 22 (erster Teil)",
  "bild": "bilder/kap05/k05_07_steine-aus-dem-wald.webp",
  "szene": "Ein zweiter, sorgfältig gerundeter Stein schlägt Conseil einen Taubenschenkel aus der Hand. Am Waldrand zeigen sich etwa zwanzig Eingeborene mit Bogen und Schleudern. „Zum Boot!“ Ned lässt seine Vorräte nicht zurück. In zwei Minuten sind sie am Strand, das Boot im Wasser; hinter ihnen dringen hundert Männer bis zum Gürtel ins Meer. Nach zwanzig Minuten sind sie an Bord. Im Salon spielt Nemo Orgel, ganz versunken. „Haben Sie Glück auf der Jagd gehabt?“ – „Wir haben einen Trupp Eingeborene herbeigezogen.“ – „Wo gibt's denn nicht Wilde?“, fragt Nemo. „Und sind die, welche Sie Wilde nennen, schlimmer als die anderen?“ Er spielt weiter, nur auf den schwarzen Tasten. Am nächsten Morgen umringen zwanzig Piroguen den Nautilus, Pfeile hageln auf das Deck. Arronax klopft an Nemos Tür, voller Sorgen.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Arronax ist voller Sorgen. Lege jede Antwort auf die Sorge, die sie widerlegt.",
    "tafeln": [
     {
      "id": "viele",
      "name": "Es sind sehr viele"
     },
     {
      "id": "kaehne",
      "name": "Sie kommen mit Kähnen heran"
     },
     {
      "id": "luft",
      "name": "Die Luft wird schlecht"
     },
     {
      "id": "strand",
      "name": "Der Nautilus ist gestrandet"
     }
    ],
    "karten": [
     {
      "text": "Wären alle Bewohner Papuasiens am Ufer, hätte der Nautilus nichts zu fürchten",
      "passt": [
       {
        "tafel": "viele",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Ein Druck auf einen elektrischen Knopf: Boot geborgen, Luken geschlossen",
      "passt": [
       {
        "tafel": "kaehne",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Eisenwände, denen die Kugeln der Fregatte nichts anhaben konnten",
      "passt": [
       {
        "tafel": "kaehne",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Gefüllte Behälter geben einige Kubikmeter Sauerstoff ab",
      "passt": [
       {
        "tafel": "luft",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Morgen um zwei Uhr vierzig hebt die Flut den Nautilus",
      "passt": [
       {
        "tafel": "strand",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Gebaut für den Meeresgrund, ohne d’Urvilles mühsame Manöver",
      "passt": [
       {
        "tafel": "strand",
        "art": "widerlegt"
       }
      ]
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Zahl: Nemos Satz über ganz Papuasien. Kähne: Knopf und Eisenwände. Luft: die Behälter. Strandung: Flut und Bauweise."
    ],
    "notiz": "Arronax’ Sorgen und die Antworten (Kap. 22): Zur Zahl der Eingeborenen sagt Nemo: Wären alle Bewohner Papuasiens am Ufer beisammen, hätte der Nautilus nichts von ihren Angriffen zu fürchten. Als die Kähne kommen, drückt er auf einen elektrischen Knopf: Das Boot ist geborgen, die Luken sind geschlossen; die Eisenwände hielten schon den Kugeln der Fregatte stand. Weil die Luken geschlossen bleiben, wird die Luft nicht erneuert; aber die für alle Fälle gefüllten Behälter geben einige Kubikmeter Sauerstoff ab. Zur Strandung sagt Nemo: Der Nautilus ist für den Meeresgrund gebaut und braucht keine mühseligen Manöver wie d’Urvilles Korvetten; morgen um zwei Uhr vierzig nachmittags hebt ihn die Flut."
   }
  ],
  "aufloesung": "„Nun denn, so mögen sie kommen“, sagt Nemo. „Im Grund sind diese Papuas arme Teufel, und ich will nicht, dass mein Besuch der Insel Queboroar nur einem Einzigen dieser Unglücklichen das Leben koste!“ Dann bittet er Arronax, Platz zu nehmen, und spricht bewegt von Dumont d'Urville, der die Eisbänke des Südpols und die Korallen Ozeaniens bestand und dann auf einer Eisenbahn verunglückte. „Was Ihr d'Urville auf der Oberfläche tat, habe ich in der Tiefe ausgeführt.“ In der Nacht hört Arronax Stampfen und Geschrei auf der Plattform. Die Mannschaft kümmert sich darum so wenig wie Soldaten einer Festung um Ameisen auf den Mauern.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Piroge",
   "text": "Ein langer, schmaler Kahn, aus einem einzigen Baumstamm gefertigt, von geschickten Ruderern gelenkt."
  },
  "bildLoesung": "bilder/kap05/k05_07b_pirogen-um-den-nautilus.webp",
  "datei": "k05_l07.json"
 },
 {
  "id": "k05_l08",
  "kapitel": 5,
  "kapitelTitel": "Vanikoro und die Torres-Straße",
  "level": 8,
  "titel": "Nemos Blitzstrahl",
  "buch": "Bd. 1, Kap. 22 (zweiter Teil)",
  "bild": "bilder/kap05/k05_08_nemos-blitzstrahl.webp",
  "szene": "Am Morgen sind die Luken noch geschlossen. Arronax arbeitet bis Mittag, ohne Nemo zu sehen; an Bord wird nichts zur Abfahrt vorbereitet. Im Salon zeigt die Wanduhr zwei Uhr dreißig. In zehn Minuten ist die Flut am höchsten. Hat Nemo zu viel versprochen? Doch schon spürt man ein Zittern im Rumpf, und der raue Kalkstein der Korallen kratzt an der Verkleidung. „Wir sind im Begriff abzufahren. Ich habe befohlen, die Luken zu öffnen.“ – „Und die Papuas?“ – „Man dringt nicht so durch die Luken in den Nautilus, selbst wenn sie offen sind. Kommen Sie, und Sie werden's sehen.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Nachmittag des Aufbruchs: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Die Wanduhr zeigt zwei Uhr dreißig."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Ein Zittern im Rumpf, Kalkstein kratzt an der Verkleidung."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Zwei Uhr fünfunddreißig: Nemo erscheint im Salon."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Männer öffnen die Luken, draußen tobt Geschrei."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Der erste Eingeborene fasst das Geländer und wird zurückgeworfen."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Ned packt das Geländer: „Ich bin vom Blitz getroffen!“"
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Genau um zwei Uhr vierzig hebt die Flut den Nautilus."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Die Mannschaft treibt die Papuas mit Waffen zurück."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Nach der Uhrzeit ordnen; Ned fasst das Geländer erst, nachdem er die anderen gesehen hat. Niemand greift zu Waffen."
    ],
    "notiz": "Der Nachmittag (Kap. 22): Um zwei Uhr dreißig zeigt die Wanduhr im Salon die Zeit; in zehn Minuten ist die Flut am höchsten. Schon spürt man eine Erschütterung im Rumpf, der Kalkstein der Korallen kratzt an der Verkleidung. Um zwei Uhr fünfunddreißig erscheint Nemo im Salon und lässt die Luken öffnen. An der Treppe sehen Ned und Conseil Männer die Luken öffnen, draußen tobt Geschrei. Der erste Eingeborene, der die Hand an das Geländer legt, wird zurückgeworfen, zehn weitere ebenso. Dann stürzt Ned auf die Treppe, packt das Geländer und wird zurückgeschleudert: „Ich bin vom Blitz getroffen!“ In diesem Moment, genau in der vierzigsten Minute, hebt die Flut den Nautilus. Die Mannschaft greift nicht zu Waffen."
   }
  ],
  "aufloesung": "Jetzt versteht Arronax: Das Geländer ist ein Kabel aus Metall, mit Elektrizität geladen. Wer es anfasst, erhält einen fürchterlichen Stoß; tödlich wäre er nur, wenn Nemo die ganze Kraft hineinleitete, die ihm zur Verfügung steht. Zwischen sich und die Angreifer hat Nemo ein elektrisches Netz gespannt. Die Papuas ziehen sich voll Entsetzen zurück, niemand ist verletzt. Ned flucht wie ein Besessener, und die anderen reiben ihn halb lachend. In diesem Augenblick verlässt der Nautilus, von der Flut gehoben, sein Korallenlager, genau in der vierzigsten Minute, wie Nemo gesagt hatte. Majestätisch langsam schlägt die Schraube das Wasser, und unversehrt fährt er aus der Torres-Straße.",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Durch die Torres-Straße"
  },
  "logbuch": {
   "titel": "Elektrisches Geländer",
   "text": "Ein Kabel aus Metall, bis zur Mündung an der Plattform mit Elektrizität geladen. Nemo stellt die Stärke ein: ein Stoß, der zurückwirft, kein tödlicher Schlag."
  },
  "bildLoesung": "bilder/kap05/k05_08b_aus-der-torres-strasse.webp",
  "datei": "k05_l08.json"
 },
 {
  "id": "k06_l01",
  "kapitel": 6,
  "kapitelTitel": "Das Korallenreich",
  "level": 1,
  "titel": "Westwärts",
  "buch": "Bd. 1, Kap. 23 (erster Teil)",
  "bild": "bilder/kap06/k06_01_westwaerts.webp",
  "szene": "Am 10. Januar fährt der Nautilus mit fünfunddreißig Meilen in der Stunde weiter, so schnell, dass Arronax die Umdrehungen der Schraube nicht mehr sehen kann. Die elektrische Kraft gibt dem Schiff Bewegung, Wärme und Licht, und sie schützt es gegen Angriffe wie eine heilige Arche, die kein Fremder berühren kann, ohne vom Blitz getroffen zu werden. Arronax' Bewunderung kennt keine Grenzen. Es geht gerade nach Westen. Am 11. Januar fährt der Nautilus am Kap Wassel vorbei, der Westspitze des Golfs von Carpentaria. Die Riffe sind noch zahlreich, aber genau auf der Karte verzeichnet: links die Klippen von Morny, rechts die Riffe Victoria. Am 13. Januar ist die Insel Timor in Sicht, kurz darauf die kleine Insel Rotti. Wohin will Nemo? Nach Asien, nach Europa, zum Südpol?",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Westwärts: Ziehe den Weg des Nautilus vom Kap Wassel durch alle Wegpunkte. Morny liegt links, Victoria rechts.",
    "breite": 8,
    "hoehe": 7,
    "wegpunkte": [
     {
      "x": 7,
      "y": 3,
      "name": "Kap Wassel (11. Jan.)"
     },
     {
      "x": 5,
      "y": 3,
      "name": "Zwischen Morny-Klippen und Victoria-Riffen"
     },
     {
      "x": 3,
      "y": 2,
      "name": "Timor in Sicht (13. Jan.)"
     },
     {
      "x": 1,
      "y": 3,
      "name": "Vorbei an den Klippen Cartier, Hibernia, Seringapatam, Scott"
     },
     {
      "x": 0,
      "y": 6,
      "name": "Über alle Länder hinaus (14. Jan.)"
     }
    ],
    "sperren": [
     {
      "x": 5,
      "y": 1,
      "kurz": "V",
      "name": "Riffe Victoria (rechts)"
     },
     {
      "x": 5,
      "y": 2,
      "kurz": "V",
      "name": "Riffe Victoria (rechts)"
     },
     {
      "x": 5,
      "y": 4,
      "kurz": "M",
      "name": "Klippen von Morny (links)"
     },
     {
      "x": 5,
      "y": 5,
      "kurz": "M",
      "name": "Klippen von Morny (links)"
     },
     {
      "x": 2,
      "y": 0,
      "kurz": "T",
      "name": "Insel Timor"
     },
     {
      "x": 3,
      "y": 0,
      "kurz": "T",
      "name": "Insel Timor"
     },
     {
      "x": 4,
      "y": 0,
      "kurz": "T",
      "name": "Insel Timor"
     },
     {
      "x": 1,
      "y": 1,
      "kurz": "R",
      "name": "Insel Rotti"
     },
     {
      "x": 2,
      "y": 3,
      "kurz": "✳",
      "name": "Klippen"
     },
     {
      "x": 1,
      "y": 4,
      "kurz": "✳",
      "name": "Klippen"
     },
     {
      "x": 2,
      "y": 5,
      "kurz": "✳",
      "name": "Klippen"
     },
     {
      "x": 0,
      "y": 2,
      "kurz": "✳",
      "name": "Klippen"
     },
     {
      "x": 6,
      "y": 2,
      "kurz": "✳",
      "name": "Klippen"
     },
     {
      "x": 6,
      "y": 4,
      "kurz": "✳",
      "name": "Klippen"
     },
     {
      "x": 3,
      "y": 4,
      "kurz": "✳",
      "name": "Klippen"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Seekarte vereinfacht, Norden oben; das Buch nennt nur die Folge der Orte.",
    "tipps": [
     "† Mitten zwischen Morny und Victoria hindurch, nördlich hoch Richtung Timor, dann an den Klippen vorbei nach Südwesten ins offene Meer."
    ],
    "minZuege": 12,
    "notiz": "Die Fahrt (Kap. 23): Am 10. Januar fährt der Nautilus mit fünfunddreißig Meilen in der Stunde gerade nach Westen. Am 11. Januar fährt er am Kap Wassel vorbei. Er vermeidet die Klippen von Morny links und die Riffe Victoria rechts. Am 13. Januar ist die Insel Timor in Sicht, dann die kleine Insel Rotti. Danach fährt er an den Klippen Cartier, Hibernia, Seringapatam und Scott vorüber; am 14. Januar ist er über alle Länder hinaus."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Nautilus fährt mit fünfunddreißig Meilen in der Stunde.",
    "frage": "Wie viele Meilen legt er so an einem ganzen Tag von 24 Stunden zurück?",
    "vorText": "35 × 24 =",
    "nachText": "Meilen",
    "loesung": 840,
    "stellen": 3,
    "tipps": [
     "30 × 24 = 720, dazu 5 × 24 = 120."
    ]
   }
  ],
  "aufloesung": "Am 14. Januar liegt alles Land hinter ihnen. Der Nautilus fährt nun auffallend langsamer und launisch, bald mitten im Wasser, bald an der Oberfläche. Nemo nutzt die Zeit für Versuche: Er misst die Temperatur des Meeres in seinen verschiedenen Schichten, und zwar nicht mit unsicheren Instrumenten von der Oberfläche aus, sondern indem er selbst hinabfährt.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Golf von Carpentaria",
   "text": "Große Meeresbucht im Norden Australiens (im Buch „Neu-Holland“). Kap Wassel bildet nach dem Buch ihre Westspitze."
  },
  "bildLoesung": "bilder/kap06/k06_01b_timor-in-sicht.webp",
  "datei": "k06_l01.json"
 },
 {
  "id": "k06_l02",
  "kapitel": 6,
  "kapitelTitel": "Das Korallenreich",
  "level": 2,
  "titel": "Nemos Messungen",
  "buch": "Bd. 1, Kap. 23 (zweiter Teil)",
  "bild": "bilder/kap06/k06_02_nemos-messungen.webp",
  "szene": "Gewöhnlich misst man die Temperatur der Tiefe mit thermometrischen Sonden, deren Gläser oft unter dem Druck zerbrechen, oder mit Apparaten, die sich auf den Widerstand der Metalle gegen elektrische Ströme stützen. Beides lässt sich nicht genug kontrollieren. Nemo dagegen fährt selbst in die Tiefen von drei-, vier-, fünf-, sieben-, neun- und zehntausend Metern, und sein Thermometer zeigt dort unmittelbar und sicher den Grad. Sein Ergebnis: In tausend Metern Tiefe hat das Meer unter allen Breiten gleichmäßig viereinhalb Grad. Am 15. Januar fragt er Arronax auf der Plattform, ob er die Dichte der verschiedenen Meere kenne. „Der Nautilus ist eine Welt für sich“, sagt Arronax, „seine Geheimnisse gelangen nicht auf die Erde.“ – „Er ist der Erde so fremd wie die Planeten. Indessen, da der Zufall unser Dasein aneinander geknüpft hat, kann ich Ihnen meine Ergebnisse mitteilen.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Wie misst man die Wärme der Tiefe? Lege jede Eigenschaft zu ihrer Methode. Eine Karte passt zu zwei Methoden.",
    "tafeln": [
     {
      "id": "sonde",
      "name": "Thermometrische Sonden"
     },
     {
      "id": "widerstand",
      "name": "Widerstands-Apparate"
     },
     {
      "id": "nemo",
      "name": "Nemos Weg"
     }
    ],
    "karten": [
     {
      "text": "Die Gläser zerbrechen oft unter dem Druck",
      "passt": [
       {
        "tafel": "sonde",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Stützt sich auf den Widerstand der Metalle gegen elektrische Ströme",
      "passt": [
       {
        "tafel": "widerstand",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Die Ergebnisse lassen sich nicht genug kontrollieren",
      "passt": [
       {
        "tafel": "sonde",
        "art": "stuetzt"
       },
       {
        "tafel": "widerstand",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Er fährt selbst in die Tiefe hinab",
      "passt": [
       {
        "tafel": "nemo",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Das Thermometer zeigt unmittelbar und sicher den Grad",
      "passt": [
       {
        "tafel": "nemo",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Glas: Sonde. Metall und Strom: Widerstand. Selbst hinab und sicher: Nemo."
    ],
    "notiz": "Messen in der Tiefe (Kap. 23): Gewöhnlich nimmt man thermometrische Sonden, deren Gläser oft unter dem Druck zerbrechen, oder Apparate, die sich auf den Widerstand der Metalle gegen elektrische Ströme stützen. Die so gewonnenen Ergebnisse lassen sich nicht hinreichend kontrollieren. Nemo dagegen fährt selbst in die Tiefe; sein Thermometer zeigt ihm unmittelbar und sicher den Grad.\n\nNemos Dichtezahlen (Süßwasser = 1; so viel dichter ist das Meer): Atlantisches Meer ein Achtundzwanzigtausendstel, Stiller Ozean ein Sechsundzwanzigtausendstel, Mittelländisches Meer ein Dreißigtausendstel, Ionisches Meer ein Achtzehntausendstel, Adriatisches Meer ein Neunundzwanzigtausendstel."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Nemos Zahlen: Um wie viel ist jedes Meer dichter als Süßwasser? Lege jeden Wert zu seinem Meer.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Atlantisches Meer"
     },
     {
      "id": "g2",
      "label": "Stiller Ozean"
     },
     {
      "id": "g3",
      "label": "Mittelländisches Meer"
     },
     {
      "id": "g4",
      "label": "Ionisches Meer"
     },
     {
      "id": "g5",
      "label": "Adriatisches Meer"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "1/28 000"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "1/26 000"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "1/30 000"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "1/18 000"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "1/29 000"
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Atlantik 28, Stiller Ozean 26, Mittelmeer 30, Ionisches Meer 18, Adria 29 (jeweils Tausendstel)."
    ]
   }
  ],
  "aufloesung": "„Er wagt sich ins Mittelländische?“, denkt Arronax. Der Nautilus meidet also die viel befahrenen Meere Europas nicht; vielleicht führt er sie bald den zivilisierten Kontinenten zu. Ned wird das gern hören. Einige Tage vergehen mit Versuchen aller Art: Salzgehalt in verschiedenen Tiefen, Elektrisierung, Färbung, Durchsichtigkeit. Nemo zeigt dabei einen Scharfsinn, dem nur sein Wohlwollen gegen Arronax gleichkommt. Dann sieht Arronax ihn einige Tage nicht mehr.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Tiefentemperatur",
   "text": "Nach Nemos Messungen hat das Meer in tausend Metern Tiefe unter allen Breiten gleichmäßig viereinhalb Grad. Sachinfo†: Heute misst man in der Tiefsee meist etwa 2 bis 4 Grad; Nemos Zahl ist eine Annahme des 19. Jahrhunderts."
  },
  "bildLoesung": "bilder/kap06/k06_02b_das-thermometer.webp",
  "datei": "k06_l02.json"
 },
 {
  "id": "k06_l03",
  "kapitel": 6,
  "kapitelTitel": "Das Korallenreich",
  "level": 3,
  "titel": "Das lebendige Licht",
  "buch": "Bd. 1, Kap. 23 (dritter Teil)",
  "bild": "bilder/kap06/k06_03_das-lebendige-licht.webp",
  "szene": "Am 16. Januar scheint der Nautilus einzuschlafen, wenige Meter unter der Oberfläche. Die Maschine steht, die Schraube ruht, er treibt mit der Strömung. Die Läden des Salons sind offen, die Leuchte ist aus, der stürmische Himmel lässt kaum Licht ins Wasser. Die größten Fische sind nur noch Schatten. Plötzlich steht der Nautilus in voller Helligkeit. Ist die Leuchte wieder an? Nein: Er schwimmt in einer leuchtenden Schicht. Myriaden kleiner Tierchen funkeln, heller noch, wenn sie den Rumpf streifen, wie flüssiges Blei im Glühofen. Kein ruhiges Licht, sondern ein lebendiges!",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Das lebendige Licht: Wer leuchtet selbst, wer spielt nur im Licht? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "leuchten",
      "name": "Leuchten selbst",
      "symbol": "✨",
      "richtung": "links"
     },
     {
      "id": "spielen",
      "name": "Spielen im Licht",
      "symbol": "🐬",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Infusionstierchen",
      "fach": "leuchten"
     },
     {
      "text": "Medusen",
      "fach": "leuchten"
     },
     {
      "text": "Asterien",
      "fach": "leuchten"
     },
     {
      "text": "Aurelien",
      "fach": "leuchten"
     },
     {
      "text": "Delphine",
      "fach": "spielen"
     },
     {
      "text": "Fächerfische",
      "fach": "spielen"
     },
     {
      "text": "Hornfische",
      "fach": "spielen"
     },
     {
      "text": "Klippfische",
      "fach": "spielen"
     }
    ],
    "tipps": [
     "† Kleine Tierchen, Quallen und Sterne leuchten; Delphine und Fische tummeln sich darin."
    ],
    "notiz": "Das Meeresleuchten (Kap. 23): Das Licht kommt von Myriaden leuchtender Tierchen, See-Infusionstierchen, durchsichtigen Gallertkügelchen mit fadenförmigen Fühlern. Ihr Leuchten wird verdoppelt durch den Schimmer der Medusen, Asterien, Aurelien und anderer leuchtender Pflanzentiere. Darin tummeln sich wie Salamander Delphine, drei Meter lange Fächerfische, bunte Hornfische, Klippfische und tausend andere."
   }
  ],
  "aufloesung": "Bis zu fünfundzwanzigtausend dieser durchsichtigen Gallertkügelchen hat man in dreißig Kubikzentimetern Wasser gezählt. Stundenlang fährt der Nautilus durch die glänzenden Wogen, und die großen Tiere tummeln sich darin wie Salamander im Feuer, das nicht brennt: Delphine, drei Meter lange Fächerfische, die Vorboten der Stürme, bunte Hornfische und Klippfische. Conseil ordnet seine Funde, Ned sucht Abwechslung. „Wahrhafte Schnecken waren wir, an unser Gehäuse gebannt.“ Die Tage fließen dahin, Arronax zählt sie nicht mehr.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Meeresleuchten",
   "text": "Leuchtende Meerestiere, im Buch Infusionstierchen, durchsichtige Gallertkügelchen mit fadenförmigen Fühlern; ihr Licht verstärken Medusen, Asterien und Aurelien. Sachinfo†: Heute nennt man die häufigste Ursache Biolumineszenz, etwa des Einzellers Noctiluca („Meerleuchttierchen“)."
  },
  "bildLoesung": "bilder/kap06/k06_03b_salamander-im-feuer.webp",
  "datei": "k06_l03.json"
 },
 {
  "id": "k06_l04",
  "kapitel": 6,
  "kapitelTitel": "Das Korallenreich",
  "level": 4,
  "titel": "Das Fernrohr",
  "buch": "Bd. 1, Kap. 23 (Schluss)",
  "bild": "bilder/kap06/k06_04_das-fernrohr.webp",
  "szene": "Am 18. Januar ist das Wetter drohend, ein starker Ostwind treibt hohle Wogen. Auf der Plattform misst der Lieutenant die Stundenwinkel. Doch statt des gewohnten Satzes spricht er einen anderen, ebenso unverständlichen. Sofort kommt Nemo herauf und richtet sein Fernrohr auf den Horizont. Lange bleibt er unbeweglich, dann spricht er mit dem Lieutenant, der seine Aufregung kaum beherrschen kann. Arronax sieht nichts: Himmel und Wasser fließen am Horizont zusammen. Der Nautilus ist einige hundert Meilen von der nächsten Küste entfernt. Was ist dort?",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Morgen des 18. Januar: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "7."
     },
     {
      "id": "g8",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Der Lieutenant spricht einen anderen Satz."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Nemo sucht mit dem Fernrohr den Horizont ab."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Maschine verstärkt ihre Kraft, die Schraube dreht reißend schnell."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Arronax holt sein eigenes Fernrohr aus dem Salon."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Nemo reißt es ihm aus der Hand."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "„Sie müssen sich einsperren lassen.“"
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "In der Zelle steht das Frühstück bereit."
     },
     {
      "id": "k8",
      "platz": "g8",
      "text": "Das Licht erlischt, alle schlafen ein."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Nemo erklärt, was er am Horizont gesehen hat."
     }
    ],
    "minZuege": 8,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst der fremde Satz, dann Nemos Blick, dann die Maschine. Erklären tut Nemo nichts."
    ],
    "notiz": "Der 18. Januar (Kap. 23): Auf der Plattform spricht der Lieutenant statt des gewohnten Satzes einen anderen. Sofort kommt Nemo herauf und richtet sein Fernrohr auf den Horizont. Auf seinen Befehl verstärkt die Maschine ihre Kraft, die Schraube dreht sich reißend schnell. Arronax holt sein eigenes Fernrohr aus dem Salon; ehe er hindurchsehen kann, reißt Nemo es ihm aus der Hand. Nemo verlangt: „Sie müssen sich nebst Ihren Gefährten einsperren lassen.“ Eine Frage erlaubt er nicht, erklärt nichts. In der Zelle ist der Tisch zum Frühstück gedeckt. Nach dem Essen erlischt die Lichtkugel, und alle drei schlafen ein; den Speisen war ein Schlafmittel beigemischt."
   }
  ],
  "aufloesung": "Arronax erkennt Nemo kaum wieder: Die Augen sprühen düsteres Feuer, die Fäuste sind geballt, der ganze Körper atmet Hass. Doch der Blick gilt nicht ihm, sondern dem Punkt am Horizont. „Ich nehme eine der Verbindlichkeiten in Anspruch, die Sie gegen mich eingegangen sind. Sie müssen sich einsperren lassen.“ – „Darf ich eine Frage stellen?“ – „Keine, mein Herr.“ Vier Männer bringen die drei in die Zelle ihrer ersten Nacht. „Mein Herr möge speisen“, rät Conseil, „wir wissen nicht, was sich ereignen kann.“ Dann erlischt das Licht. Ned schläft sofort, auch Conseil; Arronax spürt, wie sich seine Lider wie Blei senken. Den Speisen war ein Schlafmittel beigemischt. Er hört noch die Luken sich schließen, dann nichts mehr.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Stundenwinkel",
   "text": "Mit dem Stundenwinkel der Sonne bestimmt der Seefahrer die Ortszeit und daraus die geographische Länge. Sachinfo† (das Buch nennt nur das Messen)."
  },
  "bildLoesung": "bilder/kap06/k06_04b_die-dunkle-zelle.webp",
  "datei": "k06_l04.json"
 },
 {
  "id": "k06_l05",
  "kapitel": 6,
  "kapitelTitel": "Das Korallenreich",
  "level": 5,
  "titel": "Sind Sie Arzt?",
  "buch": "Bd. 1, Kap. 24 (erster Teil)",
  "bild": "bilder/kap06/k06_05_sind-sie-arzt.webp",
  "szene": "Am Morgen erwacht Arronax mit freiem Kopf in seinem eigenen Zimmer. Er ist frei, die Luken sind offen, auf der Plattform warten Ned und Conseil; auch sie wissen nichts. Das Meer ist leer. Den ganzen Tag taucht der Nautilus öfter als sonst auf, der Lieutenant spricht wieder seinen gewohnten Satz. Gegen zwei Uhr tritt Nemo in den Salon. Er grüßt kaum. Seine Augen sind gerötet und nicht vom Schlaf erquickt, seine Züge zeigen tiefe Traurigkeit. Er nimmt ein Buch und legt es gleich wieder hin, befragt seine Instrumente, ohne Notizen zu machen. Endlich fragt er: „Sind Sie Arzt, Herr Arronax?“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Was bemerkt Arronax wo? Lege jede Beobachtung zu ihrem Ort.",
    "tafeln": [
     {
      "id": "morgen",
      "name": "Am Morgen"
     },
     {
      "id": "salon",
      "name": "Nemo im Salon"
     },
     {
      "id": "kranker",
      "name": "Beim Kranken"
     }
    ],
    "karten": [
     {
      "text": "Er erwacht in seinem eigenen Zimmer",
      "passt": [
       {
        "tafel": "morgen",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Die Luken sind wieder offen",
      "passt": [
       {
        "tafel": "morgen",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Der Lieutenant spricht wieder den gewohnten Satz",
      "passt": [
       {
        "tafel": "morgen",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Gerötete Augen, nicht vom Schlaf erquickt",
      "passt": [
       {
        "tafel": "salon",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Nimmt ein Buch und legt es gleich wieder hin",
      "passt": [
       {
        "tafel": "salon",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Befragt die Instrumente, ohne Notizen zu machen",
      "passt": [
       {
        "tafel": "salon",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Ein Mann von etwa vierzig Jahren, energische Züge",
      "passt": [
       {
        "tafel": "kranker",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Er versteht kein Französisch",
      "passt": [
       {
        "tafel": "kranker",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 8,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Morgen: Zimmer, Luken, Satz. Salon: Augen, Buch, Instrumente. Kranker: Alter und Sprache."
    ],
    "notiz": "Der 19. Januar (Kap. 24): Am Morgen erwacht Arronax in seinem eigenen Zimmer; die am Abend geschlossenen Luken sind offen. Der Lieutenant spricht auf der Plattform wieder den gewohnten Satz. Gegen zwei Uhr kommt Nemo in den Salon: Seine geröteten Augen sind nicht vom Schlaf erquickt; er nimmt ein Buch und legt es gleich wieder hin, befragt seine Instrumente, ohne wie gewöhnlich Notizen zu machen. Der Kranke ist ein Mann von etwa vierzig Jahren mit energischen Zügen. Nemo sagt: „Dieser Mann versteht nicht Französisch.“"
   }
  ],
  "aufloesung": "Arronax ist Doktor und hat einige Jahre in Spitälern gearbeitet, bevor er ans Museum kam. Nemo führt ihn in eine Kabine neben dem Raum der Matrosen. Dort liegt ein Mann von etwa vierzig Jahren, schwer am Kopf verwundet. Er lässt sich ohne einen Klagelaut untersuchen. „Woher kommt die Verwundung?“ – „Was liegt daran? Ein Stoß des Nautilus hat einen Hebel der Maschine zerbrochen, und der hat den Mann getroffen.“ Arronax verbindet ihn. „Binnen zwei Stunden wird der Mann sterben.“ – „Ist er nicht zu retten?“ – „Nein.“ Nemos Hand zuckt, und einige Tränen rinnen aus seinen Augen. Am nächsten Morgen lädt Nemo die drei zu einem Ausflug unter dem Meer ein. Vom Kranken ist nicht die Rede.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Arronax als Arzt",
   "text": "Arronax ist Doktor der Medizin und hat einige Jahre praktiziert, bevor er am Pariser Museum angestellt wurde."
  },
  "bildLoesung": "bilder/kap06/k06_05b_nemos-traenen.webp",
  "datei": "k06_l05.json"
 },
 {
  "id": "k06_l06",
  "kapitel": 6,
  "kapitelTitel": "Das Korallenreich",
  "level": 6,
  "titel": "Der Korallenfriedhof",
  "buch": "Bd. 1, Kap. 24 (zweiter Teil)",
  "bild": "bilder/kap06/k06_06_der-korallenfriedhof.webp",
  "szene": "Um acht Uhr stehen sie in Taucheranzügen auf festem Grund, zehn Meter tief: Nemo, zwölf Männer der Besatzung, Arronax, Conseil und diesmal auch Ned. Ein sanfter Abhang führt auf unebenen Grund, fünfzehn Klafter tief. Kein Sand, keine Wiesen, kein Wald: Es ist das Korallenreich. Korallen sind Tiere, Kolonien kleiner Polypen in einem steinigen Gehäuse. Am Weg wachsen Gebüsche mit weißen Sternblumen, alle von oben nach unten. Nähert sich Arronax' Hand, ziehen sich die Blüten in ihre roten Gehäuse zurück. Durch eine dunkle Galerie geht es hinab, hundert Meter tief, dann nach zwei Stunden bis dreihundert Meter: ein Wald aus versteinerten Bäumen. Hier hält Nemo an. Vier seiner Männer tragen einen länglichen Gegenstand auf den Schultern.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Der Weg in die Tiefe: Ziehe den Weg der Taucher vom Nautilus durch alle Wegpunkte bis zur Lichtung.",
    "breite": 6,
    "hoehe": 10,
    "wegpunkte": [
     {
      "x": 2,
      "y": 0,
      "name": "Nautilus auf festem Grund (10 m)"
     },
     {
      "x": 4,
      "y": 2,
      "name": "Fuß des sanften Abhangs (15 Klafter)"
     },
     {
      "x": 1,
      "y": 4,
      "name": "An der Korallenbank entlang"
     },
     {
      "x": 3,
      "y": 7,
      "name": "Durch die dunkle Galerie (100 m)"
     },
     {
      "x": 2,
      "y": 9,
      "name": "Lichtung mit dem Korallenkreuz (300 m)"
     }
    ],
    "sperren": [
     {
      "x": 3,
      "y": 1,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 3,
      "y": 2,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 2,
      "y": 3,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 0,
      "y": 6,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 1,
      "y": 6,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 2,
      "y": 6,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 4,
      "y": 6,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 5,
      "y": 7,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 1,
      "y": 8,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 4,
      "y": 9,
      "kurz": "✳",
      "name": "Korallengebüsch"
     },
     {
      "x": 2,
      "y": 7,
      "kurz": "▒",
      "name": "Felswand der Galerie"
     },
     {
      "x": 4,
      "y": 7,
      "kurz": "▒",
      "name": "Felswand der Galerie"
     },
     {
      "x": 4,
      "y": 8,
      "kurz": "▒",
      "name": "Felswand der Galerie"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Raster vereinfacht, oben flach, unten tief; das Buch nennt nur die Folge der Wegstücke.",
    "tipps": [
     "† Erst rechts den Abhang hinunter, dann links zur Korallenbank, dann in die Galerie und hinab zur Lichtung."
    ],
    "minZuege": 17,
    "notiz": "Der Weg (Kap. 24): Sie verlassen den Nautilus, der in zehn Metern Tiefe auf festem Grund liegt. Ein sanfter Abhang endet an unebenem Grund, fünfzehn Klafter tief. Sie gehen an einer Korallenbank entlang, die sich gerade bildet. Dann führt Nemo sie durch eine dunkle Galerie hundert Meter tief hinab. Nach zwei Stunden erreichen sie dreihundert Meter Tiefe, einen Wald aus versteinerten Bäumen mit einer Lichtung; in ihrer Mitte steht ein Kreuz aus Korallen."
   }
  ],
  "aufloesung": "Die Lichtung hat leichte, mit Kalk überzogene Erhöhungen in regelmäßiger Ordnung, wie von Menschenhand. In der Mitte steht auf rohen Steinblöcken ein Kreuz aus Korallen. Einer der Männer gräbt ein Loch. Jetzt begreift Arronax: Die Lichtung ist ein Friedhof, der längliche Gegenstand der Tote, in weißen Byssus gehüllt. Nemo und seine Männer knien nieder wie Betende; die drei Gäste neigen sich in Ehrfurcht. Wieder an Bord fragt Arronax: „Und nun ruht er bei seinen Genossen auf dem Korallenfriedhof?“ – „Ja, vergessen von der Welt, außer von uns! Wir graben das Grab, und die Polypen bestatten unsere Toten für ewig!“ Nemo verbirgt sein Gesicht in den Händen. „Dort ruhen sie friedlich, unangefochten von den Haifischen.“ – „Ja“, sagt Nemo ernst, „von den Haifischen und den Menschen!“ *Ende des ersten Bandes.*",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Leser des ersten Bandes"
  },
  "logbuch": {
   "titel": "Korallen",
   "text": "Kolonien kleiner Polypen in einem zerbrechlichen, steinigen Gehäuse; alle stammen durch Sprossen von einem Erzeuger ab, leben getrennt und doch gemeinsam. Lange zählte man sie zu den Mineralien oder Pflanzen; erst 1694 wies ihnen Peyssonnel (im Buch „Prysonnet“) ihren Platz im Tierreich zu."
  },
  "bildLoesung": "bilder/kap06/k06_06b_das-korallenkreuz.webp",
  "datei": "k06_l06.json"
 },
 {
  "id": "k07_l01",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 1,
  "titel": "Der Indische Ozean",
  "buch": "Bd. 2, Kap. 1 (erster Teil)",
  "bild": "bilder/kap07/k07_01_der-indische-ozean.webp",
  "szene": "Nemo und seine Toten ruhen dort, wo kein Ungeheuer und kein Mensch sie stört. Immer dasselbe unversöhnliche Misstrauen gegen die menschliche Gesellschaft! Conseil hält Nemo für einen verkannten Gelehrten, ein unverstandenes Genie, das sich der Täuschungen der Welt müde ins Meer geflüchtet hat. Arronax genügt das nicht. Die Nacht im Gefängnis, das weggerissene Fernrohr, die tödliche Wunde des Mannes, die von einem „Stoß des Nautilus“ kommen soll: Vielleicht dient das furchtbare Fahrzeug nicht nur Nemos Freiheit, sondern auch fürchterlichen Vergeltungen. Am 21. Januar sieht Arronax auf der Plattform, wie ein Matrose die Fenster der Leuchte putzt: Linsenförmige Ringe wie bei Leuchttürmen verstärken das Licht hundertfach. Dann geht es westwärts, fünf Tage lang, hundert bis zweihundert Meter tief durch den Indischen Ozean.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Wer ist Kapitän Nemo? Lege jedes Zeichen zu der Meinung, die es stützt.",
    "tafeln": [
     {
      "id": "conseil",
      "name": "Conseil: ein verkanntes Genie"
     },
     {
      "id": "arronax",
      "name": "Arronax: Er plant Vergeltung"
     }
    ],
    "karten": [
     {
      "text": "Er erwidert die Gleichgültigkeit der Menschen mit Verachtung",
      "passt": [
       {
        "tafel": "conseil",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Er ist der Täuschungen der Welt müde",
      "passt": [
       {
        "tafel": "conseil",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Im Meer hat sein Geist freies Wirken",
      "passt": [
       {
        "tafel": "conseil",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Die Nacht im Gefängnis, betäubt durch Schlaf",
      "passt": [
       {
        "tafel": "arronax",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Das Fernrohr, gewaltsam weggerissen",
      "passt": [
       {
        "tafel": "arronax",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Die tödliche Wunde, angeblich von einem Stoß des Nautilus",
      "passt": [
       {
        "tafel": "arronax",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Was nach Flucht vor den Menschen klingt, passt zu Conseil; die rätselhaften Ereignisse der letzten Tage zu Arronax."
    ],
    "notiz": "Zwei Meinungen (Bd. 2, Kap. 1): Conseil hält Nemo für einen verkannten Gelehrten, der den Menschen ihre Gleichgültigkeit mit Verachtung erwidert, für ein unverstandenes Genie, das der Täuschungen der Welt müde ist und sich ins Meer geflüchtet hat, wo sein Geist frei wirken kann. Arronax denkt an das Geheimnis der letzten Nacht, als sie gefangen und durch Schlaf gefesselt waren, an das gewaltsam weggerissene Fernrohr und an die tödliche Wunde des Mannes, die von einem Stoß des Nautilus herrühren sollte. Er vermutet „fürchterliche Repressalien“, also Vergeltung.\n\nVom 21. bis 23. Januar fährt der Nautilus 250 Lieues in 24 Stunden, also 540 Meilen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Vom 21. bis 23. Januar fährt der Nautilus 540 Meilen in 24 Stunden.",
    "frage": "Wie viele ganze Meilen sind das in einer Stunde (abgerundet)?",
    "vorText": "540 : 24 ≈",
    "nachText": "Meilen",
    "loesung": 22,
    "stellen": 2,
    "tipps": [
     "24 × 20 = 480; es bleiben 60, das reicht für zwei weitere Stunden-Portionen."
    ]
   }
  ],
  "aufloesung": "Gebunden sind sie an Nemo durch nichts, kein Ehrenwort hält sie. Sie sind Gefangene, höflich „Gäste“ genannt. Ned wird die erste Gelegenheit zur Flucht nutzen, und Arronax wird mitgehen, wenn auch mit Bedauern: Der Gefangene sehnt sich nach Freiheit, der Gelehrte fürchtet sie. Am 24. Januar fährt der Nautilus dicht an der Insel Keeling vorbei, die Darwin besucht hat: Korallen, prachtvolle Kokospalmen, menschenleer. Dann geht es nordwestlich auf die Spitze Indiens zu. „Zivilisierte Länder!“, sagt Ned. „Ist da nicht der rechte Zeitpunkt?“ – „Nein, Ned. Er kommt nach Europa zurück, mag er uns dahin führen.“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Leuchte des Nautilus",
   "text": "Linsenförmige Ringe wie bei Leuchttürmen verstärken ihr Licht hundertfach und halten es in der richtigen Ebene. Das Licht entsteht im luftleeren Raum, daher ist es gleichmäßig und stark."
  },
  "bildLoesung": "bilder/kap07/k07_01b_die-insel-keeling.webp",
  "datei": "k07_l01.json"
 },
 {
  "id": "k07_l02",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 2,
  "titel": "Die Argonauten",
  "buch": "Bd. 2, Kap. 1 (zweiter Teil)",
  "bild": "bilder/kap07/k07_02_die-argonauten.webp",
  "szene": "Die Tage vergehen mit Spaziergängen auf der Plattform, mit Lesen und dem Tagebuch. Über dem Meer ziehen Seevögel: Albatrosse, die schreien wie ein Esel, Fregattvögel, die im reißenden Flug Fische von der Oberfläche holen, rotgesprenkelte Phaëtons. In den Netzen finden sich Karettschildkröten, vor den Fenstern Kofferfische mit Panzern aus echtem Knochen. Am 25. Januar bleibt der Nautilus den ganzen Tag an der Oberfläche. Gegen fünf Uhr abends begegnen Arronax und Conseil einer Flotte von mehreren hundert Argonauten. Die Alten hielten das zierliche Tierchen für ein Glückszeichen und nannten es Nautilus.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Über und unter dem Wasser: Wische jede Karte zu den Seevögeln oder zu den Meerestieren – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "voegel",
      "name": "Seevögel",
      "symbol": "🕊",
      "richtung": "links"
     },
     {
      "id": "meer",
      "name": "Meerestiere",
      "symbol": "🐢",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Albatros",
      "fach": "voegel"
     },
     {
      "text": "Fregattvogel",
      "fach": "voegel"
     },
     {
      "text": "Phaëton",
      "fach": "voegel"
     },
     {
      "text": "Meerschwalbe",
      "fach": "voegel"
     },
     {
      "text": "Karettschildkröte",
      "fach": "meer"
     },
     {
      "text": "Kofferfisch",
      "fach": "meer"
     },
     {
      "text": "Trigone",
      "fach": "meer"
     },
     {
      "text": "Argonaut",
      "fach": "meer"
     }
    ],
    "tipps": [
     "† Was fliegt und schreit, ist ein Vogel; Schildkröte, Fische und Argonaut leben im Wasser."
    ],
    "notiz": "Tiere des Indischen Ozeans (Bd. 2, Kap. 1): Über dem Meer: Albatrosse, die schreien wie ein Esel, Fregattvögel, die Fische von der Oberfläche fangen, Phaëtons und Meerschwalben. Im Meer: Karettschildkröten, Kofferfische mit Knochenpanzer, Trigonen mit Stacheln, und am 25. Januar eine Schar von mehreren hundert Argonauten.\n\nDie Argonauten: Von ihren acht Fühlfäden schwimmen sechs oben auf dem Wasser, zwei sind wie ein Segel aufgespannt. Dann befällt sie ein plötzlicher Schrecken. Wie auf ein Signal verschwinden alle Segel, die Arme ziehen sich ein, die Körper schrumpfen, die Muscheln ändern durch Umkehren ihren Schwerpunkt, und die ganze Flottille sinkt unter, alle in einem Augenblick."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Das Manöver der Argonauten: Ordne, was in einem Augenblick geschieht. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Sechs Fühlfäden schwimmen auf dem Wasser, zwei sind wie Segel aufgespannt."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Plötzlicher Schrecken, wie auf ein Signal."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Alle Segel verschwinden."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Die Arme ziehen sich ein, die Körper schrumpfen."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Die Muscheln kehren sich um und ändern ihren Schwerpunkt."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Die ganze Flottille sinkt unter."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Die Argonauten tauchen der Größe nach unter."
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst segeln, dann der Schrecken; Segel weg, Arme ein, Muschel umdrehen, sinken. Alle zugleich, nicht nach Größe."
    ]
   }
  ],
  "aufloesung": "Alles geschieht in einem Augenblick und so gemeinsam, wie es noch kein Schiffsgeschwader fertiggebracht hat. Cuvier vergleicht die gefältelte Spiralschale mit einer eleganten Schaluppe: ein Boot, das das Tier selbst gebaut hat und in dem es fährt, ohne daran festzuhängen. Am 26. Januar überquert der Nautilus unter dem 82. Meridian den Äquator. Den ganzen Tag folgt ihm eine Schar Haie und stößt gegen die Salonfenster; Ned möchte hinauf, doch der Nautilus hängt sie mit größerer Geschwindigkeit einfach ab.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Argonaut",
   "text": "Ein Weichtier aus der Familie von Kalmar und Tintenfisch. Es bewegt sich rückwärts, indem es Wasser durch eine Röhre ausstößt; zwei seiner acht Arme spannt es wie Segel. Die Alten nannten es Nautilus und hielten es für ein Glückszeichen. Sachinfo†: Die Schale bildet nur das Weibchen; das Segel-Bild ist eine alte Vorstellung."
  },
  "bildLoesung": "bilder/kap07/k07_02b_die-flottille-sinkt.webp",
  "datei": "k07_l02.json"
 },
 {
  "id": "k07_l03",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 3,
  "titel": "Das Milchmeer",
  "buch": "Bd. 2, Kap. 1 (Schluss)",
  "bild": "bilder/kap07/k07_03_das-milchmeer.webp",
  "szene": "Am 27. Januar fährt der Nautilus in den ungeheuren Golf von Bengalen. Gegen sieben Uhr abends gleitet er halb unter Wasser durch ein Meer, das bis zum Horizont aus Milch zu bestehen scheint. Der Sternenhimmel wirkt schwarz gegen das weiße Wasser. Conseil traut seinen Augen nicht. „Das Wasser hat sich doch nicht in Milch verwandelt?“ Ist es das Mondlicht? Doch der Mond ist erst seit zwei Tagen im Wachsen und steht noch unter dem Horizont.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Woher kommt das Weiß? Lege jede Beobachtung auf die Erklärung, die sie widerlegt oder stützt.",
    "tafeln": [
     {
      "id": "mond",
      "name": "Mondlicht"
     },
     {
      "id": "milch",
      "name": "Milch"
     },
     {
      "id": "tiere",
      "name": "Winzige Tierchen"
     }
    ],
    "karten": [
     {
      "text": "Der Mond steht noch unter dem Horizont",
      "passt": [
       {
        "tafel": "mond",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Der Mond ist erst seit zwei Tagen im Wachsen",
      "passt": [
       {
        "tafel": "mond",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Das Wasser hat sich nicht in Milch verwandelt",
      "passt": [
       {
        "tafel": "milch",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Myriaden farbloser Tierchen, wie Gallerte",
      "passt": [
       {
        "tafel": "tiere",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Haardünn und nicht länger als ein Fünftel Millimeter",
      "passt": [
       {
        "tafel": "tiere",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Manche hängen meilenweit zusammen",
      "passt": [
       {
        "tafel": "tiere",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Mondkarten gegen das Mondlicht, Conseils Satz gegen die Milch, alles über Tierchen für die Tierchen."
    ],
    "notiz": "Das Milchmeer (Bd. 2, Kap. 1): Mondlicht kann es nicht sein, denn der Mond ist erst seit zwei Tagen im Wachsen und steht noch unter dem Horizont. Conseil sagt selbst: Das Wasser hat sich nicht in Milch verwandelt. Arronax erklärt: Die weiße Farbe kommt von Myriaden Infusionstierchen, farblos, wie Gallerte, haardünn und nicht länger als ein Fünftel Millimeter. Manche hängen meilenweit zusammen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Arronax erklärt Conseil die Tierchen des Milchmeers.",
    "frage": "Ein Tierchen ist ein Fünftel Millimeter lang. Wie viele liegen hintereinander auf einem Zentimeter (10 mm)?",
    "vorText": "10 × 5 =",
    "nachText": "Tierchen",
    "loesung": 50,
    "stellen": 2,
    "tipps": [
     "Auf einen Millimeter passen fünf."
    ]
   }
  ],
  "aufloesung": "„Man nennt das ein Milchmeer“, erklärt Arronax, „wie man es oft an den Küsten von Amboina sieht.“ Manche Seefahrer sind mehr als vierzig Meilen weit über solche Milchmeere gefahren. Conseil versinkt in Gedanken; er rechnet wohl aus, wie viele Fünftel Millimeter in vierzig Quadratmeilen stecken. Lautlos gleitet der Nautilus durch das seifenartige Wasser. Gegen Mitternacht wird das Meer wieder dunkel, doch hinter ihnen leuchtet der Himmel noch lange wie von einem Nordlicht.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Milchmeer",
   "text": "Weite Flächen weißen Wassers, verursacht durch Myriaden farbloser, gallertartiger Tierchen, haardünn und höchstens ein Fünftel Millimeter lang. Sachinfo†: Das Phänomen ist heute durch Satellitenbilder belegt; man vermutet leuchtende Bakterien."
  },
  "bildLoesung": "bilder/kap07/k07_03b_nordlichtschimmer.webp",
  "datei": "k07_l03.json"
 },
 {
  "id": "k07_l04",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 4,
  "titel": "Ein neuer Vorschlag",
  "buch": "Bd. 2, Kap. 2 (erster Teil)",
  "bild": "bilder/kap07/k07_04_ein-neuer-vorschlag.webp",
  "szene": "Am 28. Januar taucht der Nautilus mittags auf, acht Meilen vor einem Land mit zweitausend Fuß hohen Bergen: Ceylon, die Perle an der Spitze Indiens. Nemo tritt mit dem Lieutenant in den Salon. „Die Insel Ceylon ist durch ihre Perlenfischereien berühmt. Würde es Ihnen angenehm sein, eine solche zu besuchen?“ Die Fischer sind noch nicht da; sie kommen erst im März in den Golf von Manaar. Dann arbeiten dreihundert Boote dreißig Tage lang, jedes mit zehn Ruderern und zehn Fischern. Die Taucher steigen auf zwölf Meter hinab, einen Stein zwischen den Füßen, und reißen mit einem kleinen Netz alle Muscheln los, die sie fassen können. „Ein trauriges Gewerbe“, sagt Arronax. Für eine Muschel mit Perle bekommen sie meist nur einen Sou.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Im März kommen die Perlenfischer in den Golf von Manaar.",
    "frage": "Dreihundert Boote, jedes mit zehn Ruderern und zehn Fischern. Wie viele Männer sind es zusammen?",
    "vorText": "300 × 20 =",
    "nachText": "Männer",
    "loesung": 6000,
    "stellen": 4,
    "tipps": [
     "Jedes Boot trägt zwanzig Männer."
    ],
    "notiz": "Die Perlenfischer von Ceylon (Bd. 2, Kap. 2): Im März kommen dreihundert Boote in den Golf von Manaar; jedes ist mit zehn Ruderern und zehn Fischern besetzt. Wie lange halten Taucher aus? Im Durchschnitt nach Nemo nur dreißig Sekunden. Manche Taucher bringen es auf siebenundfünfzig Sekunden, sehr geschickte auf siebenundachtzig, doch die sind selten. Der Engländer Parceval berichtet von einem Taucher, der fünf Minuten unter Wasser blieb; das hält Nemo für wenig glaubhaft."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wie lange halten die Taucher unter Wasser aus? Lege jede Zeit zu ihrer Gruppe.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Im Durchschnitt"
     },
     {
      "id": "g2",
      "label": "Manche Taucher"
     },
     {
      "id": "g3",
      "label": "Sehr geschickte, aber selten"
     },
     {
      "id": "g4",
      "label": "Parcevals Bericht (wenig glaubhaft)"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "30 Sekunden"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "57 Sekunden"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "87 Sekunden"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "5 Minuten"
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Durchschnitt am kürzesten, Parcevals Bericht am längsten (und wenig glaubhaft)."
    ]
   }
  ],
  "aufloesung": "„Sie fürchten sich doch nicht vor den Haifischen?“, fragt Nemo beiläufig. „Wir können unterwegs vielleicht einen erlegen; es ist eine recht interessante Jagd. Also auf morgen, in aller Frühe.“ Arronax spürt kalten Schweiß auf der Stirn. Einen Bären in den Bergen jagen, gern; aber Haie in ihrem eigenen Element? Er hofft, Conseil werde nicht mitgehen wollen, damit er sich entschuldigen kann. Doch Ned und Conseil kommen heiter herein: Nemo hat sie eingeladen, ganz wie ein Gentleman, und von Haien nichts gesagt.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Golf von Manaar",
   "text": "Meeresbucht im Nordwesten Ceylons, gebildet durch die Insel Manaar. Hier liegt eine Perlmuschelbank, die sich über zwanzig Meilen erstreckt. Die Fischereien gehören seit dem Vertrag von Amiens (1802) den Engländern."
  },
  "bildLoesung": "bilder/kap07/k07_04b_ceylon-in-sicht.webp",
  "datei": "k07_l04.json"
 },
 {
  "id": "k07_l05",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 5,
  "titel": "Was ist eine Perle?",
  "buch": "Bd. 2, Kap. 2 (zweiter Teil)",
  "bild": "bilder/kap07/k07_05_was-ist-eine-perle.webp",
  "szene": "Ned und Conseil setzen sich auf den Divan. „Mein Herr, was ist denn eigentlich eine Perle?“, fragt Ned. Arronax hat gerade das Buch eines Engländers über Ceylon gelesen und erklärt: Jeder sieht die Perle anders. Die schönste bildet die Perlenauster, deren Inneres mit Perlmutter ausgekleidet ist. Zum Kern hat jede Perle ein kleines hartes Körperchen, um das sich in einigen Jahren Schicht um Schicht Perlmutter legt. Und sortiert werden die Perlen mit elf Sieben, die verschieden viele Löcher haben.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Was ist eine Perle? Lege jede Antwort zu dem, der die Perle so sieht.",
    "tafeln": [
     {
      "id": "dichter",
      "name": "Dichter"
     },
     {
      "id": "orient",
      "name": "Orientalen"
     },
     {
      "id": "frauen",
      "name": "Frauen"
     },
     {
      "id": "chemiker",
      "name": "Chemiker"
     },
     {
      "id": "natur",
      "name": "Naturkundige"
     }
    ],
    "karten": [
     {
      "text": "Eine Träne des Meeres",
      "passt": [
       {
        "tafel": "dichter",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Ein fest gewordener Tautropfen",
      "passt": [
       {
        "tafel": "orient",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Ein Kleinod für Finger, Hals oder Ohr",
      "passt": [
       {
        "tafel": "frauen",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Phosphorsaures und kohlensaures Salz mit etwas Leim",
      "passt": [
       {
        "tafel": "chemiker",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Eine krankhafte Ausscheidung des Perlmutter-Organs",
      "passt": [
       {
        "tafel": "natur",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Träne: Dichter. Tautropfen: Orient. Schmuck: Frauen. Salze: Chemiker. Ausscheidung: Naturkundige."
    ],
    "notiz": "Was ist eine Perle? (Bd. 2, Kap. 2): Für den Dichter eine Träne des Meeres; für die Orientalen ein fest gewordener Tautropfen; für die Frauen ein Kleinod, das sie am Finger, am Hals oder am Ohr tragen; für den Chemiker eine Mischung von phosphorsaurem und kohlensaurem Salz mit ein wenig Leim; für den Naturkundigen eine krankhafte Ausscheidung des Organs, das bei einigen Muscheln die Perlmutter erzeugt.\n\nDie Siebe: Perlen, die in den Sieben mit zwanzig bis achtzig Löchern zurückbleiben, sind ersten Ranges; die bei hundert bis achthundert Löchern nicht durchfallen, bilden die zweite Sorte; für die dritte Sorte, die Saatperlen, braucht man Siebe mit neunhundert bis tausend Löchern."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Die Siebe: Welche Perlen bleiben in welchem Sieb? Lege jedes Sieb zu seiner Sorte.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Erste Sorte"
     },
     {
      "id": "g2",
      "label": "Zweite Sorte"
     },
     {
      "id": "g3",
      "label": "Saatperlen"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Sieb mit 20 bis 80 Löchern"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Sieb mit 100 bis 800 Löchern"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Sieb mit 900 bis 1000 Löchern"
     }
    ],
    "minZuege": 3,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Je weniger Löcher, desto größer die Löcher, desto größer die Perlen, die zurückbleiben."
    ]
   }
  ],
  "aufloesung": "Ned hat seiner Braut Kat Tender einmal ein Perlenhalsband für anderthalb Dollar gekauft. „Unechte Perlen“, lacht Arronax, „Glaskugeln, innen mit Fischschuppen-Essenz bestrichen.“ – „Vielleicht hat Kat Tender deshalb einen anderen geheiratet“, sagt Ned nachdenklich. Die schönste Perle aber, meint Arronax, besitzt Nemo selbst, im Glaskasten des Salons: gut zwei Millionen Franken wert. „Könnten wir morgen nicht eine gleiche finden?“, fragt Ned. Dann wagt Arronax die Frage: „Fürchten Sie sich vor den Haifischen?“ – „Ich, ein Harpunier von Profession?“ Und Conseil: „Wenn mein Herr den Haien trotzt, warum nicht auch sein treuer Diener?“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "gegenstand": "Perlensieb",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Perle",
   "text": "Perlmutter, die Kugelform annimmt, entweder an der Schale festsitzend oder frei im Fleisch der Muschel. Kern ist ein kleines hartes Körperchen, um das sich der Perlmutterstoff in konzentrischen Ringen legt. Der Preis richtet sich nach Größe, Form, Wasser, Farbe und „Orient“, dem schillernden Glanz."
  },
  "bildLoesung": "bilder/kap07/k07_05b_die-elf-siebe.webp",
  "datei": "k07_l05.json"
 },
 {
  "id": "k07_l06",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 6,
  "titel": "Die Riesenmuschel",
  "buch": "Bd. 2, Kap. 3 (erster Teil)",
  "bild": "bilder/kap07/k07_06_die-riesenmuschel.webp",
  "szene": "Um vier Uhr morgens weckt der Steward Arronax. Fünf Matrosen rudern die vier im Boot in der Dunkelheit nach Süden; nur alle zehn Sekunden fallen die Ruderschläge. Um sechs Uhr wird es plötzlich Tag, wie in den Tropen ohne Dämmerung. Das Meer ist leer, kein Fischer weit und breit. Über einem der höchsten Punkte der Perlenbank, nur einen Meter tief, fällt der Anker. Sie ziehen die Anzüge an, doch ohne Lampen: Ihr Licht könnte einen gefährlichen Bewohner anlocken, sagt Nemo. Statt Gewehren gibt er jedem eine Klinge für den Gürtel; Ned nimmt seine Harpune mit. Dann steigen sie auf ebenen Sand, anderthalb Meter tief, und folgen Nemo auf Pfaden, die nur er zu kennen scheint.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Über die Perlenbank: Ziehe den Weg der Taucher vom Boot durch alle Wegpunkte bis zur Grotte. Felsen und festsitzende Muscheln versperren den Weg.",
    "breite": 6,
    "hoehe": 10,
    "wegpunkte": [
     {
      "x": 0,
      "y": 0,
      "name": "Vom Boot auf ebenen Sand (1,5 m)"
     },
     {
      "x": 3,
      "y": 2,
      "name": "Fast ebener Boden (5 m)"
     },
     {
      "x": 1,
      "y": 4,
      "name": "Straße aus runden Felsstücken"
     },
     {
      "x": 4,
      "y": 5,
      "name": "Die Perlmuschelbank"
     },
     {
      "x": 5,
      "y": 7,
      "name": "Hoher Punkt: der Arm reicht über das Wasser"
     },
     {
      "x": 2,
      "y": 9,
      "name": "Die Grotte"
     }
    ],
    "sperren": [
     {
      "x": 1,
      "y": 1,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 2,
      "y": 1,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 4,
      "y": 1,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 2,
      "y": 3,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 3,
      "y": 3,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 0,
      "y": 5,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 2,
      "y": 6,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 3,
      "y": 6,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 4,
      "y": 8,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 1,
      "y": 8,
      "kurz": "▲",
      "name": "zugespitzte Felsen"
     },
     {
      "x": 3,
      "y": 5,
      "kurz": "◍",
      "name": "Perlmuscheln, fest angeheftet"
     },
     {
      "x": 4,
      "y": 6,
      "kurz": "◍",
      "name": "Perlmuscheln, fest angeheftet"
     },
     {
      "x": 1,
      "y": 9,
      "kurz": "▒",
      "name": "Felsen der Grotte"
     },
     {
      "x": 3,
      "y": 9,
      "kurz": "▒",
      "name": "Felsen der Grotte"
     }
    ],
    "zuglimitPuffer": 4,
    "minZuege": 21,
    "rasterHinweis": "† Raster vereinfacht; das Buch nennt nur die Folge der Wegstücke.",
    "tipps": [
     "† Erst nach rechts auf den ebenen Boden, dann links zur Felsstraße, rechts zur Bank, rechts hinauf zum hohen Punkt, dann links hinab zur Grotte."
    ],
    "notiz": "Der Weg (Bd. 2, Kap. 3): Vom Boot aus fassen sie anderthalb Meter tief Grund auf ebenem Sand. Nach zehn Minuten sind sie fünf Meter tief, der Boden wird fast eben. Dann wird aus dem Sand eine Straße mit runden Felsstücken. Gegen sieben Uhr betreten sie die Perlmuschelbank; die Muscheln sind mit braunem Byssus fest angeheftet. Danach steigt der Boden, bis Arronax’ Arm über den Meeresspiegel reicht. Zuletzt stoßen sie auf hohe, zugespitzte Felsen, und eine ungeheure Grotte öffnet sich."
   }
  ],
  "aufloesung": "Unter einem Gewölbe auf Säulen wie aus toskanischer Baukunst führt ein steiler Abhang in einen runden Schacht. Dort zeigt Nemo auf eine Riesen-Tridacne, eine Muschel von mehr als zwei Metern, größer als das Becken im Salon, schätzungsweise dreihundert Kilogramm schwer. Ihre Schalen stehen ein wenig offen. Nemo schiebt seinen Dolch dazwischen und hebt den Mantel des Tieres: Darunter liegt frei eine Perle so groß wie eine Kokosnuss, kugelrund, klar, von unschätzbarem Wert. Arronax streckt die Hand aus; Nemo hält ihn zurück und lässt die Schalen sich wieder schließen. Er lässt die Perle wachsen, Jahr um Jahr, eine Schicht nach der anderen, bis sie eines Tages in sein Museum kommt.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Tridacne",
   "text": "Riesenmuschel; die in der Grotte misst über zwei Meter und wiegt nach Arronax' Schätzung dreihundert Kilogramm. Eine solche Muschel enthält fünfzehn Kilo Fleisch. Mit ihrem Byssus ist sie an eine Granitplatte geheftet."
  },
  "bildLoesung": "bilder/kap07/k07_06b_die-perle-in-der-grotte.webp",
  "datei": "k07_l06.json"
 },
 {
  "id": "k07_l07",
  "kapitel": 7,
  "kapitelTitel": "Indischer Ozean und die Perle",
  "level": 7,
  "titel": "Der Perlentaucher",
  "buch": "Bd. 2, Kap. 3 (zweiter Teil)",
  "bild": "bilder/kap07/k07_07_der-perlentaucher.webp",
  "szene": "Zurück auf der Bank geht jeder, wie er will; Conseil hält grüßend seinen Helm an den von Arronax. Plötzlich bedeutet Nemo ihnen, sich zu ducken. Fünf Meter entfernt kommt ein Schatten herab: ein Mensch, ein armer Taucher aus Ceylon, der vor der großen Ernte eine kleine Nachlese halten will. Sein Kanu liegt über ihm vor Anker. Ein zugespitzter Stein, den er mit dem Fuß festhält, zieht ihn rasch hinab. Unten fällt er auf die Knie und füllt seinen Sack. Kaum ein Dutzend Muscheln schafft er bei einem Tauchgang, und wie viele davon sind ohne Perle! Eine halbe Stunde geht alles gut. Dann springt er entsetzt auf: Über ihm erscheint ein riesiger Schatten, ein Hai.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Ordne die Rettung des Perlentauchers. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Der Schwanz des Hais trifft den Taucher, er fällt zu Boden."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Nemo stellt sich dem Hai entgegen."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Ned Land kommt Nemo mit der Harpune zu Hilfe."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Nemo schneidet den Strick zum Stein durch."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Ein Tritt mit der Ferse trägt beide zur Oberfläche."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Nemo und Conseil reiben den Taucher, bis er die Augen aufschlägt."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Nemo drückt ihm ein Säckchen voll Perlen in die Hand."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Nemo schenkt ihm die große Perle aus der Grotte."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst die Gefahr, dann Nemo, dann Ned; danach der Strick, der Aufstieg, das Reiben und das Geschenk. Die große Perle bleibt in der Grotte."
    ],
    "notiz": "Die Rettung (Bd. 2, Kap. 3): Ein großer Hai stürzt auf den Taucher; der weicht dem Biss aus, wird aber vom Schwanz auf die Brust getroffen und fällt zu Boden. Nemo springt auf und stellt sich dem Hai entgegen. Als Nemo unter dem Tier zu Boden gedrückt wird, kommt Ned Land mit seiner Harpune zu Hilfe. Nemo steht unverletzt auf, schneidet den Strick durch, mit dem der Taucher an seinen Stein gebunden ist, nimmt ihn in die Arme, und ein Tritt mit der Ferse bringt beide zur Oberfläche. Im Kanu reiben Conseil und Nemo den Taucher kräftig, bis er die Augen aufschlägt. Dann zieht Nemo ein Säckchen voll Perlen aus der Tasche und drückt es ihm in die Hand. Die große Perle aus der Grotte lässt Nemo weiter wachsen."
   }
  ],
  "aufloesung": "Mit zitternder Hand nimmt der Taucher das Geschenk; er weiß nicht, welchen Wesen mit Kupferköpfen er Leben und Glück verdankt. Im Boot sagt Nemo als Erstes: „Dank, Meister Land.“ – „Es ist eine Vergeltung gewesen, Kapitän, und meine Schuldigkeit.“ Ein bleiches Lächeln, das ist alles. Der Hai war ein Schwarzflosser, über fünfundzwanzig Fuß lang. Arronax denkt an Nemos Kühnheit und an seine Hingabe für einen Menschen, gerade einen von denen, vor denen er sich unter das Meer geflüchtet hat. „Dieser Inder, Herr Professor“, antwortet Nemo bewegt, „ist Bewohner eines Landes von Unterdrückten, und ich bin noch, und werde es bis zu meinem letzten Atemzug sein, diesem Lande angehörig.“",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Freund der Perlentaucher"
  },
  "logbuch": {
   "titel": "Perlentaucher",
   "text": "Ohne Anzug steigen sie mit einem zugespitzten Stein hinab, den sie mit dem Fuß halten und der mit einem Strick am Boot befestigt ist. Im Durchschnitt halten sie nach Nemo nur dreißig Sekunden aus und reißen in dieser Zeit die Muscheln los."
  },
  "bildLoesung": "bilder/kap07/k07_07b_das-saeckchen-perlen.webp",
  "datei": "k07_l07.json"
 },
 {
  "id": "k08_l01",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 1,
  "titel": "Ins Rote Meer",
  "buch": "Bd. 2, Kap. 4 (erster Teil)",
  "bild": "bilder/kap08/k08_01_ins-rote-meer.webp",
  "szene": "Am 29. Januar verschwindet Ceylon am Horizont. Mit zwanzig Meilen in der Stunde schlängelt sich der Nautilus durch die Kanäle zwischen Malediven und Lakkadiven, an der Insel Kittan vorbei. Sechzehntausendzweihundertzwanzig Meilen seit Japan! Dann geht es nordnordwestlich ins Meer von Oman. „Der Persische Golf hat keinen Ausgang“, sagt Ned, „und das Rote Meer ist ebenso geschlossen; der Isthmus von Suez ist noch nicht durchstochen.“ – „Ich habe nicht gesagt, dass wir nach Europa fahren“, antwortet Arronax. „Wissen Sie, dass wir seit beinahe drei Monaten Gefangene sind?“ – „Ich zähle weder Tage noch Stunden.“ Ned brummt: „Wo Zwang ist, hört das Vergnügen auf.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Ins Rote Meer: Ziehe den Weg des Nautilus von den Lakkadiven durch alle Wegpunkte. Land und Riffe versperren den Weg.",
    "breite": 7,
    "hoehe": 9,
    "wegpunkte": [
     {
      "x": 6,
      "y": 8,
      "name": "Lakkadiven, Insel Kittan"
     },
     {
      "x": 6,
      "y": 3,
      "name": "Meer von Oman"
     },
     {
      "x": 6,
      "y": 1,
      "name": "Maskat in Sicht"
     },
     {
      "x": 3,
      "y": 3,
      "name": "Küste von Mahra und Hadramaut"
     },
     {
      "x": 2,
      "y": 5,
      "name": "Vor Aden"
     },
     {
      "x": 0,
      "y": 3,
      "name": "Durch Bab-el-Mandeb ins Rote Meer"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 0,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 1,
      "y": 0,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 2,
      "y": 0,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 3,
      "y": 0,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 4,
      "y": 0,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 2,
      "y": 1,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 3,
      "y": 1,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 4,
      "y": 1,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 6,
      "y": 0,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 2,
      "y": 2,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 3,
      "y": 2,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 1,
      "y": 2,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 1,
      "y": 3,
      "kurz": "A",
      "name": "Arabien"
     },
     {
      "x": 0,
      "y": 5,
      "kurz": "Af",
      "name": "Afrika"
     },
     {
      "x": 0,
      "y": 6,
      "kurz": "Af",
      "name": "Afrika"
     },
     {
      "x": 1,
      "y": 6,
      "kurz": "Af",
      "name": "Afrika"
     },
     {
      "x": 0,
      "y": 7,
      "kurz": "Af",
      "name": "Afrika"
     },
     {
      "x": 0,
      "y": 8,
      "kurz": "Af",
      "name": "Afrika"
     },
     {
      "x": 1,
      "y": 8,
      "kurz": "Af",
      "name": "Afrika"
     },
     {
      "x": 5,
      "y": 7,
      "kurz": "✳",
      "name": "Inselchen und Riffe"
     },
     {
      "x": 6,
      "y": 6,
      "kurz": "✳",
      "name": "Inselchen und Riffe"
     },
     {
      "x": 4,
      "y": 5,
      "kurz": "✳",
      "name": "Inselchen und Riffe"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "✳",
      "name": "Inselchen und Riffe"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "† Seekarte vereinfacht, Norden oben; das Buch nennt nur die Folge der Orte.",
    "tipps": [
     "† Erst nach Norden ins Meer von Oman bis Maskat, dann an der arabischen Küste nach Westen, hinunter nach Aden und durch die Enge nach Norden."
    ],
    "minZuege": 23,
    "notiz": "Die Fahrt (Bd. 2, Kap. 4): Vom Archipel der Lakkadiven, an der Insel Kittan vorbei, fährt der Nautilus nordnordwestlich ins Meer von Oman. Beim Verlassen dieses Meeres ist einen Augenblick Maskat zu sehen. Dann fährt er sechs Meilen entfernt an den arabischen Küsten von Mahra und Hadramaut entlang, in den Golf von Aden, am 6. Februar vor Aden, und am 7. Februar durch die Straße Bab-el-Mandeb ins Rote Meer."
   }
  ],
  "aufloesung": "Maskat zeigt sich nur einen Augenblick: weiße Häuser und Festungswerke zwischen schwarzen Felsen, Kuppeln und schlanke Minarette. Am 6. Februar liegt Aden vor ihnen, auf einem Vorgebirge, eine Art unzugängliches Gibraltar. Arronax glaubt, Nemo werde nun umkehren. Doch am 7. Februar fährt der Nautilus in die Straße Bab-el-Mandeb, zwanzig Meilen breit und nur zweiundfünfzig Kilometer lang, in einer Stunde hindurch, unter Wasser, denn zu viele Dampfer befahren sie. Zu Mittag schwimmt er auf dem Roten Meer.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Bab-el-Mandeb",
   "text": "Die Meerenge zwischen Arabien und Afrika, die den Golf von Aden mit dem Roten Meer verbindet; nach dem Buch zwanzig Meilen breit und zweiundfünfzig Kilometer lang."
  },
  "bildLoesung": "bilder/kap08/k08_01b_maskat.webp",
  "datei": "k08_l01.json"
 },
 {
  "id": "k08_l02",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 2,
  "titel": "Die Schwämme",
  "buch": "Bd. 2, Kap. 4 (zweiter Teil)",
  "bild": "bilder/kap08/k08_02_die-schwaemme.webp",
  "szene": "Kein Regen erfrischt das Rote Meer, kein großer Fluss speist es; die Verdunstung pumpt es jedes Jahr um anderthalb Meter Wasser aus. Am 8. Februar sieht Arronax die verfallene Stadt Mokka. Dann nähert sich der Nautilus der afrikanischen Küste. Bei geöffneten Läden ziehen Korallengebüsche und Felswände voller Tang vorbei, und überall wachsen Schwämme. Ein Schwamm, erklärt Arronax Conseil, ist keine Pflanze, sondern ein Tier der untersten Ordnung. Die Fischer geben den Formen Namen: Körbe, Kelche, Spindeln, Elendshorn, Löwenfuß, Pfauenschweif, Neptunshandschuhe.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Schwamm oder Fisch? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "schwamm",
      "name": "Schwämme",
      "symbol": "🧽",
      "richtung": "links"
     },
     {
      "id": "fisch",
      "name": "Fische",
      "symbol": "🐟",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Körbe",
      "fach": "schwamm"
     },
     {
      "text": "Kelche",
      "fach": "schwamm"
     },
     {
      "text": "Spindeln",
      "fach": "schwamm"
     },
     {
      "text": "Löwenfuß",
      "fach": "schwamm"
     },
     {
      "text": "Pfauenschweif",
      "fach": "schwamm"
     },
     {
      "text": "Neptunshandschuhe",
      "fach": "schwamm"
     },
     {
      "text": "Stechrochen",
      "fach": "fisch"
     },
     {
      "text": "Muräne",
      "fach": "fisch"
     },
     {
      "text": "Streifdecke",
      "fach": "fisch"
     },
     {
      "text": "Dromedar-Kofferfisch",
      "fach": "fisch"
     }
    ],
    "tipps": [
     "† Die Fischer benennen Schwämme nach Dingen: Korb, Kelch, Spindel, Löwenfuß, Pfauenschweif, Handschuh."
    ],
    "notiz": "Schwämme (Bd. 2, Kap. 4): Die Fischer geben den Schwämmen Namen nach ihrer Form: Körbe, Kelche, Spindeln, Elendshorn, Löwenfuß, Pfauenschweif, Neptunshandschuhe. In den Netzen fängt der Nautilus Fische wie Stechrochen, Muränen, Streifdecken und Dromedar-Kofferfische.\n\nDas Rote Meer wird durch keinen Regen erfrischt; durch die Verdunstung verliert es jährlich eine Schicht Wasser von anderthalb Metern."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Das Rote Meer wird durch keinen Regen erfrischt.",
    "frage": "Die Verdunstung nimmt ihm jedes Jahr anderthalb Meter Wasser. Wie viele Meter wären das in zehn Jahren?",
    "vorText": "1,5 × 10 =",
    "nachText": "Meter",
    "loesung": 15,
    "stellen": 2,
    "tipps": [
     "Zehnmal anderthalb."
    ]
   }
  ],
  "aufloesung": "Aus dem faserigen Gewebe der Schwämme träufeln unablässig kleine Wassertröpfchen. Gefischt werden sie mit dem Kratznetz oder von Hand; Taucher sind besser, denn ein unversehrt gewachsener Schwamm ist viel mehr wert. Ausgetrocknet wäre das Rote Meer längst, wäre es ein geschlossener See. Am 9. Februar fährt der Nautilus an seiner breitesten Stelle, hundertneunzig Meilen zwischen Suakin und Quonfodah. Mittags kommt Nemo auf die Plattform und bietet Arronax eine Zigarre an.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Schwamm",
   "text": "Nach Arronax ein Tier der untersten Ordnung, noch tiefer als die Koralle, kein Übergang zwischen Pflanze und Tier. Etwa dreihundert Arten; die feinsten wachsen im Mittelmeer, im griechischen Archipel, an Syriens Küsten und im Roten Meer."
  },
  "bildLoesung": "bilder/kap08/k08_02b_schwaemme-der-fischer.webp",
  "datei": "k08_l02.json"
 },
 {
  "id": "k08_l03",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 3,
  "titel": "Der Kanal der Alten",
  "buch": "Bd. 2, Kap. 4 (dritter Teil)",
  "bild": "bilder/kap08/k08_03_der-kanal-der-alten.webp",
  "szene": "„Gefällt Ihnen dieses Rote Meer?“, fragt Nemo. Die Geschichtsschreiber der Alten, erzählt er, nannten es abscheulich: Sandbänke, Stürme, ungastliche Inseln. Für ihre Barken aus Brettern, mit Stricken zusammengebunden, war es gefährlich; für ein modernes Schiff nicht mehr. Woher der Name? Nemo meint: vom hebräischen Wort „Edrom“ und von der besonderen Färbung des Wassers. In der Bucht von Tor hat er es rot wie einen Blutsee gesehen: ein purpurfarbener Stoff von winzigen Pflänzchen, Trichodesmion genannt. Und schon die Alten wollten Rotes Meer und Mittelmeer verbinden, freilich über den Nil.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Kanal der Alten: Ordne die Geschichte des Kanals vom Nil zum Roten Meer. Eine Karte gehört nicht dazu.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "7."
     },
     {
      "id": "g8",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Der Sage nach unter Sesostris begonnen."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Necho beginnt 615 vor Christus einen Kanal vom Nil durch die Ebene."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Darius führt ihn fort."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Ptolemäus II. vollendet ihn wahrscheinlich."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Bis zu den Antoninen dient er dem Handel."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Kalif Omar stellt ihn wieder her."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Kalif Almansor lässt ihn 761 oder 762 verschütten."
     },
     {
      "id": "k8",
      "platz": "g8",
      "text": "Bonaparte findet in der Wüste seine Spuren."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Herr Lesseps gräbt den Nil-Kanal wieder aus."
     }
    ],
    "minZuege": 8,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst die Pharaonen, dann Perser und Griechen, dann Römer, dann die Kalifen, zuletzt Bonaparte. Lesseps baut einen neuen Kanal ohne Nil."
    ],
    "notiz": "Der Kanal der Alten (Bd. 2, Kap. 4): Der Sage nach wurde der Kanal vom Nil zum Roten Meer unter Sesostris begonnen. Sicher ist, dass Necho 615 vor Christus einen Kanal begann, der, vom Nil gespeist, durch die Ebene führte. Darius führte ihn fort, wahrscheinlich vollendete ihn Ptolemäus II. Bis zur Zeit der Antonine diente er dem Handel, versandete dann und wurde vom Kalifen Omar wiederhergestellt; 761 oder 762 ließ ihn der Kalif Almansor verschütten. Bonaparte fand in der Wüste von Suez seine Spuren. Herr Lesseps baut einen ganz neuen Kanal, der die beiden Meere direkt verbindet."
   }
  ],
  "aufloesung": "Was die Alten nicht vermochten, vollendet Herr Lesseps: einen Kanal, der den Weg von Cadix nach Indien um neuntausend Kilometer abkürzt. „Sie dürfen stolz auf Ihren Landsmann sein“, sagt Nemo mit überraschender Wärme. „Solch ein Mann gereicht einer Nation mehr zum Ruhm als die größten Feldherren.“ Leider könne er nicht durch den Kanal fahren. „Aber übermorgen, wenn wir im Mittelmeer sind, sehen Sie die langen Dämme von Port Said.“ – „Im Mittelmeer? Übermorgen? Um Afrika herum?“ – „Wer sagt, dass wir um das Kap der Guten Hoffnung fahren? Nicht über den Isthmus, sondern unter ihm hindurch.“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Suezkanal",
   "text": "Durch Ferdinand de Lesseps gebaut; verbindet Rotes Meer und Mittelmeer und kürzt den Seeweg von Cadix nach Indien nach dem Buch um neuntausend Kilometer. Sachinfo†: eröffnet 1869, ein Jahr nach der Reise."
  },
  "bildLoesung": "bilder/kap08/k08_03b_die-rote-bucht.webp",
  "datei": "k08_l03.json"
 },
 {
  "id": "k08_l04",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 4,
  "titel": "Die beringten Fische",
  "buch": "Bd. 2, Kap. 4 (Schluss)",
  "bild": "bilder/kap08/k08_04_die-beringten-fische.webp",
  "szene": "„Es gibt eine Durchfahrt?“ – „Eine unterirdische, die ich den Arabischen Tunnel genannt habe. Sie beginnt unterhalb von Suez und endet im Golf von Pelusium.“ – „Aber auf dem Isthmus ist nur Flugsand!“ – „Bis zu einer gewissen Tiefe. Fünfzig Meter tief liegt eine unerschütterlich feste Felsschicht.“ Gefunden hat Nemo sie, sagt er, mehr durch Überlegung als durch Zufall. Und weil zwischen Menschen, die sich nicht mehr trennen dürfen, kein Geheimnis besteht, erzählt er, wie.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Wo leben sie? Wische jede Art zu „In beiden Meeren“ oder „Nur Rotes und Indisches Meer“ – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "beide",
      "name": "In beiden Meeren",
      "symbol": "⇄",
      "richtung": "links"
     },
     {
      "id": "rot",
      "name": "Nur Rotes und Indisches Meer",
      "symbol": "🔴",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Streifdecken",
      "fach": "beide"
     },
     {
      "text": "Schlangenfische",
      "fach": "beide"
     },
     {
      "text": "Meeradler",
      "fach": "beide"
     },
     {
      "text": "Barsche",
      "fach": "beide"
     },
     {
      "text": "Kalmar nach d’Orbigny",
      "fach": "rot"
     },
     {
      "text": "Kofferfische",
      "fach": "rot"
     }
    ],
    "tipps": [
     "† Nemos Beweisfische leben in beiden Meeren; Kalmar und Kofferfische nennt das Buch eigentümlich für Rotes und Indisches Meer."
    ],
    "notiz": "Nemos Beweis (Bd. 2, Kap. 4): Nemo hatte bemerkt, dass es im Roten und im Mittelländischen Meer gewisse völlig gleiche Fischarten gibt: Streifdecken, Schlangenfische, Meeradler, Barsche. Daraus folgte die Frage, ob eine Verbindung bestehe. Wenn ja, musste die Strömung wegen der verschiedenen Höhe des Meeresspiegels vom Roten zum Mittelmeer gehen. Er fing bei Suez viele Fische, legte ihnen einen kupfernen Ring an den Schwanz und warf sie wieder ins Meer. Einige Monate später fing er an der syrischen Küste etliche beringte Fische wieder. Dann suchte er die Durchfahrt mit dem Nautilus.\n\nNach dem Buch sind der Kalmar nach d’Orbigny dem Roten Meer und die Kofferfische dem Roten und Indischen Meer eigentümlich."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Nemos Beweis: Ordne, wie er die Durchfahrt fand. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Gleiche Fischarten im Roten Meer und im Mittelmeer bemerkt."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Frage: Gibt es eine Verbindung?"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Strömung müsste vom Roten zum Mittelmeer gehen, wegen der Höhe des Meeresspiegels."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Fische bei Suez gefangen, mit einem Kupferring am Schwanz wieder freigelassen."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Monate später beringte Fische an der Küste Syriens gefangen."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Mit dem Nautilus die Durchfahrt gesucht."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Er fragt die Fischer von Suez nach dem Weg."
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Beobachten, fragen, überlegen, beringen, wiederfinden, suchen. Gefragt hat Nemo niemanden."
    ]
   }
  ],
  "aufloesung": "„Damit war die Verbindung der beiden Meere bewiesen“, sagt Nemo. „Ich suchte sie mit meinem Nautilus, wagte mich hinein, und bald werden Sie ebenfalls durch meinen Arabischen Tunnel fahren!“ Am Abend erzählt Arronax den Gefährten davon. Conseil klatscht in die Hände, Ned zuckt die Achseln: „Ein Tunnel unter dem Meer! Wer hat so etwas je gehört?“ – „Hatten Sie jemals vom Nautilus gehört?“, fragt Conseil. „Nein, und doch existiert er.“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Beringen",
   "text": "Nemo markiert Fische mit einem Kupferring am Schwanz, lässt sie frei und fängt sie Monate später anderswo wieder. Sachinfo†: So erforschen Biologen bis heute die Wanderungen von Fischen und Vögeln."
  },
  "bildLoesung": "bilder/kap08/k08_04b_der-kupferring.webp",
  "datei": "k08_l04.json"
 },
 {
  "id": "k08_l05",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 5,
  "titel": "Der Dugong",
  "buch": "Bd. 2, Kap. 5 (erster Teil)",
  "bild": "bilder/kap08/k08_05_der-dugong.webp",
  "szene": "Am Abend zieht Dschidda vorbei, das große Handelshaus Arabiens. Am 10. Februar mittags sitzen die drei auf der Plattform. „Sehen Sie da etwas?“, fragt Ned. Eine Masse bewegt sich auf dem Wasser, lang und schwärzlich, wie eine Klippe. „Noch ein Nautilus?“, fragt Conseil. „Es schwimmt! Es taucht unter!“, ruft Ned. „Es hat nicht den gespaltenen Schwanz der Wale, und seine Flossen sehen aus wie verstümmelte Glieder. Es liegt auf dem Rücken!“ – „Eine Sirene“, ruft Conseil, „eine echte Sirene!“ Was ist es?",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Was schwimmt da? Lege jede Beobachtung auf die Erklärung, die sie widerlegt oder stützt.",
    "tafeln": [
     {
      "id": "wal",
      "name": "Ein Wal"
     },
     {
      "id": "sirene",
      "name": "Eine Sirene"
     },
     {
      "id": "manati",
      "name": "Ein Manati"
     },
     {
      "id": "dugong",
      "name": "Ein Dugong"
     }
    ],
    "karten": [
     {
      "text": "Es hat nicht den gespaltenen Schwanz der Wale",
      "passt": [
       {
        "tafel": "wal",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Ned kennt die Bewegungen der Wale – diese sind es nicht",
      "passt": [
       {
        "tafel": "wal",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„Eine Sirene ist’s nicht“, sagt Arronax",
      "passt": [
       {
        "tafel": "sirene",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Zwei lange, spitze Zähne im Oberkiefer",
      "passt": [
       {
        "tafel": "manati",
        "art": "widerlegt"
       },
       {
        "tafel": "dugong",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Die Seitenflossen enden in wirklichen Fingern",
      "passt": [
       {
        "tafel": "dugong",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Im Roten Meer gibt es kaum noch Tiere dieser Art",
      "passt": [
       {
        "tafel": "dugong",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Schwanz und Bewegung gegen den Wal, Arronax’ Satz gegen die Sirene, die Zähne gegen den Manati; Finger und Seltenheit für den Dugong."
    ],
    "notiz": "Was ist es? (Bd. 2, Kap. 5): Ned: Es hat nicht den zweispaltigen Schwanz der Wale; er kennt die Bewegungen der Wale gut, und dies sind sie nicht. Conseil ruft „eine Sirene“; Arronax: „Eine Sirene ist’s nicht, aber ein merkwürdiges Geschöpf, von dem es kaum noch einige Exemplare im Roten Meer gibt: ein Dugong.“ Der Dugong ähnelt dem Manati; seine Seitenflossen enden in wirklichen Fingern. Vom Manati unterscheidet er sich durch zwei lange, spitze Zähne im Oberkiefer."
   }
  ],
  "aufloesung": "„Ein Dugong“, sagt Arronax, das Tier, aus dem die Fabel Sirenen gemacht hat. Neds Augen glänzen. Nemo erlaubt ihm die Jagd. Conseil fragt ernst: „Wenn dies das Letzte seiner Art wäre, wäre es nicht besser, es zu schonen, im Interesse der Wissenschaft?“ – „Vielleicht“, sagt Ned, „aber im Interesse der Küche ist's besser, es zu erlegen.“ Eine Stunde dauert die Verfolgung; einmal stürzt sich der sieben Meter lange Dugong auf das Boot und hebt es fast aus dem Wasser, doch der Bootsführer verhindert das Kentern. Am Ende bringt Ned das Tier zur Strecke; es wiegt fünftausend Kilogramm. Abends steht sein Fleisch auf dem Tisch.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Dugong",
   "text": "Ein Meeressäugetier aus der Ordnung der Sirenen, verwandt mit dem Manati; länglicher Leib, sehr langer Schwanz, Seitenflossen mit wirklichen Fingern, zwei lange spitze Zähne im Oberkiefer. Schon nach dem Buch selten. Sachinfo†: Der Dugong steht heute weltweit unter Schutz."
  },
  "bildLoesung": "bilder/kap08/k08_05b_conseils-einwand.webp",
  "datei": "k08_l05.json"
 },
 {
  "id": "k08_l06",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 6,
  "titel": "Der schwimmende Leuchtturm",
  "buch": "Bd. 2, Kap. 5 (zweiter Teil)",
  "bild": "bilder/kap08/k08_06_der-schwimmende-leuchtturm.webp",
  "szene": "Am 11. Februar lässt sich ein Schwarm ägyptischer Seeschwalben auf dem Nautilus nieder. Das Wasser wird weniger salzig, je näher Suez kommt. Gegen fünf Uhr abends liegt Kap Ras Mohammed im Norden, das Ende des peträischen Arabiens. Der Nautilus fährt durch die Enge von Jubal in den Golf von Suez. Um sechs Uhr zieht er an Tor vorbei, dessen Bucht rot schimmert. Die Nacht bricht an, still, nur Pelikane rufen. Arronax hält es vor Ungeduld nicht mehr aus.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Abend vor Suez: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Gegen fünf Uhr: Kap Ras Mohammed im Norden."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Durch die Enge von Jubal in den Golf von Suez."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Sechs Uhr: an Tor vorbei, die Bucht schimmert rot."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Acht bis neun Uhr: einige Meter unter Wasser, die Enge wird schmaler."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Viertel nach neun: auftauchen, ein blasses Licht im Nebel."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Nemo: „Der schwimmende Leuchtturm von Suez.“"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Der Nautilus legt im Hafen von Suez an."
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Nach der Uhrzeit ordnen. Anlegen will Nemo nirgends."
    ],
    "notiz": "Der Abend (Bd. 2, Kap. 5): Gegen fünf Uhr abends liegt Kap Ras Mohammed im Norden. Der Nautilus fährt durch die Enge von Jubal in den Golf von Suez. Um sechs Uhr fährt er bei Tor vorbei, dessen Bucht rot gefärbt erscheint. Von acht bis neun Uhr bleibt er einige Meter unter Wasser; die Enge wird immer schmaler. Um Viertel nach neun taucht er auf; eine Meile entfernt ein blasses Licht im Nebel. Nemo: „Der schwimmende Pharus von Suez.“ Anlegen tut der Nautilus nicht; er taucht zehn Meter tief."
   }
  ],
  "aufloesung": "„Wir werden gleich zur Mündung des Tunnels gelangen“, sagt Nemo. „Die Fahrt ist schwierig; darum übernehme ich selbst die Leitung.“ Die Luke schließt sich, die Wasserbehälter füllen sich, der Nautilus taucht zehn Meter hinab. „Wäre es Ihnen gefällig, mich ins Steuerhaus zu begleiten?“ – „Ich wagte nicht, Sie darum zu bitten.“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Pharus",
   "text": "Altes Wort für Leuchtturm, nach dem Leuchtturm auf der Insel Pharos vor Alexandria. Vor Suez lag ein schwimmender Pharus, ein Leuchtschiff."
  },
  "bildLoesung": "bilder/kap08/k08_06b_das-steuerhaus.webp",
  "datei": "k08_l06.json"
 },
 {
  "id": "k08_l07",
  "kapitel": 8,
  "kapitelTitel": "Rotes Meer und Arabischer Tunnel",
  "level": 7,
  "titel": "Der Arabische Tunnel",
  "buch": "Bd. 2, Kap. 5 (Schluss)",
  "bild": "bilder/kap08/k08_07_der-arabische-tunnel.webp",
  "szene": "Das Steuerhaus misst sechs Fuß im Geviert. In der Mitte dreht sich ein senkrechtes Rad, vier Fenster mit Linsengläsern blicken in alle Richtungen. Elektrische Drähte verbinden es mit dem Maschinenraum; ein Knopfdruck, und die Schraube wird langsamer. Eine Stunde lang fährt der Nautilus wenige Meter entfernt an einer hohen, steilen Felswand entlang. Nemo lässt den Kompass nicht aus den Augen; auf einen Wink ändert der Steuermann die Richtung. Um Viertel nach zehn nimmt Nemo selbst das Rad. Vor ihnen öffnet sich eine breite, finstere, tiefe Galerie.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Der Arabische Tunnel: Ziehe den Weg des Nautilus vom Leuchtturm durch alle Wegpunkte ins Mittelmeer.",
    "breite": 5,
    "hoehe": 10,
    "wegpunkte": [
     {
      "x": 3,
      "y": 9,
      "name": "Schwimmender Leuchtturm von Suez"
     },
     {
      "x": 0,
      "y": 7,
      "name": "An der steilen Felswand entlang"
     },
     {
      "x": 2,
      "y": 4,
      "name": "Eingang der Galerie: Nemo nimmt das Steuer"
     },
     {
      "x": 2,
      "y": 0,
      "name": "Golf von Pelusium: das Mittelmeer"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 0,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 1,
      "y": 0,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 0,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 0,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 0,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 1,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 0,
      "y": 2,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 1,
      "y": 2,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 2,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 2,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 0,
      "y": 3,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 1,
      "y": 3,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 3,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 3,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 0,
      "y": 4,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 5,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 4,
      "y": 6,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 2,
      "y": 6,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 2,
      "y": 7,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 1,
      "y": 9,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 0,
      "y": 9,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 7,
      "kurz": "✳",
      "name": "Korallengerüste"
     },
     {
      "x": 4,
      "y": 8,
      "kurz": "✳",
      "name": "Korallengerüste"
     }
    ],
    "zuglimitPuffer": 3,
    "rasterHinweis": "† Raster vereinfacht, unten Suez, oben das Mittelmeer.",
    "tipps": [
     "† Erst nach links zur Felswand, dann hinauf zum Eingang der Galerie und geradeaus hindurch."
    ],
    "minZuege": 14,
    "notiz": "Im Tunnel (Bd. 2, Kap. 5): Eine Stunde lang fährt der Nautilus wenige Meter entfernt an einer hohen, sehr steilen Felswand entlang. Um Viertel nach zehn nimmt Nemo selbst das Steuer; eine breite, finstere, tiefe Galerie öffnet sich, und der Nautilus fährt hinein. Die Strömung reißt ihn ins Mittelländische Meer; der Tunnel endet im Golf von Pelusium."
   }
  ],
  "aufloesung": "Zu beiden Seiten braust es: Das Wasser des Roten Meeres stürzt durch den abfallenden Tunnel ins Mittelmeer, und der Nautilus fliegt pfeilschnell mit der Strömung, so sehr die Maschine auch bremst. An den Wänden sieht Arronax nur noch leuchtende Striche, Feuerstreifen im elektrischen Licht. Sein Herz klopft so, dass er die Hand darauflegen muss. Um zehn Uhr fünfunddreißig tritt Nemo vom Rad zurück: „Das Mittelländische Meer.“ In weniger als zehn Minuten hat die Strömung den Nautilus unter dem Isthmus von Suez hindurchgetragen.",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Durch den Arabischen Tunnel"
  },
  "logbuch": {
   "titel": "Arabischer Tunnel",
   "text": "Nemos Name für eine natürliche Durchfahrt unter dem Isthmus von Suez, von unterhalb Suez bis zum Golf von Pelusium, in fünfzig Metern Tiefe im festen Fels. Sachinfo†: Einen solchen Tunnel gibt es in Wirklichkeit nicht; er ist Vernes Erfindung."
  },
  "bildLoesung": "bilder/kap08/k08_07b_das-mittelmeer.webp",
  "datei": "k08_l07.json"
 },
 {
  "id": "k09_l01",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 1,
  "titel": "Neds Plan",
  "buch": "Bd. 2, Kap. 6 (erster Teil)",
  "bild": "bilder/kap09/k09_01_neds-plan.webp",
  "szene": "Am 12. Februar taucht der Nautilus bei Tagesanbruch auf; drei Meilen südlich liegt Pelusium. „Das glaub' ich nicht“, sagt Ned. Doch mit seinen scharfen Augen erkennt er die Dämme von Port Said. „Ihr Kapitän ist ein Mann, wie es keinen mehr gibt. Wir sind im Mittelmeer. So wollen wir von unseren Angelegenheiten plaudern, aber so, dass niemand uns hört.“ Die drei setzen sich neben die Leuchte. „Wir sind in Europa“, sagt Ned, „und ich verlange, den Nautilus zu verlassen.“ Arronax will den Gefährten nicht im Weg stehen, und doch fällt es ihm schwer: Nirgends könnte er seine Meeresstudien so fortsetzen. „Würden Sie die Freiheit annehmen, wenn Nemo sie Ihnen heute anböte?“ – „Ich weiß nicht.“ Conseil hat keine Meinung: Er denkt wie sein Herr.",
  "sternzeit": 35,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Neds Plan: Wann schwimmen, wann das Boot? Wische jede Bedingung – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "schwimmen",
      "name": "Schwimmen",
      "symbol": "🏊",
      "richtung": "links"
     },
     {
      "id": "boot",
      "name": "Mit dem Boot",
      "symbol": "⛵",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Das Ufer ist nahe genug",
      "fach": "schwimmen"
     },
     {
      "text": "Der Nautilus fährt an der Oberfläche",
      "fach": "schwimmen"
     },
     {
      "text": "Das Ufer ist zu fern",
      "fach": "boot"
     },
     {
      "text": "Der Nautilus fährt unter Wasser",
      "fach": "boot"
     },
     {
      "text": "Ned kann das Boot führen",
      "fach": "boot"
     },
     {
      "text": "Die Zapfen lösen, ohne dass der Steuermann es merkt",
      "fach": "boot"
     }
    ],
    "tipps": [
     "† Nah und oben: schwimmen. Fern oder unten: das Boot."
    ],
    "notiz": "Neds Plan (Bd. 2, Kap. 6): Eine günstige Gelegenheit wäre eine dunkle Nacht nahe einer europäischen Küste. Schwimmen will Ned, wenn sie einem Ufer nahe genug sind und der Nautilus an der Oberfläche fährt. Sind sie zu fern oder fährt der Nautilus unter Wasser, will er das Boot nehmen; er versteht es zu führen. Sie würden sich hineinschleichen, die Zapfen lösen und auftauchen, ohne dass der Steuermann vorne es bemerkt."
   }
  ],
  "aufloesung": "„Auf den guten Willen des Kapitäns darf man nicht rechnen“, gibt Arronax zu. „Die Klugheit rät, die erste Gelegenheit zu nutzen. Nur muss sie ernsthaft sein: Unser erster Versuch muss glücken.“ Eine günstige Gelegenheit, sagt Ned, wäre eine dunkle Nacht nahe einer europäischen Küste. „Ich denke“, sagt Arronax, „ich sage nicht hoffe, dass sich diese Gelegenheit nicht ergeben wird.“ Und so ist es: Der Nautilus bleibt meist tief und weit vom Land.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Port Said",
   "text": "Hafenstadt am Nordende des Suezkanals; Ned erkennt vom Meer aus ihre langen Dämme."
  },
  "bildLoesung": "bilder/kap09/k09_01b_die-daemme-von-port-said.webp",
  "datei": "k09_l01.json"
 },
 {
  "id": "k09_l02",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 2,
  "titel": "Der Taucher Nicolas",
  "buch": "Bd. 2, Kap. 6 (zweiter Teil)",
  "bild": "bilder/kap09/k09_02_der-taucher-nicolas.webp",
  "szene": "Am 14. Februar fährt der Nautilus Richtung Kreta. Die Insel war, als Arronax sich einschiffte, in vollem Aufstand gegen die türkische Herrschaft. Abends ist er mit Nemo allein im Salon. Nemo lässt die Läden öffnen und beobachtet aufmerksam das Wasser. Da erscheint mitten im Meer ein Mann mit einem Ledergurt um die Hüfte, kein Toter, sondern ein lebendiger Schwimmer. „Ein Schiffbrüchiger! Den müssen wir retten!“ Nemo antwortet nicht, sondern winkt dem Mann. Der winkt zurück und taucht auf. „Beunruhigen Sie sich nicht. Es ist der kühne Taucher Nicolas vom Kap Matapan, auf allen Kykladen bekannt.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Die Nacht vor Kreta: Ordne, was Arronax sieht und hört. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Nicolas erscheint vor dem Fenster."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Nemo winkt, der Taucher erwidert."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Nemo füllt einen eisenbeschlagenen Koffer mit Goldstangen."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Er schreibt eine Adresse in neugriechischer Schrift auf den Deckel."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Vier Männer schieben den Koffer hinaus."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Das Boot wird ins Meer gelassen."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Zwei Stunden später wird es wieder heraufgezogen."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Nemo erklärt Arronax, wohin das Gold geht."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst der Taucher, dann das Gold, die Adresse, die Männer, das Boot hinab und wieder herauf. Erklären tut Nemo nichts."
    ],
    "notiz": "Die Nacht vor Kreta (Bd. 2, Kap. 6): Mitten im Wasser erscheint der Taucher Nicolas vom Kap Matapan. Nemo winkt ihm, der Taucher erwidert und taucht auf. Dann öffnet Nemo einen eisenbeschlagenen Koffer mit der Kupferplatte „Mobilis in mobili“ und füllt ihn mit Goldstangen: mehr als tausend Kilogramm Gold, fast fünf Millionen Franken. Er schreibt eine Adresse in neugriechischer Schrift auf den Deckel. Vier Männer schieben den Koffer mühsam aus dem Salon. Nemo erklärt nichts und wünscht gute Nacht. Später wird das Boot ins Meer gelassen und zwei Stunden danach wieder heraufgezogen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Arronax schätzt den Inhalt des Koffers.",
    "frage": "Tausend Kilogramm Gold, fast fünf Millionen Franken. Wie viele Franken sind das für ein Kilogramm?",
    "vorText": "5 000 000 : 1000 =",
    "nachText": "Franken",
    "loesung": 5000,
    "stellen": 4,
    "tipps": [
     "Streiche bei fünf Millionen drei Nullen."
    ]
   }
  ],
  "aufloesung": "„Und Sie sagten, Herr Professor?“ – „Ich habe nichts gesagt, Kapitän.“ – „Dann erlauben Sie mir, Ihnen gute Nacht zu wünschen.“ Arronax findet keinen Schlaf. Welche Verbindung besteht zwischen dem Taucher und dem Gold? Wohin gingen die Millionen? Am Morgen fragt Ned nur: „Aber woher bekommt er diese Millionen?“ Darauf weiß niemand eine Antwort.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Mobilis in mobili",
   "text": "Der Wahlspruch des Nautilus, auf einer Kupferplatte am Koffer: „Beweglich im Beweglichen“."
  },
  "bildLoesung": "bilder/kap09/k09_02b_der-goldkoffer.webp",
  "datei": "k09_l02.json"
 },
 {
  "id": "k09_l03",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 3,
  "titel": "Siedendes Wasser",
  "buch": "Bd. 2, Kap. 6 (Schluss)",
  "bild": "bilder/kap09/k09_03_siedendes-wasser.webp",
  "szene": "Am nächsten Nachmittag wird es im Salon unerträglich heiß. Arronax muss sein Byssuskleid ablegen. Das Manometer zeigt sechzig Fuß Tiefe; ein Brand an Bord? Nemo tritt ans Thermometer: „Zweiundvierzig Grad. Die Hitze kommt von außen. Wir fahren in siedendem Wasser.“ Die Läden öffnen sich: Das Meer ist weiß, Schwefeldämpfe wirbeln, das Wasser sprudelt wie in einem Kessel. „Nächst der Insel Santorin“, sagt Nemo, „im Kanal zwischen Nea Kamenni und Palea Kamenni. In vulkanischen Gegenden ist nie etwas fertig.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Inseln aus Feuer: Lege jedes Ereignis bei Santorin auf seine Zeit.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Jahr 19"
     },
     {
      "id": "g2",
      "label": "Jahr 69"
     },
     {
      "id": "g3",
      "label": "3. Februar 1866"
     },
     {
      "id": "g4",
      "label": "6. Februar 1866"
     },
     {
      "id": "g5",
      "label": "10. März 1866"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Die Insel Theia taucht auf."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Theia erscheint wieder."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Georgsinsel taucht aus den Schwefeldämpfen."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Sie vereinigt sich mit Nea Kamenni."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Das Inselchen Reka erscheint."
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Theia zweimal in alter Zeit; 1866 erst die Georgsinsel, drei Tage später ihre Vereinigung, im März Reka."
    ],
    "notiz": "Santorin (Bd. 2, Kap. 6): Im Jahr 19 unserer Zeitrechnung zeigte sich die neue Insel Theia; sie versank und erschien im Jahr 69 wieder. Am 3. Februar 1866 tauchte die Georgsinsel aus den Schwefeldämpfen auf und vereinigte sich am 6. Februar mit Nea Kamenni. Sieben Tage danach erschien das Inselchen Aphroessa. Am 10. März zeigte sich noch das kleinere Inselchen Reka."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Nemo hat 1866 alles selbst beobachtet.",
    "frage": "Sieben Tage nach dem 6. Februar erscheint das Inselchen Aphroessa. An welchem Februartag?",
    "vorText": "6 + 7 =",
    "nachText": ". Februar",
    "loesung": 13,
    "stellen": 2,
    "tipps": [
     "Zähle vom 6. sieben Tage weiter."
    ]
   }
  ],
  "aufloesung": "Aphroessa war rund, dreihundert Fuß im Durchmesser und dreißig Fuß hoch, aus schwarzer, glasartiger Lava. Nemo war damals selbst in diesen Meeren und hat alles beobachtet. Seit 1866 sind acht kleine Lava-Eilande vor Palea Kamenni aufgetaucht; bald werden Nea und Palea eins sein. Das weiße Meer färbt sich rot von Eisensalz, scharlachrote Flammen überstrahlen das elektrische Licht. „Man kann es nicht länger aushalten.“ – „Nein, das wäre nicht klug“, sagt Nemo gelassen. Nach einer Viertelstunde atmen sie an der Oberfläche wieder auf.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Santorin",
   "text": "Vulkaninsel im griechischen Archipel. Zwischen Nea Kamenni und Palea Kamenni entstehen nach Nemo immer neue Lava-Eilande. Sachinfo†: Der Ausbruch von 1866 ist historisch belegt."
  },
  "bildLoesung": "bilder/kap09/k09_03b_feuer-unter-dem-meer.webp",
  "datei": "k09_l03.json"
 },
 {
  "id": "k09_l04",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 4,
  "titel": "Das blaue Meer",
  "buch": "Bd. 2, Kap. 7 (erster Teil)",
  "bild": "bilder/kap09/k09_04_das-blaue-meer.webp",
  "szene": "Das Mittelmeer, das „große Meer“ der Hebräer, das „unser Meer“ der Römer: Orangen, Aloe, Pinien an den Ufern, reine Luft. Doch Arronax sieht es nur wie ein Reisender im Eilzug, der den Horizont sieht, nicht die Dinge vorn. Nemo zeigt sich während der ganzen Eilfahrt nicht ein einziges Mal; zwischen den allzu nahen Küsten Europas und Afrikas ist es ihm zu eng. Im Licht der Leuchte halten sich nur die kräftigsten Tiere einige Augenblicke neben dem Nautilus.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Fisch oder Säugetier? Wische jedes Tier des Mittelmeers in sein Fach – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "fisch",
      "name": "Fische",
      "symbol": "🐟",
      "richtung": "links"
     },
     {
      "id": "saeuger",
      "name": "Seesäugetiere",
      "symbol": "🐬",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Lampreten",
      "fach": "fisch"
     },
     {
      "text": "Rochen",
      "fach": "fisch"
     },
     {
      "text": "Seefüchse",
      "fach": "fisch"
     },
     {
      "text": "Goldbrassen",
      "fach": "fisch"
     },
     {
      "text": "Pottwale",
      "fach": "saeuger"
     },
     {
      "text": "Kugelkopf-Delphine",
      "fach": "saeuger"
     },
     {
      "text": "Mönchsrobben",
      "fach": "saeuger"
     }
    ],
    "tipps": [
     "† Wale, Delphine und Robben sind Säugetiere; Lampreten, Rochen, Seefüchse und Brassen sind Fische."
    ],
    "notiz": "Tiere des Mittelmeers (Bd. 2, Kap. 7): Im Licht der Leuchte sieht Arronax Fische: Lampreten, Rochen, Seefüchse, Goldbrassen. Von Seesäugetieren bemerkt er Pottwale, Delphine mit kugeligem Kopf und Mönchsrobben.\n\nZwischen Kap Bon und der Straße von Messina erhebt sich der Grund zu einem Kamm, über dem nur siebzehn Meter Wasser stehen; auf beiden Seiten fällt er bis hundertsiebzig Meter ab."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Zwischen Sizilien und Tunis muss der Nautilus vorsichtig fahren.",
    "frage": "Über dem Kamm stehen nur 17 m Wasser, zu beiden Seiten ist es 170 m tief. Um wie viele Meter ragt der Kamm auf?",
    "vorText": "170 − 17 =",
    "nachText": "Meter",
    "loesung": 153,
    "stellen": 3,
    "tipps": [
     "Ziehe die geringe Tiefe von der großen ab."
    ]
   }
  ],
  "aufloesung": "„Das ist ja ein wahrer Isthmus zwischen Europa und Afrika“, sagt Conseil. „Ja“, sagt Arronax, „einst hingen die Kontinente hier zusammen, und eine ähnliche Sperre schloss zwischen Gibraltar und Ceuta das Mittelmeer.“ Was, wenn ein Vulkan sie wieder hebt? „Das wäre Herrn Lesseps recht unangenehm!“ Doch die Kraft der Vulkane nimmt ab, die Erde kühlt aus. „In wie vielen Jahrhunderten?“ – „In einigen hunderttausend Jahren.“ – „Dann haben wir noch Zeit, unsere Reise zu vollenden, sofern Ned sich nicht hineinmischt!“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Mönchsrobbe",
   "text": "Robbe des Mittelmeers mit weißem Bauch und schwarzem Fell; man nennt sie „Mönche“, weil sie wie Dominikaner aussehen. Sachinfo†: Heute eine der seltensten Robben der Welt."
  },
  "bildLoesung": "bilder/kap09/k09_04b_der-kamm.webp",
  "datei": "k09_l04.json"
 },
 {
  "id": "k09_l05",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 5,
  "titel": "Achtundvierzig Stunden",
  "buch": "Bd. 2, Kap. 7 (zweiter Teil)",
  "bild": "bilder/kap09/k09_05_achtundvierzig-stunden.webp",
  "szene": "In der Nacht vom 16. auf den 17. Februar taucht der Nautilus ins zweite Becken des Mittelmeers, dreitausend Meter tief. Hier liegen mehr Wracks als irgendwo sonst; je näher Gibraltar kommt, desto zahlreicher. Am 18. Februar um drei Uhr früh ist der Eingang der Meerenge erreicht. Dort gibt es zwei Strömungen. Welche trägt den Nautilus hinaus?",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Die Eilfahrt durch das Mittelmeer: Ordne die Stationen.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Von Kap Matapan aus nach Westen."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Am Abend des 16. zwischen Sizilien und Tunis."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "In der Nacht ins zweite Becken, 3000 m tief."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Wracks, zahlreicher gegen Gibraltar."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "18. Februar, drei Uhr früh: Eingang der Meerenge."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Ruinen des Herkulestempels, dann der Atlantik."
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Von Osten nach Westen: Griechenland, Sizilien, das tiefe Becken, Gibraltar."
    ],
    "notiz": "Die Eilfahrt (Bd. 2, Kap. 6–7): Nach Kap Matapan geht es westwärts. Am Abend des 16. Februar fährt der Nautilus zwischen Sizilien und Tunis. In der Nacht vom 16. zum 17. erreicht er das zweite Becken mit Tiefen bis dreitausend Meter. Wracks werden zahlreicher, je näher Gibraltar kommt. Am 18. Februar um drei Uhr früh ist der Eingang der Meerenge erreicht; Arronax sieht die Ruinen des Herkulestempels, dann den Atlantik.\n\nDie Strömungen: Die obere, längst bekannte führt Wasser aus dem Ozean ins Mittelmeer. Eine tiefere fließt in entgegengesetzter Richtung; ihr Dasein ist durch Folgerungen bewiesen. Mit ihr fährt der Nautilus hinaus."
   },
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Zwei Strömungen bei Gibraltar: Lege jede Eigenschaft zu ihrer Strömung.",
    "tafeln": [
     {
      "id": "oben",
      "name": "Obere Strömung"
     },
     {
      "id": "unten",
      "name": "Untere Strömung"
     }
    ],
    "karten": [
     {
      "text": "Führt Wasser aus dem Ozean ins Mittelmeer",
      "passt": [
       {
        "tafel": "oben",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Längst bekannt",
      "passt": [
       {
        "tafel": "oben",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Fließt in entgegengesetzter Richtung",
      "passt": [
       {
        "tafel": "unten",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Durch Folgerungen bewiesen",
      "passt": [
       {
        "tafel": "unten",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Trägt den Nautilus in den Atlantik",
      "passt": [
       {
        "tafel": "unten",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Oben herein und bekannt; unten hinaus und erschlossen. Der Nautilus fährt tief."
    ]
   }
  ],
  "aufloesung": "Ohne die untere Strömung, erklärt Arronax, müsste das Mittelmeer, das vom Atlantik und den Flüssen ständig Wasser bekommt, jedes Jahr steigen. Mit ihr fährt der Nautilus rasch durch die Enge. Einen Augenblick sieht Arronax die Ruinen des Herkulestempels, der mit seiner Insel versunken ist. Wenige Minuten später schwimmen sie auf dem Atlantischen Ozean: fast zehntausend Lieues in dreieinhalb Monaten, mehr als der Umfang der Erde.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Straße von Gibraltar",
   "text": "Oben strömt Atlantikwasser ins Mittelmeer, unten fließt Mittelmeerwasser in den Atlantik zurück. Sachinfo†: Das schwerere, salzigere Mittelmeerwasser sinkt nach unten; so ist die Doppelströmung heute erklärt."
  },
  "bildLoesung": "bilder/kap09/k09_05b_der-herkulestempel.webp",
  "datei": "k09_l05.json"
 },
 {
  "id": "k09_l06",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 6,
  "titel": "Diesen Abend um neun",
  "buch": "Bd. 2, Kap. 8 (erster Teil)",
  "bild": "bilder/kap09/k09_06_diesen-abend-um-neun.webp",
  "szene": "Vor Kap St. Vincent geht hohe See. In Arronax' Zimmer setzt sich Ned und schweigt lange. Dann: „Diesen Abend soll's sein. Um neun Uhr. Wir sind nur einige Meilen von der spanischen Küste, die Nacht ist dunkel, der Wind günstig. Ich habe Ihr Wort.“ Conseil und er warten an der Mittelleiter, Arronax in der Bibliothek auf ein Zeichen. Ruder, Mast und Segel liegen schon im Boot. Den ganzen Tag schwankt Arronax zwischen Freiheit und Bedauern. Kurz vor acht schleicht er ein letztes Mal durch den Salon. Nemos Tür steht halb offen, das Zimmer ist leer. An den Wänden hängen Bildnisse großer Männer, die er früher übersehen hat.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "abfolge",
    "aufgabe": "Die Bildnisse in Nemos Zimmer: Merke dir die Namen in ihrer Reihenfolge.",
    "wort": "Namen",
    "bewegungen": [
     "Kosciuszko",
     "Botzaris",
     "O’Connell",
     "Washington",
     "Manin",
     "Lincoln",
     "John Brown"
    ],
    "runden": [
     3,
     5,
     7
    ],
    "anzeigeMs": 1100,
    "tipps": [
     "† Kosciuszko, Botzaris, O’Connell, Washington, Manin, Lincoln, John Brown."
    ],
    "notiz": "Die Bildnisse (Bd. 2, Kap. 8): In Nemos Zimmer hängen Kupferstiche: Kosciuszko, Botzaris, O’Connell, Washington, Manin, Lincoln und John Brown.\n\nDer Abend: Zweimal sieht Arronax nach dem Kompass; die Richtung bleibt nördlich. Um sieben Uhr steht er vom Essen auf. Er geht durch den Salon und findet Nemos Zimmer leer, mit den Bildnissen. Es schlägt acht Uhr; er stürzt hinaus. Er zieht Seestiefel, Ottermütze und den mit Robbenfell gefütterten Byssusrock an. Kurz vor neun stellt er sich in der dunklen Bibliothek an die Tür zur Mittelstiege. Die Schraube wird schwächer und steht still; ein leichter Stoß: Der Nautilus liegt auf dem Meeresgrund. Ein Zeichen von Ned kommt nicht."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Abend der Flucht: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Zweimal prüft Arronax den Kompass: immer nördlich."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Um sieben steht er vom Essen auf."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Im leeren Zimmer Nemos sieht er die Bildnisse."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Acht Uhr schlägt es, er stürzt hinaus."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Seestiefel, Ottermütze, Byssusrock mit Robbenfell."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "In der dunklen Bibliothek wartet er auf das Zeichen."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Die Schraube steht still, ein leichter Stoß: Der Nautilus liegt auf dem Grund."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Ned gibt das Zeichen zur Flucht."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Nach der Uhrzeit: Kompass, sieben Uhr, Bildnisse, acht Uhr, Kleidung, Warten, Stillstand. Ein Zeichen kommt nie."
    ]
   }
  ],
  "aufloesung": "Kein Zeichen kommt. Stattdessen öffnet sich die Tür des Salons, und Nemo tritt ein. „Ah, Herr Professor, ich suchte Sie. Kennen Sie die Geschichte Spaniens?“ – „Sehr wenig.“ – „Das sind rechte Gelehrte, die nichts wissen. Setzen Sie sich, ich will Ihnen eine merkwürdige Geschichte erzählen. Sie wird auf eine Frage antworten, die Sie wohl noch nicht lösen konnten.“ Was verbindet diese Bildnisse mit Nemo, denkt Arronax? Ist er ein Kämpfer für unterdrückte Völker?",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Die Bildnisse",
   "text": "In Nemos Zimmer hängen Kupferstiche von Männern, deren Leben der Hingabe an eine große menschliche Idee galt: Kosciuszko, Botzaris, O'Connell, Washington, Manin, Lincoln und John Brown, der für die Befreiung der Sklaven starb."
  },
  "bildLoesung": "bilder/kap09/k09_06b_nemo-in-der-tuer.webp",
  "datei": "k09_l06.json"
 },
 {
  "id": "k09_l07",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 7,
  "titel": "Die Galionen",
  "buch": "Bd. 2, Kap. 8 (zweiter Teil)",
  "bild": "bilder/kap09/k09_07_die-galionen.webp",
  "szene": "Nemo legt sich auf einen Divan, Arronax setzt sich daneben ins Halbdunkel. „Gehen wir zurück bis 1702.“ Ludwig XIV. hatte seinen Enkel, den Herzog von Anjou, den Spaniern als König Philipp V. gegeben. Holland, Österreich und England verbündeten sich gegen ihn. Spanien hatte kaum Soldaten und Seeleute, aber Gold, sofern seine Galionen aus Amerika ankamen. Ende 1702 erwartete es eine reiche Sendung unter dem Schutz einer französischen Flotte von dreiundzwanzig Schiffen, befehligt von Admiral Château-Renaud.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Nemos Geschichte von 1702: Ordne, was geschah. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ludwig XIV. macht seinen Enkel zum König Philipp V. von Spanien."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Holland, Österreich und England verbünden sich gegen ihn."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Galionen kommen unter französischem Schutz aus Amerika."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Weil die Engländer vor Cadix kreuzen, laufen sie in die Bucht von Vigo."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Die Kaufleute von Cadix pochen auf ihr Vorrecht: nicht ausladen!"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Am 22. Oktober 1702 erscheint die englische Flotte."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Château-Renaud versenkt die Galionen samt ihrer Ladung."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Die Engländer erbeuten das ganze Gold."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst der neue König und seine Feinde, dann die Galionen, der Umweg nach Vigo, der Streit, die Flotte, das Versenken. Das Gold blieb im Meer."
    ],
    "notiz": "Nemos Geschichte (Bd. 2, Kap. 8): 1702 hatte Ludwig XIV. seinen Enkel, den Herzog von Anjou, den Spaniern als König Philipp V. gegeben. Holland, Österreich und England schlossen im Haag ein Bündnis gegen ihn. Spanien erwartete eine reiche Sendung Gold aus Amerika unter dem Schutz einer französischen Flotte. Weil die englische Flotte vor Cadix kreuzte, liefen die Galionen in die Bucht von Vigo. Die Kaufleute von Cadix bestanden auf ihrem Vorrecht, also wurde das Gold nicht ausgeladen. Am 22. Oktober 1702 erschien die englische Flotte. Als Admiral Château-Renaud sah, dass die Schätze in die Hände der Feinde fallen mussten, versenkte er die Galionen samt ihrer reichen Ladung."
   }
  ],
  "aufloesung": "„Nun?“, fragt Arronax. „Nun, Herr Arronax, wir befinden uns in eben dieser Bucht von Vigo, und es steht bei uns, in ihre Geheimnisse zu dringen.“ Nemo führt ihn ans Fenster. Eine halbe Meile weit ist das Wasser elektrisch erleuchtet. Männer der Besatzung in Taucheranzügen räumen halb verfaulte Fässer und Kisten aus; Gold- und Silberbarren, Piaster und Edelsteine quellen hervor wie aus Springbrunnen. Hier holt Nemo seine Millionen.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Galione",
   "text": "Großes Segelschiff, mit dem Spanien Gold und Silber aus Amerika holte. In der Bucht von Vigo wurden 1702 die Galionen samt ihrer Ladung versenkt."
  },
  "bildLoesung": "bilder/kap09/k09_07b_vor-dem-fenster.webp",
  "datei": "k09_l07.json"
 },
 {
  "id": "k09_l08",
  "kapitel": 9,
  "kapitelTitel": "Griechenland, Mittelmeer, Vigo",
  "level": 8,
  "titel": "Der Schatz von Vigo",
  "buch": "Bd. 2, Kap. 8 (Schluss)",
  "bild": "bilder/kap09/k09_08_der-schatz-von-vigo.webp",
  "szene": "„Wussten Sie, dass das Meer solche Schätze birgt?“, fragt Nemo lächelnd. Er rafft nur zusammen, was die Menschen verloren haben, in Vigo und an unzähligen anderen Schiffbruchstellen seiner Karte. „Begreifen Sie jetzt, dass ich einen Reichtum von Milliarden habe?“ Eine Gesellschaft, sagt Arronax, hat von Spanien das Recht erhalten, nach den Galionen zu suchen; man schätzt den Schatz auf fünfhundert Millionen. „Sie waren vorhanden, sind's aber nicht mehr.“ Arronax bedauert die Tausende Unglücklichen, denen diese Schätze hätten nützen können und für die sie nun unfruchtbar sind. Da wird Nemo lebhaft.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Unfruchtbar? Lege jede Karte auf die Tafel, zu der sie gehört.",
    "tafeln": [
     {
      "id": "vorwurf",
      "name": "Arronax’ Vorwurf: Die Schätze sind für alle verloren"
     },
     {
      "id": "aktionaere",
      "name": "Die Aktionäre der Suchgesellschaft"
     }
    ],
    "karten": [
     {
      "text": "„Nicht für mich selbst gab ich mir die Mühe.“",
      "passt": [
       {
        "tafel": "vorwurf",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„Woher wissen Sie, dass ich keinen guten Gebrauch davon mache?“",
      "passt": [
       {
        "tafel": "vorwurf",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„Es gibt leidende Geschöpfe, unterdrückte Völker, Unglückliche zu unterstützen.“",
      "passt": [
       {
        "tafel": "vorwurf",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Der Goldkoffer vor der aufständischen Insel Kreta",
      "passt": [
       {
        "tafel": "vorwurf",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Sie bedauern meist mehr ihre törichten Hoffnungen als das Geld",
      "passt": [
       {
        "tafel": "aktionaere",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Alles, was Nemo sagt oder tut, widerlegt den Vorwurf; nur die törichten Hoffnungen gehören zu den Aktionären."
    ],
    "notiz": "Wofür das Gold? (Bd. 2, Kap. 8): Arronax bedauert die Unglücklichen, denen die Schätze hätten nützen können, die nun aber unfruchtbar seien. Nemo antwortet lebhaft: „Glauben Sie, dass diese Schätze verloren sind, wenn ich sie hole? Nicht für mich selbst gab ich mir die Mühe. Woher wissen Sie, dass ich nicht einen guten Gebrauch davon mache? Glauben Sie, ich wisse nicht, dass es leidende Geschöpfe gibt, unterdrückte Völker, Unglückliche zu unterstützen?“ Arronax begreift nun, wofür die Millionen bestimmt waren, die vor der aufständischen Insel Kreta ausgeschifft wurden. Über die Aktionäre der Suchgesellschaft sagt Arronax: Sie bedauern meist weniger das Geld als ihre törichten Hoffnungen.\n\nDer Schatz wird auf fünfhundert Millionen Franken geschätzt; der Koffer vor Kreta enthielt fast fünf Millionen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Eine Gesellschaft schätzt den Schatz von Vigo auf fünfhundert Millionen Franken.",
    "frage": "Der Koffer vor Kreta hatte fast fünf Millionen. Wie viele solcher Koffer ergäbe der Schatz?",
    "vorText": "500 : 5 =",
    "nachText": "Koffer",
    "loesung": 100,
    "stellen": 3,
    "tipps": [
     "Rechne in Millionen: 500 geteilt durch 5."
    ]
   }
  ],
  "aufloesung": "Nemo bricht ab, als bedaure er, zu viel gesagt zu haben. Doch Arronax hat es geahnt: Was immer ihn unter das Meer trieb, er ist Mensch geblieben. Sein Herz schlägt noch für die Leiden der Menschheit, für unterdrückte Völker wie für den Einzelnen. Jetzt begreift Arronax auch, für wen die Millionen bestimmt waren, die der Nautilus vor der aufständischen Insel Kreta an Land brachte. Und Neds Flucht? Sie ist in dieser Nacht unmöglich geworden.",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Mitwisser von Vigo"
  },
  "logbuch": {
   "titel": "Bucht von Vigo",
   "text": "Bucht an der Nordwestküste Spaniens. Am 22. Oktober 1702 wurden hier die spanischen Galionen mit ihrer Ladung aus Amerika versenkt. Nemo holt dort nach Bedarf Gold und Silber herauf."
  },
  "bildLoesung": "bilder/kap09/k09_08b_gold-im-sand.webp",
  "datei": "k09_l08.json"
 },
 {
  "id": "k10_l01",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 1,
  "titel": "Kein Land in Sicht",
  "buch": "Bd. 2, Kap. 9 (Anfang)",
  "bild": "bilder/kap10/k10_01_kein-land-in-sicht.webp",
  "szene": "Am Morgen des 19. Februar kommt Ned niedergeschlagen zu Arronax. „Der Kapitän musste gerade zu der Stunde anhalten, da wir entweichen wollten!“ – „Er hatte Geschäfte bei seinem Bankhaus“, sagt Arronax: dem Ozean, wo seine Schätze sicherer liegen als in den Staatskassen. Ned bedauert nur, dass er nicht selbst einen Ausflug nach Vigo machen konnte. „Es ist noch nicht aller Tage Abend.“ Im Salon zeigt der Kompass Süd-Süd-West: Der Nautilus kehrt Europa den Rücken.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der 19. Februar: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Der Kompass zeigt Süd-Süd-West."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Gegen halb zwölf steigt der Nautilus auf."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Ned ist schon auf der Plattform."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Nur einige Segel am Horizont, kein Land."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Um zwölf scheint kurz die Sonne, der Lieutenant nimmt die Höhe."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Das Meer wird unruhig, die Luke schließt sich."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Eine Stunde später steht die Lage auf der Karte."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Im Nebel zeigt sich eine Küste."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Nach der Uhr: Kompass am Morgen, halb zwölf auftauchen, zwölf Uhr Sonne, dann hinab und eine Stunde später die Karte. Land zeigt sich nicht."
    ],
    "notiz": "Der 19. Februar (Bd. 2, Kap. 9): Am Morgen zeigt der Kompass Süd-Süd-West. Gegen halb zwölf steigt der Nautilus auf; Ned ist schon auf der Plattform. Kein Land ist in Sicht, nur einige Segel am Horizont. Um zwölf scheint die Sonne einen Augenblick durch, und der Lieutenant nimmt die Höhe. Als das Meer unruhiger wird, steigen sie hinab und die Luke wird geschlossen. Eine Stunde danach ist die Lage auf der Karte eingetragen."
   }
  ],
  "aufloesung": "Die Karte zeigt 16° 17' Länge und 33° 22' Breite, hundertfünfzig Lieues von der nächsten Küste. An Flucht ist nicht mehr zu denken; Ned ist zornig. Arronax dagegen fühlt sich, als wäre ihm eine Last abgenommen, und kehrt in Ruhe zu seinen Studien zurück. Am Abend um elf klopft unerwartet Kapitän Nemo: „Würde es Ihnen gefallen, den Meeresgrund in dunkler Nacht zu sehen?“",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Lieue",
   "text": "Altes französisches Wegmaß, die „Meile“ der Seefahrer im Buch; hundertfünfzig Lieues trennen den Nautilus hier von der nächsten Küste."
  },
  "bildLoesung": "bilder/kap10/k10_01b_die-karte.webp",
  "datei": "k10_l01.json"
 },
 {
  "id": "k10_l02",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 2,
  "titel": "Der rote Schein",
  "buch": "Bd. 2, Kap. 9 (erster Teil)",
  "bild": "bilder/kap10/k10_02_der-rote-schein.webp",
  "szene": "„Dieser Spaziergang wird ermüdend sein“, warnt Nemo. „Man muss weit gehen und einen Berg hinauf.“ Im Ankleidezimmer merkt Arronax: Niemand sonst kommt mit, nicht einmal Ned oder Conseil. Man gibt ihnen Luftbehälter und eisenbeschlagene Stöcke, aber keine Lampen. „Sie würden uns unnütz sein“, sagt Nemo. Gegen Mitternacht stehen sie in dreihundert Meter Tiefe auf dem Grund des Atlantischen Meeres. In der Ferne glänzt ein rötlicher Punkt, etwa zwei Meilen weit. Darauf gehen sie zu.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Die Nacht auf dem Meeresgrund: Sieht, hört oder fühlt Arronax es? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "sehen",
      "name": "Sehen",
      "symbol": "👁",
      "richtung": "links"
     },
     {
      "id": "hoeren",
      "name": "Hören",
      "symbol": "👂",
      "richtung": "rechts"
     },
     {
      "id": "fuehlen",
      "name": "Fühlen",
      "symbol": "✋",
      "richtung": "oben"
     }
    ],
    "karten": [
     {
      "text": "Der rötliche Schein in der Ferne",
      "fach": "sehen"
     },
     {
      "text": "Medusen und Seefedern leuchten schwach",
      "fach": "sehen"
     },
     {
      "text": "Die weißliche Leuchte des Nautilus, immer kleiner",
      "fach": "sehen"
     },
     {
      "text": "Über dem Kopf ein Nieseln und Knistern",
      "fach": "hoeren"
     },
     {
      "text": "Unter den Sohlen kracht es trocken wie Gebein",
      "fach": "hoeren"
     },
     {
      "text": "Die Füße bleiben im Schlamm stecken",
      "fach": "fuehlen"
     },
     {
      "text": "Der Fuß gleitet auf klebrigem Tang aus",
      "fach": "fuehlen"
     }
    ],
    "tipps": [
     "† Licht und Schein: sehen. Nieseln und Krachen: hören. Schlamm und Tang unter den Füßen: fühlen."
    ],
    "notiz": "Der Weg zum Schein (Bd. 2, Kap. 9): In der Ferne leuchtet ein rötlicher Punkt. Die Füße bleiben oft in Schlamm stecken, der mit Algen durchknetet ist. Über dem Kopf hört Arronax ein Nieseln, das zu einem Knistern wird: Regen auf der Meeresoberfläche. Medusen und Seefedern beleuchten den Boden mit schwachem Schimmer. Der Fuß gleitet auf klebrigem Tang aus. Wendet er sich um, sieht er die weißliche Leuchte des Nautilus, die in der Ferne erblasst. Unter seinen Bleisohlen kracht es trocken, als zerträte er Gebein."
   }
  ],
  "aufloesung": "Das Nieseln ist Regen, der auf die Meeresoberfläche prasselt. Arronax fühlt sich für einen Augenblick durchnässt – vom Wasser mitten im Wasser – und muss über den närrischen Gedanken lachen. Der Schein wächst und setzt den Horizont in Flammen. Ist es eine elektrische Erscheinung? Oder hat gar ein Mensch hier die Hand im Spiel? Nemo geht sicher voran; er kennt diese dunklen Pfade.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Rühmkorff’scher Apparat",
   "text": "Die elektrische Lampe der Taucher. In dieser Nacht bleibt sie an Bord: Der rote Schein leuchtet genug."
  },
  "bildLoesung": "bilder/kap10/k10_02b_regen-ueber-dem-meer.webp",
  "datei": "k10_l02.json"
 },
 {
  "id": "k10_l03",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 3,
  "titel": "Der versteinerte Wald",
  "buch": "Bd. 2, Kap. 9 (zweiter Teil)",
  "bild": "bilder/kap10/k10_03_der-versteinerte-wald.webp",
  "szene": "Um ein Uhr früh erreichen sie die ersten Aufgänge des Berges. Davor liegt ein Wald aus abgestorbenen, blattlosen Bäumen, vom Wasser zu Stein geworden; hier und da ragen riesige Fichten auf. Ein versunkener Harzwald, unten düster, oben rot vom Schein. Felsen stürzen hinter ihnen mit dumpfem Getöse zusammen. Ein Fehltritt wäre verderblich – doch Arronax steigt trotz Kupferhelm und Bleisohlen fast so leicht wie eine Gämse.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Hinauf auf den Berg: Ziehe den Weg vom Nautilus durch alle Wegpunkte bis zur Hochfläche. Abgrund, steinerne Bäume und Felsen versperren den Weg.",
    "breite": 6,
    "hoehe": 10,
    "wegpunkte": [
     {
      "x": 4,
      "y": 9,
      "name": "Der Nautilus"
     },
     {
      "x": 0,
      "y": 8,
      "name": "Steinfelder mit leuchtenden Medusen"
     },
     {
      "x": 0,
      "y": 6,
      "name": "Die ersten Aufgänge (ein Uhr früh)"
     },
     {
      "x": 3,
      "y": 4,
      "name": "Der wankende Baumstamm über der Kluft"
     },
     {
      "x": 4,
      "y": 2,
      "name": "Über der Baumgrenze"
     },
     {
      "x": 1,
      "y": 0,
      "name": "Die Hochfläche mit den Ruinen"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 4,
      "kurz": "▼",
      "name": "Abgrund"
     },
     {
      "x": 1,
      "y": 4,
      "kurz": "▼",
      "name": "Abgrund"
     },
     {
      "x": 2,
      "y": 4,
      "kurz": "▼",
      "name": "Abgrund"
     },
     {
      "x": 4,
      "y": 4,
      "kurz": "▼",
      "name": "Abgrund"
     },
     {
      "x": 5,
      "y": 4,
      "kurz": "▼",
      "name": "Abgrund"
     },
     {
      "x": 0,
      "y": 5,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 2,
      "y": 5,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 4,
      "y": 5,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 5,
      "y": 5,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 2,
      "y": 6,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 4,
      "y": 6,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 5,
      "y": 3,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 1,
      "y": 3,
      "kurz": "♣",
      "name": "Versteinerte Bäume"
     },
     {
      "x": 2,
      "y": 8,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 8,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 5,
      "y": 7,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 2,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 5,
      "y": 1,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 3,
      "y": 0,
      "kurz": "▒",
      "name": "Felsen"
     },
     {
      "x": 0,
      "y": 2,
      "kurz": "▒",
      "name": "Felsen"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "Über die Kluft führt nur der wankende Baumstamm.",
    "tipps": [
     "† Erst nach links zu den Steinfeldern, hinauf zu den Aufgängen, dann zum Baumstamm über der Kluft."
    ],
    "minZuege": 22,
    "notiz": "Der Aufstieg (Bd. 2, Kap. 9): Erst der schlammige Grund, dann Steinfelder, die Medusen schwach beleuchten. Um ein Uhr früh erreichen sie die ersten Aufgänge, durch einen Wald versteinerter Bäume. Arronax springt über einen tiefen Spalt und wagt sich über einen wankenden Baumstamm, der über eine Kluft führt. Zwei Stunden nach dem Aufbruch sind sie über der Baumgrenze, dann auf einer Hochfläche mit Ruinen."
   }
  ],
  "aufloesung": "Zwei Stunden nach dem Aufbruch sind sie über der Baumgrenze. Fische fliehen vor ihren Tritten wie Vögel im Gesträuch. Aus Spalten und Grotten leuchten tausend Punkte: die Augen riesiger Krebse, Hummer, die sich wie Hellebardiere recken, Krabben wie Kanonen auf ihren Lafetten. Nemo achtet nicht darauf. Auf einer Hochfläche liegen Steintrümmer, die Menschenhand verraten: Formen von Schlössern und Tempeln, von Tang überwachsen wie von Efeu. Arronax fasst Nemo am Arm. Der schüttelt den Kopf und zeigt zum Gipfel: Weiter!",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Versteinerter Wald",
   "text": "Bäume, die vom Wasser „aus dem Pflanzen- ins Mineralreich“ übergegangen sind; Arronax nennt ihn einen aufrecht stehenden Kohlenschatz."
  },
  "bildLoesung": "bilder/kap10/k10_03b_die-augen-im-fels.webp",
  "datei": "k10_l03.json"
 },
 {
  "id": "k10_l04",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 4,
  "titel": "Atlantis",
  "buch": "Bd. 2, Kap. 9 (dritter Teil)",
  "bild": "bilder/kap10/k10_04_atlantis.webp",
  "szene": "Auf dem Gipfel blickt Arronax hinab. Der Berg ist ein Vulkan: Fünfzig Fuß unter der Spitze wirft ein Krater Lavaströme aus, keine Flammen, denn dafür fehlt unter Wasser der Sauerstoff der Luft. Wie eine ungeheure Fackel erleuchtet er die Ebene. Und dort liegt eine versunkene Stadt in Trümmern, ein ganzes versunkenes Pompeji. Arronax will reden, die Kupferkugel abreißen. Nemo hält ihn zurück, hebt ein Stück kreideartigen Gesteins auf und schreibt auf einen schwarzen Basaltfelsen ein einziges Wort.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "abfolge",
    "aufgabe": "Die versunkene Stadt: Merke dir, was Arronax sieht, in seiner Reihenfolge.",
    "wort": "Trümmer",
    "bewegungen": [
     "Eingestürzte Dächer",
     "Zerfallene Tempel",
     "Umgestürzte Säulen",
     "Ein riesiger Aquädukt",
     "Eine Akropolis wie ein Parthenon",
     "Spuren eines Hafenkais",
     "Mauern und Straßen"
    ],
    "runden": [
     3,
     5,
     7
    ],
    "anzeigeMs": 1100,
    "tipps": [
     "† Dächer, Tempel, Säulen, Aquädukt, Akropolis, Hafenkai, Mauern und Straßen."
    ],
    "notiz": "Die versunkene Stadt (Bd. 2, Kap. 9): Arronax sieht eine Stadt in Trümmern: eingestürzte Dächer, zerfallene Tempel, umgestürzte Säulen, weiter hinaus einen riesigen Aquädukt, eine Akropolis mit den Formen eines Parthenon, die Spuren eines Hafenkais und lange Reihen zerfallener Mauern und verödeter Straßen.\n\nDer Berg erhebt sich nur sieben- bis achthundert Fuß über die Ebene, von der sie kamen; auf der anderen Seite aber aus doppelter Höhe."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Vom Gipfel blickt Arronax nach beiden Seiten.",
    "frage": "Über die Ebene, von der sie kamen, erhebt sich der Berg etwa 800 Fuß. Auf der anderen Seite aus doppelter Höhe. Wie hoch dort?",
    "vorText": "800 × 2 =",
    "nachText": "Fuß",
    "loesung": 1600,
    "stellen": 4,
    "tipps": [
     "Doppelt heißt: mal zwei."
    ]
   }
  ],
  "aufloesung": "Das Wort heißt: **Atlantis**. Wie ein Blitz fährt es Arronax durch den Kopf. Platons Atlantis, das versunkene Festland! Viele Gelehrte, von Origenes bis Humboldt, hielten es für ein Märchen; andere, von Plinius bis Buffon, glaubten daran. Hier liegt es vor ihm, draußen vor den Säulen des Herkules, wo das mächtige Volk der Atlanten lebte.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Atlantis",
   "text": "Sagenhaftes Festland, von dem Platon in seinen Dialogen „Timaios“ und „Kritias“ erzählt. Im Buch liegt es im Atlantik vor der Meerenge von Gibraltar."
  },
  "bildLoesung": "bilder/kap10/k10_04b_die-versunkene-stadt.webp",
  "datei": "k10_l04.json"
 },
 {
  "id": "k10_l05",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 5,
  "titel": "Platons Bericht",
  "buch": "Bd. 2, Kap. 9 (Schluss)",
  "bild": "bilder/kap10/k10_05_platons-bericht.webp",
  "szene": "Platon hat die Geschichte im „Timaios“ und „Kritias“ aufgeschrieben, wie Solon sie gehört hatte. Arronax erinnert sich, während er auf dem Gipfel steht und die Trümmer der Urzeit beinahe mit Händen greifen kann. Nemo lehnt an einer bemoosten Säule, in stummes Träumen versunken.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Platons Bericht: Ordne die Geschichte. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Solon spricht mit weisen Greisen aus Saïs."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Ein Greis erzählt von einer viel älteren Stadt Athen."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Atlanten herrschen über ein riesiges Festland."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Ihre Herrschaft reicht bis Ägypten."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Sie wollen auch Griechenland beherrschen."
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Sie weichen vor den Hellenen zurück."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Überschwemmung und Erdbeben: In einer Nacht und einem Tag verschwindet die Atlantis."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Die Hellenen erobern die Atlantis."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst Solon und der Greis, dann Größe und Macht der Atlanten, ihr Rückzug und zuletzt der Untergang. Erobert hat die Atlantis niemand."
    ],
    "notiz": "Platons Bericht (Bd. 2, Kap. 9): Solon unterhielt sich mit weisen Greisen aus Saïs. Einer erzählte von einer viel älteren Stadt Athen, die von den Atlanten angegriffen worden war. Die Atlanten besaßen ein Festland, größer als Afrika und Asien zusammen, vom zwölften bis zum vierzigsten Grad nördlicher Breite. Ihre Herrschaft reichte bis Ägypten. Sie wollten sie auch über Griechenland ausdehnen, mussten aber vor dem Widerstand der Hellenen zurückweichen. Jahrhunderte vergingen. Dann kamen Überschwemmung und Erdbeben, und in einer Nacht und einem Tag verschwand die Atlantis."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Das Festland der Atlanten war größer als Afrika und Asien zusammen.",
    "frage": "Es reichte vom 12. bis zum 40. Grad nördlicher Breite. Über wie viele Breitengrade?",
    "vorText": "40 − 12 =",
    "nachText": "Grad",
    "loesung": 28,
    "stellen": 2,
    "tipps": [
     "Ziehe den südlichsten Grad vom nördlichsten ab."
    ]
   }
  ],
  "aufloesung": "Ihre höchsten Gipfel ragen noch heute aus dem Meer: Madeira, die Azoren, die Kanarischen und die Kapverdischen Inseln. Eine volle Stunde bleiben die beiden auf dem Gipfel. Aus der Tiefe dringt Getöse herauf. Da scheint der Mond durch das Wasser und wirft bleiche Strahlen auf den versunkenen Kontinent. Nemo erhebt sich, wirft einen letzten Blick hinab und winkt. Als sie wieder an Bord sind, trifft das erste Morgenrot die Oberfläche.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Solon",
   "text": "Athenischer Gesetzgeber; nach Platon hörte er die Geschichte der Atlantis von Greisen in der ägyptischen Stadt Saïs."
  },
  "bildLoesung": "bilder/kap10/k10_05b_die-gipfel-der-atlantis.webp",
  "datei": "k10_l05.json"
 },
 {
  "id": "k10_l06",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 6,
  "titel": "Über der Atlantis",
  "buch": "Bd. 2, Kap. 10 (erster Teil)",
  "bild": "bilder/kap10/k10_06_ueber-der-atlantis.webp",
  "szene": "Am 20. Februar steht Arronax erst um elf Uhr auf. Der Nautilus fährt südwärts, zwanzig Meilen in der Stunde, in hundert Meter Tiefe. Durch die offenen Läden sieht Conseil noch einen Teil des versunkenen Kontinents: Der Nautilus gleitet nur zehn Meter über dem Boden, wie im Wagen eines Eilzuges. Arronax erzählt von den Atlanten, doch Conseil hört kaum zu. Zahlreiche Fische ziehen seine Blicke an, und er versinkt in der Klassifikation.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Conseils Notizen: Lege jede Beschreibung zu ihrem Fisch.",
    "tafeln": [
     {
      "id": "rochen",
      "name": "Riesenrochen"
     },
     {
      "id": "hai",
      "name": "Blaugrüner Hai"
     },
     {
      "id": "makaira",
      "name": "Makaira"
     },
     {
      "id": "schwert",
      "name": "Schwertfisch"
     },
     {
      "id": "trompete",
      "name": "Trompetenfisch"
     }
    ],
    "karten": [
     {
      "text": "Fünf Meter lang, schnellt sich über die Wasserfläche",
      "passt": [
       {
        "tafel": "rochen",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Im Wasser fast unsichtbar durch seine Durchsichtigkeit",
      "passt": [
       {
        "tafel": "hai",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Schwärzlich, drei Meter, ein scharfer Degen am Oberkiefer",
      "passt": [
       {
        "tafel": "makaira",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Acht Meter lang, zieht truppweise, gehorcht seinem Weibchen auf einen Wink",
      "passt": [
       {
        "tafel": "schwert",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Anderthalb Fuß lang, ohne Zähne noch Zunge",
      "passt": [
       {
        "tafel": "trompete",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Groß und springend: Rochen. Unsichtbar: Hai. Drei Meter mit Degen: Makaira. Acht Meter im Trupp: Schwertfisch. Ohne Zähne: Trompetenfisch."
    ],
    "notiz": "Conseils Fische (Bd. 2, Kap. 10): Rochen von riesenhafter Größe, fünf Meter lang, die sich über die Wasserfläche emporschnellen; ein blaugrüner Hai, wegen seiner Durchsichtigkeit im Wasser fast unsichtbar; Trompetenfische, anderthalb Fuß lang, ohne Zähne noch Zunge; schwärzliche Makaira, drei Meter lang, mit einem scharfen Degen am Oberkiefer; acht Meter lange Schwertfische, die truppweise ziehen und ihren Weibchen auf einen Wink gehorchen.\n\nUm elf Uhr fährt der Nautilus zwanzig Meilen in der Stunde nach Süden; um vier Uhr nachmittags wird der Boden steinig. † Angenommen: Er fährt die ganze Zeit gleich schnell."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Nautilus fährt über der Atlantis nach Süden.",
    "frage": "Von elf Uhr bis vier Uhr nachmittags, zwanzig Meilen in der Stunde. Wie viele Meilen?",
    "vorText": "5 × 20 =",
    "nachText": "Meilen",
    "loesung": 100,
    "stellen": 3,
    "tipps": [
     "Von elf bis vier sind es fünf Stunden."
    ]
   }
  ],
  "aufloesung": "Um vier Uhr wird der Boden steinig: Basalttuff, Lava, schwefliger Obsidian. Im Süden versperrt eine hohe Wand jeden Ausweg; sie ragt wohl über den Meeresspiegel, eine der Kanarischen oder Kapverdischen Inseln. In der Nacht sieht Arronax durchs Wasser die Sterne im Schweif des Orion. Dann schließen sich die Läden. Am Morgen schwimmt der Nautilus an der Oberfläche, doch kein Schwanken verrät Wellen. Die Luke ist geschlossen, und ringsum ist es stockfinster.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Schwertfisch",
   "text": "Großer Fisch mit schwertförmig verlängertem Oberkiefer. Im Buch ziehen sie truppweise, acht Meter lang, mit sechs Fuß langen Schwertern."
  },
  "bildLoesung": "bilder/kap10/k10_06b_die-schwertfische.webp",
  "datei": "k10_l06.json"
 },
 {
  "id": "k10_l07",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 7,
  "titel": "Unter der Erde",
  "buch": "Bd. 2, Kap. 10 (zweiter Teil)",
  "bild": "bilder/kap10/k10_07_unter-der-erde.webp",
  "szene": "„Sind Sie’s, Herr Professor?“ ruft eine Stimme im Dunkel. „Wo sind wir?“ – „Unter der Erde.“ Über Arronax schimmert ein rundes Loch, dann flammt die Leuchte auf. Der Nautilus liegt still neben einer Uferwand wie an einem Kai. Ringsum ein See, von Felswänden umschlossen, zwei Meilen im Durchmesser, sechs Meilen im Umfang. „Mitten im Inneren eines erloschenen Vulkans“, sagt Nemo. „Während Sie schliefen, ist der Nautilus durch einen natürlichen Kanal, zehn Meter unter dem Meeresspiegel, hereingefahren. Hier ist sein Haupthafen.“ – „Aber der Nautilus bedarf doch keines Hafens?“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wozu ein Hafen? Lege Nemos Kette in die richtige Reihenfolge. Eine Karte gehört nicht dazu.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Der Nautilus braucht …"
     },
     {
      "id": "g2",
      "label": "… dafür …"
     },
     {
      "id": "g3",
      "label": "… dafür …"
     },
     {
      "id": "g4",
      "label": "… dafür …"
     },
     {
      "id": "g5",
      "label": "… dafür …"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Elektrizität, um sich zu bewegen"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Elemente, um Elektrizität zu erzeugen"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Natrium (Sodium), um die Elemente zu nähren"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Kohle, um das Natrium zu bereiten"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Kohlenminen, um die Kohle zu gewinnen"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Segel, um bei Windstille zu fahren"
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Jede Karte erklärt die vorige: Strom braucht Elemente, Elemente brauchen Natrium, Natrium braucht Kohle, Kohle braucht Minen."
    ],
    "notiz": "Nemos Kette (Bd. 2, Kap. 10): „Der Nautilus bedarf Elektrizität, um sich zu bewegen, Elemente zur Erzeugung seiner Elektrizität, Sodium, um die Elemente zu nähren, Kohle, um sein Sodium zu bereiten, und Kohlenminen, um seine Kohlen zu gewinnen.“ Sodium ist der alte Name für Natrium. Segel hat der Nautilus nicht."
   }
  ],
  "aufloesung": "Hier bedeckt das Meer ganze Wälder der Urzeit, die zu Steinkohle geworden sind. Nemos Leute holen sie in ihren Taucheranzügen mit Hacke und Schaufel, wie in den Gruben von Newcastle. Wenn er die Kohle verbrennt, steigt Dampf aus dem Krater, und der Berg sieht aus wie ein tätiger Vulkan. Heute hat Nemo Eile: nur einen Tag, um Natrium an Bord zu laden. Arronax darf inzwischen die Höhle durchwandern.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Sodium",
   "text": "Alter Name für Natrium. Nemo gewinnt es mit Kohle und nährt damit die Elemente, die den Strom des Nautilus erzeugen."
  },
  "bildLoesung": "bilder/kap10/k10_07b_der-kohlenschacht.webp",
  "datei": "k10_l07.json"
 },
 {
  "id": "k10_l08",
  "kapitel": 10,
  "kapitelTitel": "Atlantis und die Kohlenminen",
  "level": 8,
  "titel": "Honig und Flut",
  "buch": "Bd. 2, Kap. 10 (Schluss)",
  "bild": "bilder/kap10/k10_08_der-bienenstock.webp",
  "szene": "Conseil wundert sich über nichts mehr; Ned sucht nur einen Ausgang. „Wieder auf dem Lande“, sagt Conseil. – „Das nenn’ ich nicht Land. Wir sind nicht auf, sondern unter demselben.“ Am Fuß der Wände zieht sich ein sandiger Uferrand um den See. Sie steigen auf glasigen Trachyten, über Schluchten, auf Knien und auf dem Bauch. „Schade“, meint Ned, „dass die Öffnung nicht über dem Meeresspiegel liegt.“ – „Dann“, sagt Conseil, „hätte der Nautilus nicht hereinkommen können.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Rundgang im Vulkan: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Am sandigen Ufer entlang"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Steiler Aufstieg über glasige Trachyte"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "In dreißig Meter Höhe: schwarze Basaltsäulen wie eine Kolonnade"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Bei zweihundertfünfzig Fuß ist kein Weiterkommen"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Ned findet einen Bienenstock"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Hinab zum Ufer: Meerfenchel und Muscheln"
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Schlaf in einer glitzernden Grotte"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Ned klettert durch den Krater ins Freie"
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst unten am Ufer, dann hinauf bis zur Grenze, seitwärts zu den Bienen, wieder hinab und in die Grotte. Durch den Krater kommt niemand."
    ],
    "notiz": "Der Rundgang (Bd. 2, Kap. 10): Zuerst der sandige Uferrand. Dann steigen sie über glasige Trachyte auf. In etwa dreißig Meter Höhe treten schwarze Basalte als Säulen wie eine Kolonnade auf. Bei etwa zweihundertfünfzig Fuß hängt die Wölbung über; sie müssen seitwärts gehen. Dort wachsen Euphorbien und Heliotropien, und Ned findet in einem hohlen Baum einen Bienenstock. Sperber und Weihen fliegen im Dunkel. Wieder am Ufer wachsen Meerfenchel; Hummer, Krabben und Muscheln leben dort. Dann ruhen sie in einer glitzernden Grotte und schlafen ein. Über den Krater kann niemand hinaus: Oberhalb von hundert Fuß hängen die Wände über."
   },
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Pflanze oder Tier? Wische, was im Vulkan lebt – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "pflanze",
      "name": "Pflanzen",
      "symbol": "🌿",
      "richtung": "links"
     },
     {
      "id": "tier",
      "name": "Tiere",
      "symbol": "🐝",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Euphorbien",
      "fach": "pflanze"
     },
     {
      "text": "Heliotropien",
      "fach": "pflanze"
     },
     {
      "text": "Meerfenchel",
      "fach": "pflanze"
     },
     {
      "text": "Bienen",
      "fach": "tier"
     },
     {
      "text": "Sperber",
      "fach": "tier"
     },
     {
      "text": "Hummer",
      "fach": "tier"
     },
     {
      "text": "Krabben",
      "fach": "tier"
     }
    ],
    "tipps": [
     "† Euphorbien, Heliotropien und Meerfenchel wachsen; Bienen, Sperber, Hummer und Krabben sind Tiere."
    ]
   }
  ],
  "aufloesung": "Ned räuchert den Stock mit Schwefel und Blättern aus und gewinnt einige Pfund duftenden Honig: „Mit dem Teig vom Brotfruchtbaum gibt das einen Kuchen.“ – „Lebkuchen!“, ruft Conseil. In der Grotte, deren Wände vom Feuer glatt und mit Glimmer bestreut sind, schläft Arronax ein und träumt, er sei eine Muschel. „Auf! Das Wasser dringt ein!“ Sie retten sich auf den höchsten Punkt. „Es ist die Flut“, sagt Arronax. „Der Ozean steigt draußen, also steigt auch der See.“ Am nächsten Morgen fährt der Nautilus wieder auf hoher See.",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter",
   "titel": "Wanderer von Atlantis"
  },
  "logbuch": {
   "titel": "Gezeiten",
   "text": "Das regelmäßige Steigen (Flut) und Fallen (Ebbe) des Meeres. Weil der Kratersee durch einen Kanal mit dem Ozean verbunden ist, steigt er mit."
  },
  "bildLoesung": "bilder/kap10/k10_08b_die-flut.webp",
  "datei": "k10_l08.json"
 },
 {
  "id": "k11_l01",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 1,
  "titel": "Das Tangmeer",
  "buch": "Bd. 2, Kap. 11 (Anfang)",
  "bild": "bilder/kap11/k11_01_das-tangmeer.webp",
  "szene": "Der Nautilus fährt weiter nach Süden; die Hoffnung auf Europa ist dahin. Ein Arm des Golfstroms umschließt mit warmem Wasser einen kalten, ruhigen Teil des Atlantiks: das Tangmeer. So dicht ist hier das Geflecht aus Algen und Meergras, dass ein Kiel kaum hindurchdringt; Nemo hält sich einige Meter tief, damit sich die Schraube nicht verfängt. Schon Kolumbus schöpfte hier den Verdacht, es gebe eine neue Welt. Warum sammelt sich all das Kraut gerade hier? Der Gelehrte Maury erklärt es mit einem Versuch.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Maurys Versuch: Was entspricht im Atlantik dem Gefäß, der Kreisbewegung, der Mitte und den Korkstückchen?",
    "tafeln": [
     {
      "id": "gefaess",
      "name": "Das Gefäß"
     },
     {
      "id": "kreis",
      "name": "Die Kreisbewegung"
     },
     {
      "id": "mitte",
      "name": "Der ruhigste Punkt in der Mitte"
     },
     {
      "id": "kork",
      "name": "Die Korkstückchen"
     }
    ],
    "karten": [
     {
      "text": "Das Atlantische Meer",
      "passt": [
       {
        "tafel": "gefaess",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Der Golfstrom",
      "passt": [
       {
        "tafel": "kreis",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Das Tangmeer",
      "passt": [
       {
        "tafel": "mitte",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Algen und Meergras",
      "passt": [
       {
        "tafel": "kork",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Baumstämme und Strandgut",
      "passt": [
       {
        "tafel": "kork",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Das Meer ist das Gefäß, der Strom dreht es, in der ruhigen Mitte sammelt sich alles Schwimmende."
    ],
    "notiz": "Maurys Erklärung (Bd. 2, Kap. 11): Tut man Korkstückchen in ein Gefäß und setzt das Wasser in Kreisbewegung, sammeln sie sich in der Mitte, am ruhigsten Punkt. Das Atlantische Meer ist das Gefäß, der Golfstrom die Kreisbewegung, das Tangmeer der Mittelpunkt, zu dem die schwimmenden Körper ziehen. Dort treiben Algen und Meergras, Baumstämme und Strandgut.\n\nVom 23. Februar bis 12. März, neunzehn Tage lang, fährt der Nautilus hundert Lieues in vierundzwanzig Stunden."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Nach dem Tangmeer fährt der Nautilus ohne Pause.",
    "frage": "Neunzehn Tage lang je hundert Lieues. Wie viele Lieues insgesamt?",
    "vorText": "19 × 100 =",
    "nachText": "Lieues",
    "loesung": 1900,
    "stellen": 4,
    "tipps": [
     "Hänge an 19 zwei Nullen an."
    ]
   }
  ],
  "aufloesung": "Über ihnen schwimmen Baumstämme aus den Anden und den Felsengebirgen, vom Amazonas oder Mississippi herabgetragen, Kielstücke und Bretter, so schwer von Muscheln, dass sie nicht mehr aufsteigen. Dann wird das Meer wieder gewöhnlich. Neunzehn Tage lang geschieht wenig. Nemo arbeitet; in Arronax’ Buch über den Meeresgrund stehen am Rand seine Anmerkungen. Nachts klingt manchmal die Orgel. Einmal halten Walfänger den Nautilus für einen kostbaren Wal; Nemo taucht unter, um den wackeren Leuten keine Mühe zu machen.",
  "belohnung": {
   "ep": 120,
   "perlen": 12,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Sargassosee",
   "text": "Heutiger Name des Tangmeers im Atlantik, benannt nach dem Beerentang (Sargassum)."
  },
  "bildLoesung": "bilder/kap11/k11_01b_maurys-gefaess.webp",
  "datei": "k11_l01.json"
 },
 {
  "id": "k11_l02",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 2,
  "titel": "Sechzehntausend Meter",
  "buch": "Bd. 2, Kap. 11 (zweiter Teil)",
  "bild": "bilder/kap11/k11_02_sechzehntausend-meter.webp",
  "szene": "Am 13. März, unter 45° 37' südlicher Breite, will Nemo die tiefste Stelle aufsuchen: Hier fanden andere mit vierzehn- und fünfzehntausend Meter Lot keinen Grund. Die Behälter zu füllen, ginge nicht; die Pumpen könnten das Wasser in der Tiefe nicht wieder hinausdrücken. Also stellt Nemo die geneigten Flächen auf fünfundvierzig Grad und gibt der Schraube volle Kraft. Der Rumpf dröhnt wie eine tönende Saite. „Wie erklären Sie, dass Geschöpfe in solchen Tiefen leben?“, fragt Nemo.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Was weiß man über das Leben in der Tiefe? Wische jede Aussage – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "ja",
      "name": "Stimmt",
      "symbol": "✔",
      "richtung": "links"
     },
     {
      "id": "nein",
      "name": "Stimmt nicht",
      "symbol": "✘",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Senkrechte Strömungen halten das Wasser in Bewegung",
      "fach": "ja"
     },
     {
      "text": "Der Sauerstoff im Meerwasser nimmt mit der Tiefe zu",
      "fach": "ja"
     },
     {
      "text": "Fische aus großer Tiefe haben mehr Sauerstoff in der Schwimmblase",
      "fach": "ja"
     },
     {
      "text": "Austern leben noch in zweitausend Meter Tiefe",
      "fach": "ja"
     },
     {
      "text": "Der Sauerstoff nimmt mit der Tiefe ab",
      "fach": "nein"
     },
     {
      "text": "Wo noch Tiere leben, wachsen auch Wasserpflanzen",
      "fach": "nein"
     }
    ],
    "tipps": [
     "† Der Sauerstoff nimmt zu, nicht ab. Pflanzen verschwinden in der Tiefe vor den Tieren."
    ],
    "notiz": "Leben in der Tiefe (Bd. 2, Kap. 11): Arronax sagt: Man weiß, dass in der Tiefe die Pflanzen schneller verschwinden als die Tiere; wo noch Tiere leben, wächst keine Wasserpflanze mehr. Austern leben in zweitausend Meter Tiefe. Leben ist dort möglich, erstens weil senkrechte Strömungen das Wasser bewegen, zweitens weil der Sauerstoff im Meerwasser mit der Tiefe zunimmt statt abzunehmen. Nemo fügt hinzu: Fische aus großer Tiefe haben mehr Sauerstoff als Stickstoff in der Schwimmblase.\n\nIn sechzehntausend Meter Tiefe trägt der Rumpf sechzehnhundert Atmosphären."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Vier Lieues unter dem Meer.",
    "frage": "16 000 Meter Tiefe, 1600 Atmosphären Druck. Wie viele Meter Wasser ergeben eine Atmosphäre?",
    "vorText": "16 000 : 1600 =",
    "nachText": "Meter",
    "loesung": 10,
    "stellen": 2,
    "tipps": [
     "Streiche bei beiden Zahlen zwei Nullen: 160 : 16."
    ]
   }
  ],
  "aufloesung": "„So, man weiß das?“, sagt Nemo überrascht. „Man hat Grund, es zu wissen, denn es ist wirklich so.“ Nach einer Stunde zeigt das Manometer sechstausend Meter, nach zwei Stunden dreizehntausend, und noch kein Grund. Bei vierzehntausend Meter ragen schwarze Spitzen auf. Die Eisenplatten zittern, die Scheiben scheinen nachzugeben. Bei sechzehntausend Meter, vier Lieues tief, ist alles Leben zurückgeblieben.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Atmosphäre",
   "text": "Maß für Druck. Im Buch: sechzehnhundert Atmosphären, das heißt sechzehnhundert Kilogramm auf jeden Quadratzentimeter."
  },
  "bildLoesung": "bilder/kap11/k11_02b_schwarze-spitzen.webp",
  "datei": "k11_l02.json"
 },
 {
  "id": "k11_l03",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 3,
  "titel": "Die Photographie",
  "buch": "Bd. 2, Kap. 11 (Schluss)",
  "bild": "bilder/kap11/k11_03_die-photographie.webp",
  "szene": "„Diese tiefen Regionen, wohin der Mensch noch nie gedrungen ist!“, ruft Arronax. „Und wir sollen nur die Erinnerung mitnehmen?“ – „Wäre es Ihnen angenehm, mehr mitzunehmen?“, fragt Nemo. „Es ist ganz leicht, eine photographische Ansicht aufzunehmen.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Die Photographie und der Aufstieg: Ordne, was geschieht. Eine Karte geschieht nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ein Objektiv wird in den Salon gebracht."
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Die Läden stehen weit offen, das Wasser ist elektrisch erleuchtet."
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Der Nautilus hält sich unbeweglich."
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "In wenigen Sekunden entsteht ein reines Negativ."
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "„Halten Sie sich fest!“"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Schraube gehemmt, Flächen senkrecht."
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Wie ein fliegender Fisch springt der Nautilus über die Oberfläche."
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Die Behälter werden gefüllt, um tiefer zu sinken."
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst das Bild in Ruhe, dann der Aufstieg. Mit den Behältern taucht Nemo hier nicht."
    ],
    "notiz": "Photographie und Aufstieg (Bd. 2, Kap. 11): Nemo lässt ein Objektiv in den Salon bringen. Die Läden sind weit geöffnet, das Wasser ist elektrisch beleuchtet. Der Nautilus hält sich unbeweglich. In wenigen Sekunden entsteht ein reines Negativ. Dann: „Halten Sie sich fest.“ Die Schraube wird gehemmt, die Flächen senkrecht gestellt, und der Nautilus steigt wie ein Ballon. In vier Minuten legt er die vier Lieues (16 000 Meter) zurück und springt wie ein fliegender Fisch über die Oberfläche. Durch Füllen der Behälter zu tauchen, wäre hier nicht gegangen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Aufstieg dauert nur vier Minuten.",
    "frage": "In vier Minuten steigt der Nautilus 16 000 Meter auf. Wie viele Meter in einer Minute?",
    "vorText": "16 000 : 4 =",
    "nachText": "Meter",
    "loesung": 4000,
    "stellen": 4,
    "tipps": [
     "16 geteilt durch 4, dann drei Nullen."
    ]
   }
  ],
  "aufloesung": "Das Bild zeigt Felsen, die nie das Himmelslicht gesehen haben, den Granitkern der Erde, tiefe Grotten, dahinter eine Wellenlinie von Bergen: glatt, schwarz, glänzend, ohne ein Moospflänzchen. Kaum ist die Aufnahme fertig, wird Arronax zu Boden geworfen. Mit lautem Zischen schießt der Nautilus aufwärts und fällt so heftig zurück, dass die Wogen hoch aufspritzen.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Negativ",
   "text": "Bei der alten Photographie das erste Bild mit vertauschtem Hell und Dunkel; davon wird das „Positiv“ abgezogen."
  },
  "bildLoesung": "bilder/kap11/k11_03b_das-positiv.webp",
  "datei": "k11_l03.json"
 },
 {
  "id": "k11_l04",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 4,
  "titel": "Wie viele Mann?",
  "buch": "Bd. 2, Kap. 12 (erster Teil)",
  "bild": "bilder/kap11/k11_04_wie-viele-mann.webp",
  "szene": "Der Nautilus fährt weiter nach Süden. Will Nemo etwa zum Pol? Ned spricht kaum noch; wenn er Nemo trifft, funkeln seine Augen. Am 14. März kommt er mit Conseil zu Arronax: „Wie viele Mann sind an Bord?“ Zum Steuern genügen wohl zehn, meint Arronax. Aber vielleicht ist der Nautilus eine Zuflucht für alle, die mit der Erde gebrochen haben. „Mein Herr könnte es ausrechnen“, sagt Conseil, „aus der Luft, die der Nautilus fasst.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Conseils Idee: aus der Luft die Zahl der Männer berechnen.",
    "frage": "Ein Mensch braucht in einer Stunde den Sauerstoff von 100 Litern Luft. Wie viele Liter in 24 Stunden?",
    "vorText": "100 × 24 =",
    "nachText": "Liter",
    "loesung": 2400,
    "stellen": 4,
    "tipps": [
     "Hänge an 24 zwei Nullen an."
    ],
    "notiz": "Die Rechnung (Bd. 2, Kap. 12): Jeder Mensch verbraucht in einer Stunde den Sauerstoff von hundert Litern Luft, in vierundzwanzig Stunden also so viel wie zweitausendvierhundert Liter. Der Nautilus fasst fünfzehnhundert Tonnen, die Tonne zu tausend Litern, also fünfzehnhunderttausend Liter Luft. Diese Zahl ist durch zweitausendvierhundert zu teilen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Nautilus fasst 1500 Tonnen zu je 1000 Litern: 1 500 000 Liter Luft.",
    "frage": "Jeder Mann braucht 2400 Liter am Tag. Für wie viele Männer reicht die Luft einen Tag lang?",
    "vorText": "1 500 000 : 2400 =",
    "nachText": "Mann",
    "loesung": 625,
    "stellen": 3,
    "tipps": [
     "Streiche zwei Nullen: 15 000 : 24. Probiere 600 × 24 = 14 400, dann den Rest."
    ]
   }
  ],
  "aufloesung": "„Sechshundertfünfundzwanzig“, wiederholt Ned. „Aber wir alle, Passagiere, Matrosen und Offiziere, machen nicht den zehnten Teil davon aus“, sagt Arronax. „Ich kann Ihnen nur Geduld raten.“ – „Und mehr noch Ergebung“, sagt Conseil. Ned schüttelt den Kopf und geht wortlos. „Er sehnt sich nach allem, was ihm verboten ist“, meint Conseil. „Er würde alles geben, um einmal eine Schenke seines Landes zu besuchen.“",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Tonne",
   "text": "Hier ein Raummaß: Eine Tonne fasst tausend Liter. Der Nautilus fasst fünfzehnhundert Tonnen."
  },
  "bildLoesung": "bilder/kap11/k11_04b_ned-geht.webp",
  "datei": "k11_l04.json"
 },
 {
  "id": "k11_l05",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 5,
  "titel": "Die Südwale",
  "buch": "Bd. 2, Kap. 12 (zweiter Teil)",
  "bild": "bilder/kap11/k11_05_die-suedwale.webp",
  "szene": "Gegen elf Uhr gerät der Nautilus an der Oberfläche unter einen Trupp Wale. Ned erinnert sich an seine Tage als Harpunier. „Sind die hier ebenso groß wie im Norden?“ Er erzählt von Pottfischen, die man für Inseln hält, und vom Wal mit der Harpune aus der Beringstraße, den er bei Grönland fand. Dann eilt er zu Nemo und bittet um eine Jagd, „sei’s auch nur, um mein Handwerk nicht zu vergessen“.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Ned erzählt von Walen. Seemannsgarn oder wahr? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "garn",
      "name": "Seemannsgarn",
      "symbol": "🧶",
      "richtung": "links"
     },
     {
      "id": "wahr",
      "name": "Wahr",
      "symbol": "✔",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Pottfische, die man für Inseln hält und auf denen man Feuer macht",
      "fach": "garn"
     },
     {
      "text": "Wale, die in vierzehn Tagen um die ganze Erde schwimmen",
      "fach": "garn"
     },
     {
      "text": "Wale von dreihundert Fuß Länge",
      "fach": "garn"
     },
     {
      "text": "Die Südwale sind fast ebenso groß wie die im Norden",
      "fach": "wahr"
     },
     {
      "text": "Der Nordwal wagt sich nicht in die warmen Gewässer am Äquator",
      "fach": "wahr"
     }
    ],
    "tipps": [
     "† Was Arronax übertrieben nennt, ist Seemannsgarn. Was er selbst sagt, ist wahr."
    ],
    "notiz": "Wale (Bd. 2, Kap. 12): Arronax sagt, die Südwale seien fast ebenso groß wie die nördlichen; der Nordwal wage sich nicht in die warmen Gewässer des Äquators. Ned erzählt, man halte Pottfische für Inseln und mache Feuer auf ihnen; Wale könnten in vierzehn Tagen um die Erde schwimmen; es gebe dreihundert Fuß lange Wale. Arronax nennt solches übertrieben, Ned selbst glaubt „nicht allzuviel“ daran.\n\nNemo zu Neds Bitte: „Wir brauchen an Bord keinen Tran. Hier wäre es töten, nur um zu töten. So hat man bereits die ganze Baffinsbai verödet. Lasst die armen Wale in Ruhe, die an Pottfischen, Schwert- und Sägefischen schon genug Feinde haben.“ Den Dugong im Roten Meer erlaubte er, um der Mannschaft frisches Fleisch zu verschaffen."
   },
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Ned bittet um eine Jagd. Lege jede Antwort Nemos auf die Tafel, zu der sie gehört.",
    "tafeln": [
     {
      "id": "bitte",
      "name": "Neds Bitte: eine Jagd auf die Wale"
     },
     {
      "id": "dugong",
      "name": "Der Dugong im Roten Meer"
     }
    ],
    "karten": [
     {
      "text": "„Wir brauchen an Bord keinen Tran.“",
      "passt": [
       {
        "tafel": "bitte",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„Hier wäre es töten, nur um zu töten.“",
      "passt": [
       {
        "tafel": "bitte",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„So hat man bereits die ganze Baffinsbai verödet.“",
      "passt": [
       {
        "tafel": "bitte",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„Die Wale haben an Pottfischen, Schwert- und Sägefischen Feinde genug.“",
      "passt": [
       {
        "tafel": "bitte",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "„Frisches Fleisch für die Mannschaft.“",
      "passt": [
       {
        "tafel": "dugong",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Alles spricht gegen die Waljagd; nur das frische Fleisch erklärt den Dugong."
    ]
   }
  ],
  "aufloesung": "Ned pfeift halblaut seinen Yankee Doodle, steckt die Hände in die Taschen und dreht sich um. Doch Nemo hat Recht: Der Eifer der Walfänger wird diese Tiere einmal ausrotten. Acht Meilen entfernt nähern sich Pottfische, die Feinde der Wale. Eine Stunde lang wirft sich der Nautilus mit seinem Sporn zwischen sie und die Wale. Danach ist Neds Begeisterung verflogen: „Ich bin kein Metzger, sondern ein Jäger, und das ist eine Metzelei.“ – „Jeder hat seine Waffe“, sagt Nemo und blickt ihn scharf an. Von nun an wird Neds Stimmung gegen Nemo immer übler.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Pottfisch",
   "text": "Alter Name des Pottwals: bis fünfundzwanzig Meter lang, der riesige Kopf ein Drittel des Körpers, kräftige Zähne. Im Kopf trägt er das kostbare Walrat."
  },
  "bildLoesung": "bilder/kap11/k11_05b_die-wale-in-ruhe.webp",
  "datei": "k11_l05.json"
 },
 {
  "id": "k11_l06",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 6,
  "titel": "Ins Packeis",
  "buch": "Bd. 2, Kap. 13 (erster Teil)",
  "bild": "bilder/kap11/k11_06_ins-packeis.webp",
  "szene": "Am 14. März zeigt sich unter dem 55. Breitengrad das erste Treibeis. Ein blendend weißer Streifen am Himmel kündigt eine Eisbank an. Die Blöcke werden größer: manche mit grünen Adern, andere wie riesige Amethyste, auf denen Tausende Polarvögel nisten. Nemo steht oft auf der Plattform, schweigend; dann übernimmt er selbst das Manöver. Am 16. März um acht Uhr früh kreuzt der Nautilus den südlichen Polarkreis. „Wohin fährt er denn?“ – „Vorwärts“, sagt Conseil.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "Durchs Packeis: Ziehe den Weg des Nautilus vom Treibeis durch alle Wegpunkte bis vor die Eisdecke. Eisberge versperren den Weg.",
    "breite": 6,
    "hoehe": 10,
    "wegpunkte": [
     {
      "x": 1,
      "y": 9,
      "name": "Treibeis unter dem 55. Breitengrad (14. März)"
     },
     {
      "x": 4,
      "y": 8,
      "name": "Breite der Süd-Orkney-Inseln (15. März)"
     },
     {
      "x": 5,
      "y": 5,
      "name": "Der südliche Polarkreis (16. März, acht Uhr)"
     },
     {
      "x": 2,
      "y": 4,
      "name": "Ein Eisfeld: der Nautilus spaltet es wie ein Keil"
     },
     {
      "x": 3,
      "y": 1,
      "name": "Vor der Eisdecke (18. März)"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 8,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 3,
      "y": 8,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 2,
      "y": 7,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 5,
      "y": 7,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 0,
      "y": 6,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 3,
      "y": 6,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 4,
      "y": 5,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 1,
      "y": 4,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 4,
      "y": 3,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 5,
      "y": 3,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 1,
      "y": 2,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 0,
      "y": 1,
      "kurz": "▲",
      "name": "Eisberg"
     },
     {
      "x": 0,
      "y": 0,
      "kurz": "▬",
      "name": "Die Eisdecke"
     },
     {
      "x": 1,
      "y": 0,
      "kurz": "▬",
      "name": "Die Eisdecke"
     },
     {
      "x": 2,
      "y": 0,
      "kurz": "▬",
      "name": "Die Eisdecke"
     },
     {
      "x": 3,
      "y": 0,
      "kurz": "▬",
      "name": "Die Eisdecke"
     },
     {
      "x": 4,
      "y": 0,
      "kurz": "▬",
      "name": "Die Eisdecke"
     },
     {
      "x": 5,
      "y": 0,
      "kurz": "▬",
      "name": "Die Eisdecke"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "Oben Süden: die Eisdecke. Nemo findet immer eine Lücke.",
    "tipps": [
     "† Erst nach rechts zu den Süd-Orkneys, hinauf zum Polarkreis, nach links zum Eisfeld, dann zur Eisdecke."
    ],
    "minZuege": 16,
    "notiz": "Ins Eis (Bd. 2, Kap. 13): 14. März: Treibeis unter dem 55. Breitengrad. 15. März: Die Breite der Süd-Shetland- und Süd-Orkney-Inseln liegt hinter ihnen. 16. März, acht Uhr früh: Der Nautilus kreuzt den südlichen Polarkreis. Am 16. März spaltet er ein Eisfeld wie ein Keil. 18. März: Eine endlose Schranke von Eisbergen, die Eisdecke, versperrt den Weg."
   }
  ],
  "aufloesung": "Schneestürme, Nebel, der Schnee so hart, dass man ihn mit dem Beil zerhauen muss. Der Kompass irrt, weil der magnetische Südpol nahe ist. Am 18. März versperrt eine endlose Mauer aus Eisbergen den Weg: 67° 39' südlicher Breite. „Die Eisdecke“, sagt Ned. „Was dahinter ist? Eis, nichts als Eis! Zurück in den Norden muss er.“ Doch auch rückwärts geht es nicht mehr; die Wege haben sich geschlossen, und um zwei Uhr ist der Nautilus eingefroren.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Südlicher Polarkreis",
   "text": "Breitenkreis bei etwa 66,5° südlicher Breite; südlich davon geht die Sonne im Winter tagelang nicht auf."
  },
  "bildLoesung": "bilder/kap11/k11_06b_die-eisdecke.webp",
  "datei": "k11_l06.json"
 },
 {
  "id": "k11_l07",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 7,
  "titel": "Darunter her",
  "buch": "Bd. 2, Kap. 13 (Schluss)",
  "bild": "bilder/kap11/k11_07_darunter-her.webp",
  "szene": "„Wir stecken fest“, sagt Arronax. „Sie sehen nur Hindernisse!“, erwidert Nemo. „Der Nautilus wird sich nicht nur befreien, er wird weiter dringen: nach dem Südpol.“ – „Dann sprengen wir die Eisdecke oder fahren darüber hinaus!“, spottet Arronax. „Nicht darüber“, sagt Nemo ruhig, „aber darunter her.“ Damit Arronax ihm keine Verwegenheit vorwirft, legt Nemo zuerst alle Einwände vor.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Nemos Einwände: Lege jede Antwort auf den Einwand, den sie widerlegt.",
    "tafeln": [
     {
      "id": "tief",
      "name": "Das Eis reicht tief hinab"
     },
     {
      "id": "luft",
      "name": "Mehrere Tage ohne frische Luft"
     },
     {
      "id": "zu",
      "name": "Das Meer am Pol könnte zugefroren sein"
     }
    ],
    "karten": [
     {
      "text": "Eisberge reichen höchstens dreihundert Meter tief – nichts für den Nautilus",
      "passt": [
       {
        "tafel": "tief",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Die großen Behälter mit Luft füllen",
      "passt": [
       {
        "tafel": "luft",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Mit dem Sporn das Eis schräg durchbohren",
      "passt": [
       {
        "tafel": "zu",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Kältepol und Erdpol fallen nicht zusammen: Freies Meer ist möglich",
      "passt": [
       {
        "tafel": "zu",
        "art": "widerlegt"
       }
      ]
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Tiefe gegen Tiefe, Luft gegen Luft; Sporn und freies Meer gegen das Zufrieren."
    ],
    "notiz": "Einwände und Antworten (Bd. 2, Kap. 13): Auf einen Fuß Eis über dem Meer kommen drei darunter. Die Eisberge sind nicht über hundert Meter hoch, reichen also nicht über dreihundert Meter tief – nichts für den Nautilus. Für mehrere Tage ohne frische Luft schlägt Arronax vor, die großen Behälter mit Luft zu füllen. Wäre das Meer am Pol zugefroren, könnte der Nautilus mit seinem Sporn die Eisdecke schräg durchbohren. Außerdem fallen Kältepol und Erdpol nicht zusammen; dort kann freies Meer sein."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Auf einen Fuß Eis über dem Wasser kommen drei Fuß darunter.",
    "frage": "Die Eisberge sind höchstens 100 Meter hoch. Wie tief reichen sie?",
    "vorText": "100 × 3 =",
    "nachText": "Meter",
    "loesung": 300,
    "stellen": 3,
    "tipps": [
     "Dreimal so tief wie hoch."
    ]
   }
  ],
  "aufloesung": "„Sie haben so viele Einwände gehabt und überwältigen mich nun mit Ihren Gründen“, sagt Nemo. Arronax übertrifft ihn schon an Kühnheit. Conseil: „Wie es meinem Herrn gefällt.“ Ned zuckt die Achseln: „Zum Pol vielleicht, aber zurück kommen Sie nicht!“ Die Pumpen pressen Luft in die Behälter, zehn Mann hauen mit Beilen das Eis um den Rumpf auf, und der Nautilus taucht. In achthundert Meter Tiefe geht es den 52. Meridian entlang nach Süden. Wieder und wieder stößt er von unten an das Eis: Es ist noch dick. Am Morgen des 19. März tritt Nemo in den Salon: „Das freie Meer!“",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Eisberg",
   "text": "Schwimmender Eisberg: Der größere Teil liegt unter Wasser. Nemo rechnet mit einem Teil darüber und drei Teilen darunter."
  },
  "bildLoesung": "bilder/kap11/k11_07b_das-freie-meer.webp",
  "datei": "k11_l07.json"
 },
 {
  "id": "k11_l08",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 8,
  "titel": "Das Land am Pol",
  "buch": "Bd. 2, Kap. 14 (erster Teil)",
  "bild": "bilder/kap11/k11_08_das-land-am-pol.webp",
  "szene": "Drei Grad über Null, beinahe Frühling. „Sind wir am Pol?“ – „Ich weiß es nicht. Zu Mittag nehmen wir die Höhe.“ Vor einer Insel hält der Nautilus; das Boot bringt Nemo, Arronax, Conseil und zwei Matrosen an Land. Ned bleibt an Bord. „Ihnen gehört die Ehre, zuerst dieses Land zu betreten“, sagt Arronax. Nemo springt auf den Sand, steigt auf einen Felsen und steht fünf Minuten mit gekreuzten Armen, stumm. Der Boden ist rötlicher Tuff, voller Lava und Schlacke. Mittags bleibt die Sonne hinter Nebel: „Auf morgen.“ Am nächsten Tag geht Arronax mit Conseil die Küste entlang.",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Am Land des Pols: Vogel oder Robbe? Wische jedes Tier – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "vogel",
      "name": "Vögel",
      "symbol": "🐧",
      "richtung": "links"
     },
     {
      "id": "robbe",
      "name": "Robben und Walrosse",
      "symbol": "🦭",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Pinguine",
      "fach": "vogel"
     },
     {
      "text": "Weiße Strandläufer mit rotem Augenring",
      "fach": "vogel"
     },
     {
      "text": "Rußfarbige Albatrosse",
      "fach": "vogel"
     },
     {
      "text": "Riesige Sturmvögel",
      "fach": "vogel"
     },
     {
      "text": "See-Elefanten mit kurzem Rüssel",
      "fach": "robbe"
     },
     {
      "text": "Robben mit Bullenbeißerkopf",
      "fach": "robbe"
     },
     {
      "text": "Walrosse mit langen Hauern",
      "fach": "robbe"
     }
    ],
    "tipps": [
     "† Was fliegt oder watschelt und Federn hat, ist ein Vogel – auch der Pinguin."
    ],
    "notiz": "Tiere am Pol (Bd. 2, Kap. 14): Vögel: Pinguine, im Wasser flink, an Land schwerfällig; weiße Strandläufer mit kurzem Schnabel und rotem Ring ums Auge; rußfarbige Albatrosse mit vier Meter Flügelweite; riesige Sturmvögel. Robbenartige: Robben mit weißen Haaren und Bullenbeißerkopf; See-Elefanten mit kurzem, beweglichem Rüssel; Walrosse mit langen Hauern aus Elfenbein."
   }
  ],
  "aufloesung": "„Es ist ein Glück, dass Ned nicht bei uns ist“, sagt Conseil, und Arronax stimmt zu: Nemo will nicht unnütz das Blut harmloser Tiere vergossen sehen. Die Robben lassen sich nicht stören; hinter einem Vorgebirge jauchzen Walrosse im Spiel. Auf dem Glatteis fällt Arronax hin. „Wenn mein Herr die Beine auseinanderspreizen wollte, hielte er besser das Gleichgewicht.“ Auch am 20. März zeigt sich die Sonne nicht. Morgen, am 21. März, verschwindet sie für sechs Monate. Morgen ist die letzte Gelegenheit.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "gegenstand": "Pinguinei",
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Pinguinei",
   "text": "Arronax findet ein riesiges Pinguinei, isabellfarben, mit Zeichen wie Hieroglyphen. Conseil trägt es wie chinesisches Porzellan an Bord; es kommt in einen Glaskasten des Museums."
  },
  "bildLoesung": "bilder/kap11/k11_08b_die-walrosse.webp",
  "datei": "k11_l08.json"
 },
 {
  "id": "k11_l09",
  "kapitel": 11,
  "kapitelTitel": "Tangmeer und Südpol",
  "level": 9,
  "titel": "Zwölf Uhr",
  "buch": "Bd. 2, Kap. 14 (Schluss)",
  "bild": "bilder/kap11/k11_09_zwoelf-uhr.webp",
  "szene": "Am 21. März klart es auf. Nemo steigt mit Chronometer, Fernrohr und Barometer auf einen fünfhundert Meter hohen Gipfel aus Porphyr und Basalt, so leicht, dass ein Gämsenjäger ihn beneiden würde. Im Norden steht die Sonne wie eine Feuerkugel, der Horizont schneidet sie schon an. „Wenn die Sonnenscheibe am 21. März um zwölf Uhr genau vom Horizont halbiert wird, bin ich am Südpol.“ Arronax hält das Chronometer mit klopfendem Herzen. „Zwölf Uhr!“ – „Der Südpol“, sagt Nemo ernst und lässt ihn durchs Fernrohr sehen. Dann zählt er auf, wer vor ihm am weitesten kam.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Wer kam wie weit nach Süden? Ordne von Nord nach Süd. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Gherrick 1600: 64°"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Cook 1773: 67° 30'"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Cook 1774: 71° 15'"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Weddell 1825: 74° 15'"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "James Ross: 78° 4'"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Kapitän Nemo, 21. März 1868: 90°"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Dumont d’Urville 1838: 80°"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Je größer der Breitengrad, desto weiter südlich. Dumont d’Urville musste schon bei 62° 57' umkehren."
    ],
    "notiz": "Nemos Liste (Bd. 2, Kap. 14): 1600 erreichte der Holländer Gherrick 64° südlicher Breite. 1773 kam Cook bis 67° 30', 1774 bis 71° 15'. 1825 drang Weddell bis 74° 15'. 1838 musste Dumont d’Urville bei 62° 57' vor der Eisdecke halten. James Ross kam zuletzt bis 78° 4'. „Nun aber habe ich, Kapitän Nemo, am 21. März 1868 den Südpol unter dem 90. Grad erreicht.“\n\nAm 21. März verschwindet die Sonne am Pol für sechs Monate; die lange Polarnacht beginnt."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "„Lebe wohl, Sonne!“",
    "frage": "Am 21. März (3. Monat) verschwindet die Sonne für sechs Monate. In welchem Monat kehrt sie zurück?",
    "vorText": "3 + 6 =",
    "nachText": ". Monat",
    "loesung": 9,
    "stellen": 1,
    "tipps": [
     "Zähle vom März sechs Monate weiter."
    ]
   }
  ],
  "aufloesung": "„Nun aber habe ich, Kapitän Nemo, am 21. März 1868 den Südpol unter dem 90. Grad erreicht, und ich nehme von diesem Teil des Erdkreises Besitz.“ – „In wessen Namen, Kapitän?“ – „In meinem eigenen!“ Nemo entfaltet eine schwarze Flagge mit einem goldenen N. Dann wendet er sich zur Sonne, deren letzte Strahlen das Meer berühren: „Lebe wohl, Sonne, und lass eine sechsmonatige Nacht ihre Schatten über mein neues Reich breiten!“",
  "belohnung": {
   "ep": 250,
   "perlen": 25,
   "hinweis": "† Platzhalter",
   "titel": "Zeuge am Südpol"
  },
  "logbuch": {
   "titel": "Äquinoktium",
   "text": "Tagundnachtgleiche um den 21. März und 23. September. Am Südpol geht die Sonne im März für ein halbes Jahr unter und im September wieder auf."
  },
  "bildLoesung": "bilder/kap11/k11_09b_die-schwarze-flagge.webp",
  "datei": "k11_l09.json"
 },
 {
  "id": "k12_l01",
  "kapitel": 12,
  "kapitelTitel": "Gefangen im Eis",
  "level": 1,
  "titel": "Ein Unfall",
  "buch": "Bd. 2, Kap. 15 (erster Teil)",
  "bild": "bilder/kap12/k12_01_ein-unfall.webp",
  "szene": "Am 22. März um sechs Uhr früh beginnt die Abfahrt. Zwölf Grad unter Null, das Südkreuz strahlt im Zenit, das Meer beginnt zu gefrieren. Der Nautilus taucht auf tausend Fuß und fährt nach Norden, unter die Eisdecke. Um drei Uhr nachts wird Arronax durch einen heftigen Stoß aus dem Bett geschleudert. Im Salon sind die Möbel umgestürzt. Die Bilder der rechten Wand liegen fest an der Tapete, die der linken stehen unten einen Fuß ab: Der Nautilus liegt auf der rechten Seite, unbeweglich. Das Manometer zeigt dreihundertsechzig Meter. Nach zwanzig Minuten kommt Nemo. „Ein Zwischenfall, Kapitän?“ – „Nein. Diesmal ein Unfall.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Ein Unfall: Lege Nemos Erklärung in die richtige Reihenfolge. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Wärmeres Wasser und Stöße untergraben die Basis des Eisbergs"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Sein Schwerpunkt verändert sich"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Der ganze Berg stürzt um"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Er fällt gegen den Nautilus"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Er gleitet darunter"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Er hebt ihn in weniger dichte Schichten"
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Dort liegt der Nautilus auf der Seite fest"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Der Steuermann hat einen Fehler gemacht"
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst unten weggeschmolzen, dann kippt der Berg, trifft, gleitet unter den Nautilus und hebt ihn. Ein Fehler der Menschen war es nicht."
    ],
    "notiz": "Nemos Erklärung (Bd. 2, Kap. 15): „Ein ungeheurer Eisblock, ein ganzer Berg, hat sich umgewendet. Wenn die Eisberge durch wärmeres Wasser oder wiederholte Stöße an ihrer Basis untergraben sind, verändert sich ihr Schwerpunkt. Dann stürzen sie um. Ein solcher Block ist beim Umstürzen gegen den Nautilus gefallen. Dann glitt er darunter, hob ihn in minder dichte Schichten, wo er jetzt auf der Seite festliegt.“ Bei den Manövern ist kein Versehen vorgekommen: eine Laune der Natur, nicht die Unerfahrenheit der Menschen."
   }
  ],
  "aufloesung": "„Eine Laune der Natur, nicht die Unerfahrenheit der Menschen“, sagt Nemo. „Menschlichen Gesetzen kann man trotzen, Naturgesetzen nicht.“ Die Pumpen leeren die Behälter, doch der Block steigt mit. Dann eine leichte Bewegung: Der Boden wird wieder waagrecht. „Endlich aufrecht!“ Nemo lässt den Aufstieg anhalten, ehe der Nautilus gegen die Eisdecke stößt.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Schwerpunkt",
   "text": "Der Punkt, um den sich ein Körper im Gleichgewicht hält. Wird ein Eisberg unten weggeschmolzen, wandert sein Schwerpunkt, und er kippt."
  },
  "bildLoesung": "bilder/kap12/k12_01b_der-umgestuerzte-berg.webp",
  "datei": "k12_l01.json"
 },
 {
  "id": "k12_l02",
  "kapitel": 12,
  "kapitelTitel": "Gefangen im Eis",
  "level": 2,
  "titel": "Der Eistunnel",
  "buch": "Bd. 2, Kap. 15 (Schluss)",
  "bild": "bilder/kap12/k12_02_der-eistunnel.webp",
  "szene": "Die Läden öffnen sich. Der Nautilus schwimmt frei, doch zehn Meter zu beiden Seiten ragt eine glänzende Eiswand. Das Licht der Leuchte bricht sich im Eis wie in einer Mine von Edelsteinen, Saphir und Smaragd. „Wie herrlich!“, ruft Conseil. „Prachtvoll“, gibt Ned zu, „ich bin entrüstet, dass ich nicht nein sagen kann.“ Dann nimmt der Nautilus Fahrt auf, und Conseil hält sich die Augen zu: „Schaue nicht, mein Herr!“ Die Eiswände blitzen wie eine Scheide von Blitzen.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Wo ist das Eis? Lege jede Beobachtung an ihren Ort.",
    "tafeln": [
     {
      "id": "oben",
      "name": "Über dem Nautilus"
     },
     {
      "id": "unten",
      "name": "Unter dem Nautilus"
     },
     {
      "id": "seiten",
      "name": "Zu beiden Seiten"
     }
    ],
    "karten": [
     {
      "text": "Die Unterseite der Eisdecke wie ein ungeheurer Plafond",
      "passt": [
       {
        "tafel": "oben",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Der umgestürzte Block, an zwei Stützpunkten festgeklemmt",
      "passt": [
       {
        "tafel": "unten",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Glänzende Eiswände in zehn Meter Abstand",
      "passt": [
       {
        "tafel": "seiten",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 3,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Plafond heißt Zimmerdecke: oben. Der umgestürzte Block liegt darunter."
    ],
    "notiz": "Der Eistunnel (Bd. 2, Kap. 15): Zehn Meter zu beiden Seiten ragt eine glänzende Eiswand. Über ihnen bildet die Unterseite der Eisdecke einen ungeheuren Plafond (eine Zimmerdecke). Unter ihnen liegt der umgestürzte Block, an zwei Stützpunkten festgehalten.\n\nDie Uhrzeiten: Um drei Uhr früh der heftige Stoß. Zwanzig Minuten später tritt Nemo ein. Um fünf Uhr stößt das Vorderteil an, der Nautilus fährt rückwärts. Um acht Uhr fünfundzwanzig ein Stoß am Hinterteil: Auch im Süden ist der Weg versperrt."
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Die Nacht im Eistunnel: Lege jedes Ereignis auf seine Uhrzeit.",
    "plaetze": [
     {
      "id": "g1",
      "label": "3.00 Uhr"
     },
     {
      "id": "g2",
      "label": "3.20 Uhr"
     },
     {
      "id": "g3",
      "label": "5.00 Uhr"
     },
     {
      "id": "g4",
      "label": "8.25 Uhr"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ein heftiger Stoß wirft Arronax aus dem Bett"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Nemo kommt in den Salon"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Stoß am Vorderteil, der Nautilus fährt rückwärts"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Stoß am Hinterteil: auch im Süden versperrt"
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Drei Uhr der Unfall, zwanzig Minuten später Nemo, um fünf vorne, um acht Uhr fünfundzwanzig hinten."
    ]
   }
  ],
  "aufloesung": "Um fünf Uhr stößt der Bug an; der Tunnel hat nach Norden keinen Ausgang. Der Nautilus fährt rückwärts nach Süden, zwanzig Meilen in der Stunde in dem engen Raum. Arronax nimmt mechanisch ein Buch zur Hand: sein eigenes Werk über die großen Meerestiefen. „Bleiben wir beisammen“, bittet er die Freunde. Um acht Uhr fünfundzwanzig ein Stoß am Heck. „Der Weg ist auch im Süden versperrt?“ – „Ja. Der Eisberg hat jeden Ausweg abgeschnitten.“",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Saphir und Smaragd",
   "text": "Edelsteine: Der Saphir leuchtet blau, der Smaragd grün. So schimmern die Eiswände im Licht der Leuchte."
  },
  "bildLoesung": "bilder/kap12/k12_02b_der-kerker.webp",
  "datei": "k12_l02.json"
 },
 {
  "id": "k12_l03",
  "kapitel": 12,
  "kapitelTitel": "Gefangen im Eis",
  "level": 3,
  "titel": "Zwei Arten zu sterben",
  "buch": "Bd. 2, Kap. 16 (erster Teil)",
  "bild": "bilder/kap12/k12_03_zwei-arten-zu-sterben.webp",
  "szene": "Ned schlägt mit der Faust auf den Tisch. Nemo kreuzt die Arme und spricht ruhig, wie ein Professor der Mathematik: „In unserer Lage gibt es zwei Arten zu sterben: das Erdrücken und das Ersticken.“ Die Behälter reichen nur noch für achtundvierzig Stunden; seit sechsunddreißig Stunden ist der Nautilus unter Wasser. Nemo lässt ihn auf den Eisboden sinken, dreihundertfünfzig Meter tief. Die Lote zeigen: Die Seitenwände sind über fünfzehn Meter dick, unter dem Nautilus sind es zehn. Ned bietet an: „Ich führe die Hacke so gut wie die Harpune.“",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Gefahr oder Hilfe? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "gefahr",
      "name": "Gefahr",
      "symbol": "⚠",
      "richtung": "links"
     },
     {
      "id": "hilfe",
      "name": "Hilfe",
      "symbol": "⛏",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Erdrücken durch das Eis",
      "fach": "gefahr"
     },
     {
      "text": "Ersticken, wenn die Luft verbraucht ist",
      "fach": "gefahr"
     },
     {
      "text": "Das Wasser ringsum beginnt zu gefrieren",
      "fach": "gefahr"
     },
     {
      "text": "Kohlensäure in der Luft des Nautilus",
      "fach": "gefahr"
     },
     {
      "text": "Die Luftapparate mit reiner Luft aus den Behältern",
      "fach": "hilfe"
     },
     {
      "text": "Hacke und Schaufel",
      "fach": "hilfe"
     },
     {
      "text": "Ned bietet seine Hilfe an",
      "fach": "hilfe"
     }
    ],
    "tipps": [
     "† Was bedroht, ist Gefahr; was beim Graben und Atmen hilft, ist Hilfe."
    ],
    "notiz": "Die Lage (Bd. 2, Kap. 16): Nemo nennt zwei Arten zu sterben: das Erdrücken und das Ersticken. Die Behälter reichen nur noch zwei Tage. Die Arbeiter tragen Rouquayrol-Apparate mit reiner Luft aus den Behältern und führen Hacke und Schaufel. Ned bietet an, die Hacke zu führen. Später beginnt das Wasser ringsum zu gefrieren, und die Luft an Bord ist voll Kohlensäure.\n\nUnter dem Nautilus sind es zehn Meter Eis. Nach zwölf Stunden Arbeit ist ein Meter weggeschafft."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Unter dem Nautilus liegen zehn Meter Eis.",
    "frage": "In zwölf Stunden schaffen sie einen Meter. Wie viele Stunden für alle zehn Meter?",
    "vorText": "10 × 12 =",
    "nachText": "Stunden",
    "loesung": 120,
    "stellen": 3,
    "tipps": [
     "Zehnmal zwölf Stunden."
    ]
   }
  ],
  "aufloesung": "Ein Dutzend Männer steht auf der Eisbank, unter ihnen Ned, an seinem Wuchs kenntlich, und Nemo. Links vom Nautilus wird eine Grube abgesteckt, so groß wie der Rumpf. Die abgeschlagenen Blöcke sind leichter als Wasser und fliegen zur Decke des Tunnels empor. Nach zwölf Stunden ist ein Meter geschafft. „Fünf Nächte und vier Tage“, rechnet Arronax, „und wir haben nur für zwei Tage Luft.“ – „Und dann stecken wir immer noch unter der Eisdecke“, sagt Ned.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Rouquayrol-Apparat",
   "text": "Der Luftbehälter, den die Taucher auf dem Rücken tragen. Gefüllt aus den Behältern des Nautilus, gibt er den Arbeitern reine Luft."
  },
  "bildLoesung": "bilder/kap12/k12_03b_die-grube.webp",
  "datei": "k12_l03.json"
 },
 {
  "id": "k12_l04",
  "kapitel": 12,
  "kapitelTitel": "Gefangen im Eis",
  "level": 4,
  "titel": "Siedendes Wasser",
  "buch": "Bd. 2, Kap. 16 (zweiter Teil)",
  "bild": "bilder/kap12/k12_04_siedendes-wasser.webp",
  "szene": "Am Morgen merkt Arronax beim Arbeiten: Die Seitenwände rücken näher. Das stille Wasser ringsum gefriert. Am 26. März, beim fünften Meter, ist die linke Wand schon fast vier Meter herangekommen. Die Hacke fällt ihm aus der Hand. Nemo führt ihn in den Salon. „Wäre mein Nautilus stark genug, dann käme uns das Gefrieren zu Hilfe: Es würde das Eis sprengen, wie es Steine sprengt!“ – „Er würde platt wie ein Stück Blech.“ – „Ich weiß.“ Übermorgen sind die Behälter leer. Da entfährt es Nemo: „Siedendes Wasser!“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Zwei Gedanken: Lege jede Karte auf den Plan, den sie widerlegt.",
    "tafeln": [
     {
      "id": "frost",
      "name": "Den Frost für sich arbeiten lassen"
     },
     {
      "id": "gefriert",
      "name": "Das Wasser ringsum gefriert"
     }
    ],
    "karten": [
     {
      "text": "Der Nautilus würde platt wie ein Stück Blech",
      "passt": [
       {
        "tafel": "frost",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Siedende Wasserstrahlen aus den Pumpen",
      "passt": [
       {
        "tafel": "gefriert",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Die Destillierapparate der Küche erhitzen das Wasser auf hundert Grad",
      "passt": [
       {
        "tafel": "gefriert",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Die Hitze der elektrischen Säulen läuft durch die Schlangenrohre",
      "passt": [
       {
        "tafel": "gefriert",
        "art": "widerlegt"
       }
      ]
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Der Druck des Frostes würde den Nautilus zerquetschen. Alles Heiße wirkt gegen das Gefrieren."
    ],
    "notiz": "Zwei Gedanken (Bd. 2, Kap. 16): Nemo: Wäre der Nautilus stark genug, würde das Gefrieren das Eis sprengen. Arronax: Der Nautilus würde platt wie ein Stück Blech. Dann Nemos Idee: siedendes Wasser! Die Destillierapparate der Küche werden gefüllt, die Hitze der elektrischen Säulen läuft durch die Schlangenrohre, in Minuten hat das Wasser hundert Grad. Die Pumpen spritzen es siedend hinaus.\n\nAußen zeigt das Thermometer sieben Grad unter Null. Nach drei Stunden sechs, zwei Stunden später vier, in der Nacht ein Grad unter Null. Das Meerwasser gefriert erst bei zwei Grad unter Null."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Die Pumpen arbeiten die ganze Nacht.",
    "frage": "Außen waren es sieben Grad unter Null, in der Nacht steigt das Wasser auf einen Grad unter Null. Um wie viele Grad ist es gestiegen?",
    "vorText": "7 − 1 =",
    "nachText": "Grad",
    "loesung": 6,
    "stellen": 1,
    "tipps": [
     "Von minus sieben bis minus eins."
    ]
   }
  ],
  "aufloesung": "Nach drei Stunden zeigt das Thermometer sechs Grad unter Null, zwei Stunden später vier, in der Nacht einen. Das Meerwasser gefriert erst bei zwei Grad unter Null: Sie werden nicht einfrieren. „Wir werden nicht erdrückt“, sagt Nemo. „Nur das Ersticken ist noch zu fürchten.“",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Destillation",
   "text": "Wasser wird verdampft und wieder abgekühlt; so entsteht aus Meerwasser Trinkwasser. Nemo nutzt die Apparate jetzt, um Wasser zum Sieden zu bringen."
  },
  "bildLoesung": "bilder/kap12/k12_04b_dampf-im-eis.webp",
  "datei": "k12_l04.json"
 },
 {
  "id": "k12_l05",
  "kapitel": 12,
  "kapitelTitel": "Gefangen im Eis",
  "level": 5,
  "titel": "Ein Apparat für zwei",
  "buch": "Bd. 2, Kap. 16 (dritter Teil)",
  "bild": "bilder/kap12/k12_05_ein-apparat-fuer-zwei.webp",
  "szene": "Am 27. März sind sechs Meter geschafft, vier bleiben, achtundvierzig Stunden Arbeit. Die Luft im Nautilus lässt sich nicht mehr erneuern. Um drei Uhr nachmittags liegt Arronax kraftlos da. Conseil weicht nicht von seiner Seite: „Könnte ich doch aufhören zu atmen, um meinem Herrn mehr Luft zu lassen!“ Draußen bei der Arbeit kann man wenigstens atmen. Doch niemand bleibt länger als seine Zeit: Bei der Ablösung gibt jeder dem Keuchenden den lebenspendenden Ranzen ab. Nemo geht mit dem Beispiel voran.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "bahnenplan",
    "aufgabe": "Ein Luftapparat für zwei: Wähle eine Rolle und tippe die Felder an (oder ziehe die Karte). In jeder Schicht arbeitet genau einer, keiner bleibt zwei Schichten in derselben Rolle.",
    "bahnen": [
     {
      "id": "erster",
      "name": "Erster Mann"
     },
     {
      "id": "zweiter",
      "name": "Zweiter Mann"
     }
    ],
    "bloecke": [
     "1. Schicht",
     "2. Schicht",
     "3. Schicht",
     "4. Schicht",
     "5. Schicht",
     "6. Schicht"
    ],
    "rollen": [
     {
      "id": "arbeitet",
      "kurz": "⛏ arbeitet",
      "text": "arbeitet draußen mit dem Luftapparat"
     },
     {
      "id": "bord",
      "kurz": "… an Bord",
      "text": "wartet an Bord in der schlechten Luft"
     }
    ],
    "meldungen": {
     "beide": "{b}: zwei Männer, aber nur ein Apparat",
     "keiner": "{b}: niemand arbeitet",
     "laenger": "{n} bleibt länger als eine Schicht in derselben Rolle"
    },
    "minZuege": 12,
    "zuglimitPuffer": 4,
    "abschluss": "Richtig! So gibt jeder bei der Ablösung den Ranzen weiter – Nemo als Erster.",
    "tipps": [
     "† Wer in einer Schicht arbeitet, wartet in der nächsten an Bord – und umgekehrt."
    ],
    "notiz": "Die Ablösung (Bd. 2, Kap. 16): Draußen bei der Arbeit atmet man reine Luft aus dem Apparat. Niemand bleibt länger als seine Zeit. Jeder gibt dem keuchenden Genossen, der ihn ablöst, den lebenspendenden Ranzen ab. Nemo geht mit dem Beispiel voran. † Im Spiel: zwei Männer, ein Apparat, sechs Schichten."
   }
  ],
  "aufloesung": "Am Abend bleiben nur zwei Meter. Aber die Behälter sind fast leer, der Rest muss für die Arbeiter bleiben. Arronax ist dem Ersticken nahe; einige Männer röcheln. Am sechsten Tag beschließt Nemo, dass Hacke und Schaufel zu langsam sind.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Kohlensäure",
   "text": "Alter Name für Kohlendioxid, das Gas, das wir ausatmen. Ohne frische Luft sammelt es sich im Nautilus an; der Sauerstoff hilft dann wenig."
  },
  "bildLoesung": "bilder/kap12/k12_05b_conseil-wacht.webp",
  "datei": "k12_l05.json"
 },
 {
  "id": "k12_l06",
  "kapitel": 12,
  "kapitelTitel": "Gefangen im Eis",
  "level": 6,
  "titel": "Durchbruch",
  "buch": "Bd. 2, Kap. 16 (Schluss)",
  "bild": "bilder/kap12/k12_06_durchbruch.webp",
  "szene": "Nemo bewahrt seine Kaltblütigkeit. Er denkt, er handelt. Die Männer kommen an Bord, die doppelte Pforte schließt sich. „Ein letzter Wurf im Spiel um unsere Rettung.“",
  "sternzeit": 60,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Nemos Plan: Ordne die Schritte. Eine Karte gehört nicht dazu.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Der Nautilus wird leichter gemacht und hebt sich vom Eisboden"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Man zieht ihn über die ausgehauene Grube"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Behälter füllen sich, er senkt sich in die Grube"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Alle Männer an Bord, die Pforte geschlossen"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Die Hähne weit offen: hundert Kubikmeter Wasser stürzen ein"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Das Eis kracht und zerreißt wie Papier"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Ned sprengt das Eis mit Pulver"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst leicht, dann über die Grube, hinein, Männer an Bord, dann das schwere Wasser – und das Eis bricht."
    ],
    "notiz": "Nemos Plan (Bd. 2, Kap. 16): Der Nautilus wird leichter gemacht und hebt sich vom Eisboden. Man zieht ihn über die ausgehauene Grube. Seine Behälter werden gefüllt, er senkt sich in die Grube. Die ganze Mannschaft kommt an Bord, die doppelte Pforte wird geschlossen. Die Hähne werden weit geöffnet: hundert Kubikmeter Wasser stürzen ein und machen ihn um hunderttausend Kilogramm schwerer. Das Eis kracht und zerreißt wie Papier.\n\nDann treiben die Pumpen das Wasser hinaus, die Schraube treibt nach Norden. Zwanzig Fuß unter der Oberfläche trennt nur noch ein Eisfeld sie von der Luft. Mit Wasser im Heck senkt sich das Hinterteil, der Bug zeigt nach oben. Wie ein Widder greift der Nautilus das Eis an, zieht sich zurück, stößt wieder und gelangt mit einem letzten Stoß auf das Eis hinauf."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Ein letzter Wurf im Spiel um die Rettung.",
    "frage": "Hundert Kubikmeter Wasser machen den Nautilus um 100 000 Kilogramm schwerer. Wie viele Kilogramm wiegt ein Kubikmeter Wasser?",
    "vorText": "100 000 : 100 =",
    "nachText": "Kilogramm",
    "loesung": 1000,
    "stellen": 4,
    "tipps": [
     "Streiche zwei Nullen."
    ]
   },
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Hinauf! Ordne, wie der Nautilus die letzte Eisschicht durchbricht. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Die Pumpen leeren die Behälter"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Die Schraube treibt nach Norden"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Zwanzig Fuß unter der Oberfläche: nur noch ein Eisfeld"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Wasser hinten hinein: Heck gesenkt, Bug nach oben"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Wie ein Widder gegen das Eis, zurück und wieder dagegen"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Mit einem letzten Stoß auf das Eis hinauf"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Der Nautilus wartet, bis das Eis schmilzt"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst steigen und fahren, dann schräg stellen und rammen, bis er durch ist. Warten kann niemand mehr."
    ]
   }
  ],
  "aufloesung": "Wie eine Kugel sinkt der Nautilus durch das zersprengte Eis. Die Pumpen bremsen den Fall, die Schraube treibt ihn mit höchster Geschwindigkeit nach Norden. Arronax liegt auf dem Divan der Bibliothek und hört und sieht nichts mehr. Da dringen einige Tropfen Luft in seine Lungen. Ned und Conseil haben in einem Apparat einen Rest Luft aufgespart und geben ihn ihm, statt selbst zu atmen. Er will den Apparat zurückschieben; sie halten ihm die Hände. Es ist elf Uhr, der 28. März. Mit einem letzten Stoß bricht der Nautilus durch das Eis. Die Luke springt auf, und die reine Luft strömt in alle Räume.",
  "belohnung": {
   "ep": 300,
   "perlen": 30,
   "hinweis": "† Platzhalter",
   "titel": "Durch das Eis"
  },
  "logbuch": {
   "titel": "Ned und Conseil",
   "text": "Im Eis haben die beiden Gefährten Arronax ihre letzte Luft gegeben. Arronax vergisst ihnen das nie."
  },
  "bildLoesung": "bilder/kap12/k12_06b_die-reine-luft.webp",
  "datei": "k12_l06.json"
 },
 {
  "id": "k13_l01",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 1,
  "titel": "Luft!",
  "buch": "Bd. 2, Kap. 17 (Anfang)",
  "bild": "bilder/kap13/k13_01_luft.webp",
  "szene": "Wie Arronax auf die Plattform kam, weiß er nicht; vielleicht hat Ned ihn hinaufgetragen. Er atmet, die drei trinken die Seeluft in vollen Zügen. „Jetzt braucht mein Herr nicht mehr mit Angst zu atmen“, sagt Conseil, „es ist genug da für jedermann!“ Arronax dankt den beiden. „Es war nur ein Rechenexempel“, wehrt Ned ab. „Ihr Dasein ist mehr wert als das unsrige.“ – „Nein, Ned. Über einen edlen und guten Menschen geht nichts, und das seid ihr!“",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Wohin fährt der Nautilus? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "nord",
      "name": "Nach Norden",
      "symbol": "⬆",
      "richtung": "links"
     },
     {
      "id": "unklar",
      "name": "Unklar",
      "symbol": "?",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Sie fahren der Sonne zu, und hier steht die Sonne im Norden",
      "fach": "nord"
     },
     {
      "text": "Der Polarkreis liegt bald hinter ihnen",
      "fach": "nord"
     },
     {
      "text": "Am 31. März sind sie der Spitze Amerikas gegenüber",
      "fach": "nord"
     },
     {
      "text": "Der Lieutenant trägt die Lage ein: durch den Atlantik nach Norden",
      "fach": "nord"
     },
     {
      "text": "Ob es in den Stillen oder den Atlantischen Ozean geht (am ersten Tag)",
      "fach": "unklar"
     },
     {
      "text": "Wohin der Nautilus am Ende fährt",
      "fach": "unklar"
     }
    ],
    "tipps": [
     "† Was Arronax beobachtet, zeigt nach Norden. Was er nicht beantworten kann, bleibt unklar."
    ],
    "notiz": "Die Richtung (Bd. 2, Kap. 17): „Fahren wir in guter Richtung?“, fragt Conseil. „Ja, weil wir der Sonne zufahren, und hier ist die Sonne im Norden.“ Ob es in den Stillen oder den Atlantischen Ozean geht, weiß Arronax zuerst nicht. Bald ist der Polarkreis überschritten. Am 31. März um sieben Uhr abends sind sie der Spitze Amerikas gegenüber. Weil der Lieutenant täglich die Lage auf die Karte einträgt, sieht Arronax: Es geht durch den Atlantik nach Norden. Wohin der Nautilus fährt, kann er nicht sagen."
   }
  ],
  "aufloesung": "„Wir sind auf ewig miteinander verbunden“, sagt Arronax gerührt. „Ich werde das missbrauchen“, sagt Ned: „Das Recht, Sie mitzunehmen, wenn ich diesen höllischen Nautilus verlasse.“ Nemo zeigt sich nicht mehr. „Dieser Kapitän ist ein ganzer Mann“, meint Conseil, „wir werden nicht bedauern, ihn gekannt zu haben.“ – „Besonders, wenn wir von ihm fort sind!“",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Kap Horn",
   "text": "Die Südspitze Amerikas. Der Nautilus passiert sie am 31. März um sieben Uhr abends."
  },
  "bildLoesung": "bilder/kap13/k13_01b_der-sarmiento.webp",
  "datei": "k13_l01.json"
 },
 {
  "id": "k13_l02",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 2,
  "titel": "An Südamerika entlang",
  "buch": "Bd. 2, Kap. 17 (erster Teil)",
  "bild": "bilder/kap13/k13_02_an-suedamerika-entlang.webp",
  "szene": "Am 1. April zeigt sich im Westen Feuerland. Ned glaubt den Berg Sarmiento zu sehen: „Ist sein Gipfel von Dünsten frei, gibt es gutes Wetter. Ein natürliches Barometer, das mich nie getäuscht hat.“ Der Gipfel ist klar. Durch die Fenster sieht Arronax Riesentang, bis dreihundert Meter lang, zäh wie Taue. Dann geht es mit äußerster Schnelligkeit nach Norden, an Patagonien vorbei. Nemo meidet die bewohnten Küsten Brasiliens.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "kurs",
    "aufgabe": "An Südamerika entlang: Ziehe den Weg des Nautilus vom Kap Horn durch alle Wegpunkte bis zum Amazonas. Land und Inseln versperren den Weg.",
    "breite": 6,
    "hoehe": 11,
    "wegpunkte": [
     {
      "x": 1,
      "y": 10,
      "name": "Kap Horn (31. März)"
     },
     {
      "x": 2,
      "y": 9,
      "name": "Feuerland in Sicht (1. April)"
     },
     {
      "x": 3,
      "y": 8,
      "name": "Bei den Falkland-Inseln"
     },
     {
      "x": 2,
      "y": 6,
      "name": "Vor dem La Plata, Uruguay gegenüber"
     },
     {
      "x": 4,
      "y": 5,
      "name": "Wendekreis des Steinbocks bei Kap Frio"
     },
     {
      "x": 5,
      "y": 3,
      "name": "Kap San Roque in Sicht"
     },
     {
      "x": 2,
      "y": 0,
      "name": "Mündung des Amazonas (11. April)"
     }
    ],
    "sperren": [
     {
      "x": 0,
      "y": 0,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 1,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 2,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 3,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 4,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 5,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 6,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 7,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 8,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 0,
      "y": 9,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 0,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 1,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 2,
      "y": 1,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 2,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 2,
      "y": 2,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 3,
      "y": 2,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 3,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 2,
      "y": 3,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 3,
      "y": 3,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 4,
      "y": 3,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 4,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 2,
      "y": 4,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 3,
      "y": 4,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 5,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 2,
      "y": 5,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 6,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 7,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 1,
      "y": 8,
      "kurz": "▒",
      "name": "Südamerika"
     },
     {
      "x": 4,
      "y": 8,
      "kurz": "✳",
      "name": "Falkland-Inseln"
     },
     {
      "x": 4,
      "y": 9,
      "kurz": "✳",
      "name": "Falkland-Inseln"
     }
    ],
    "zuglimitPuffer": 4,
    "rasterHinweis": "Links Südamerika. Kap San Roque ist die östlichste Spitze.",
    "tipps": [
     "† Um die Falklands außen herum, dann nah an der Küste nach Norden und um Kap San Roque herum."
    ],
    "minZuege": 19,
    "notiz": "Die Route (Bd. 2, Kap. 17): 31. März Kap Horn. 1. April Feuerland im Westen in Sicht. Gegen Abend die Falkland-Inseln. Bis 3. April an Patagonien entlang, über die Untiefe des La Plata; am 4. April Uruguay gegenüber. Dann der Wendekreis des Steinbocks bei Kap Frio. Am Abend Kap San Roque, die östlichste Spitze Südamerikas, in Sicht. Am 11. April die Mündung des Amazonas."
   }
  ],
  "aufloesung": "Am 11. April taucht der Nautilus vor der Mündung des Amazonas auf; das Meer verliert hier auf Meilen seinen Salzgehalt. Zwanzig Meilen westlich liegt das französische Cayenne, eine leichte Zuflucht. Aber Wind und Wellen sind zu stark für ein Boot. Ned sieht es selbst ein und sagt kein Wort.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Falkland-Inseln",
   "text": "Inselgruppe vor Südamerika; sie gehört den Engländern und hieß früher, als sie französisch war, Malouinen."
  },
  "bildLoesung": "bilder/kap13/k13_02b_der-amazonas.webp",
  "datei": "k13_l02.json"
 },
 {
  "id": "k13_l03",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 3,
  "titel": "Der Zitterrochen",
  "buch": "Bd. 2, Kap. 17 (zweiter Teil)",
  "bild": "bilder/kap13/k13_03_der-zitterrochen.webp",
  "szene": "Am 11. und 12. April bleibt der Nautilus an der Oberfläche, und das Netz bringt einen reichen Fang. Darunter ein ganz flacher, kreisrunder Rochen von zwanzig Kilogramm, oben weiß, unten rötlich mit blauen Flecken. Er zappelt und will mit einem Satz zurück ins Meer. Da stürzt sich Conseil auf ihn und packt ihn mit beiden Händen. Im nächsten Augenblick liegt er am Boden, halb gelähmt: „Zu Hilfe, mein Herr!“ Arronax und Ned reiben ihn kräftig. Als er wieder zu sich kommt, murmelt er seine Einordnung.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Conseils Einordnung: Lege jede Stufe auf ihren Platz. Eine Karte gehört nicht dazu.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Klasse"
     },
     {
      "id": "g2",
      "label": "Ordnung"
     },
     {
      "id": "g3",
      "label": "Unterordnung"
     },
     {
      "id": "g4",
      "label": "Familie"
     },
     {
      "id": "g5",
      "label": "Gattung"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Knorpelfische"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Knorpelflosser mit festen Kiemen"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Phosphoreszierenden"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Rochen"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Zitterfische"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Säugetiere"
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Von groß nach klein: Klasse, Ordnung, Unterordnung, Familie, Gattung. Ein Rochen ist kein Säugetier."
    ],
    "notiz": "Conseils Einordnung (Bd. 2, Kap. 17): „Klasse der Knorpelfische, Ordnung der Knorpelflosser mit festen Kiemen, Unterordnung der Phosphoreszierenden, Familie der Rochen, Gattung der Zitterfische!“ In der Naturkunde geht die Einteilung von groß nach klein: Klasse, Ordnung, Unterordnung, Familie, Gattung."
   }
  ],
  "aufloesung": "„Ein Zitterfisch hat dich in diesen jämmerlichen Zustand versetzt.“ – „Ich werde mich an diesem Tier rächen“, sagt Conseil. „Und wie?“ – „Ich werde es aufessen.“ Das tut er noch am selben Abend, nur aus Rache; das Tier ist zäh wie Leder. Es war ein Zitterrochen der schlimmsten Art: Sein elektrisches Organ trifft Fische im Wasser auf mehrere Meter.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Zitterrochen",
   "text": "Rochen mit einem elektrischen Organ, das Schläge austeilt. Conseil hat es am eigenen Leib erfahren."
  },
  "bildLoesung": "bilder/kap13/k13_03b_conseils-rache.webp",
  "datei": "k13_l03.json"
 },
 {
  "id": "k13_l04",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 4,
  "titel": "Die Seekühe",
  "buch": "Bd. 2, Kap. 17 (Schluss)",
  "bild": "bilder/kap13/k13_04_die-seekuehe.webp",
  "szene": "Am 12. April kommt der Nautilus an der Mündung des Maroni vorbei. Dort leben Trupps von Seekühen, Manati, sechs bis sieben Meter groß und an die viertausend Kilogramm schwer: schöne, friedliche, harmlose Tiere, wie der Dugong aus der Ordnung der Sirenen. Arronax erklärt den Freunden, welche wichtige Rolle die Natur ihnen gegeben hat.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Was die Seekühe leisten: Lege Arronax’ Kette in die richtige Reihenfolge. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Die Manati weiden die Wiesen unter dem Meer ab"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Die Menschen vernichten diese nützlichen Tiere fast ganz"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Gewächse werden nicht mehr abgeweidet und verfaulen"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Die verfaulten Gewächse verpesten die Luft"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Das gelbe Fieber verödet die herrlichen Küsten"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Die Manati fressen die Fische weg"
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst ihre Aufgabe, dann ihr Verschwinden und was daraus folgt. Manati fressen Pflanzen."
    ],
    "notiz": "Arronax über die Manati (Bd. 2, Kap. 17): Die Natur hat ihnen die Aufgabe gegeben, wie die Robben die Wiesen unter dem Meer abzuweiden. Seit die Menschen diese nützlichen Tiere fast ganz vernichtet haben, verfaulen die Gewächse, verpesten die Luft und erzeugen das gelbe Fieber, das die herrlichen Gegenden verödet. Manati sind Pflanzenfresser."
   }
  ],
  "aufloesung": "„Und nach Toussenel wird es noch schlimmer, wenn erst die Wale und Robben vertilgt sind“, sagt Arronax. „Dann füllen sich die Meere mit Polypen, Quallen und Kalmaren, weil es die großen Mägen nicht mehr gibt, die das Meer abschäumen.“ Die Mannschaft füllt trotzdem ihre Vorratskammer mit Fleisch und fängt Schildkröten mit Schiffshaltern an der Leine. Dann verlässt der Nautilus den Amazonas.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Manati",
   "text": "Seekuh der warmen amerikanischen Küsten, wie der Dugong ein Pflanzenfresser aus der Ordnung der Sirenen."
  },
  "bildLoesung": "bilder/kap13/k13_04b_der-schiffshalter.webp",
  "datei": "k13_l04.json"
 },
 {
  "id": "k13_l05",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 5,
  "titel": "Kraken",
  "buch": "Bd. 2, Kap. 18 (erster Teil)",
  "bild": "bilder/kap13/k13_05_kraken.webp",
  "szene": "Nemo meidet den Golf von Mexiko und die Antillen. Ned hatte dort auf eine Flucht gehofft; seit sechs Monaten sind sie gefangen. Am 20. April, bei den Lucayischen Inseln, ragen steile Felswände mit schwarzen Löchern und Riesentang auf. Ned bemerkt ein Wimmeln im Tang. „Polypenhöhlen“, sagt Arronax. „Kraken!“, ruft Conseil. „Niemand überzeugt mich, dass es solche Tiere gibt“, sagt Ned. Conseil: „Ich habe mit eigenen Augen gesehen, wie ein Polyp ein Schiff hinabzog.“ – „Wo denn?“ – „In St. Malo.“ – „Im Hafen?“ – „Nein, in einer Kirche. Auf einem Gemälde.“",
  "sternzeit": 40,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Legende oder Tatsache? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "legende",
      "name": "Legende",
      "symbol": "📜",
      "richtung": "links"
     },
     {
      "id": "tatsache",
      "name": "Tatsache",
      "symbol": "✔",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Ein Polyp zieht ein großes Schiff in die Tiefe",
      "fach": "legende"
     },
     {
      "text": "Kraken so groß wie Wale",
      "fach": "legende"
     },
     {
      "text": "Fischer sehen oft fast zwei Meter lange Polypen",
      "fach": "tatsache"
     },
     {
      "text": "Die Museen in Triest und Montpellier haben zwei Meter große Polypen",
      "fach": "tatsache"
     },
     {
      "text": "1861 sieht die Mannschaft der „Alecton“ einen riesigen Kalmar",
      "fach": "tatsache"
     }
    ],
    "tipps": [
     "† Das Kirchenbild und Wal-große Kraken sind Legende. Was Fischer, Museen und die Alecton gesehen haben, ist Tatsache."
    ],
    "notiz": "Polypen (Bd. 2, Kap. 18): Arronax: Das Gemälde in St. Malo, auf dem ein Polyp ein Schiff hinabzieht, stammt aus einer Legende. Riesige Polypen und Kalmare gibt es, doch sind sie nicht so groß wie Wale. Fischer sehen oft welche von fast zwei Metern; die Museen in Triest und Montpellier haben zwei Meter große. 1861 sah die Mannschaft der „Alecton“ bei Teneriffa einen riesigen Kalmar. Seither, sagt Arronax später, sind sieben Jahre vergangen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Ist der Kalmar vor dem Fenster der von der Alecton?",
    "frage": "Die Alecton begegnete ihm 1861; seitdem sind sieben Jahre vergangen. Welches Jahr ist jetzt?",
    "vorText": "1861 + 7 =",
    "nachText": "",
    "loesung": 1868,
    "stellen": 4,
    "tipps": [
     "Zähle sieben Jahre weiter."
    ]
   }
  ],
  "aufloesung": "„War er nicht etwa sechs Meter lang?“, fragt Conseil, der am Fenster steht. „Hatte er nicht acht Arme, die sich wie Schlangen bewegten? Große, vorstehende Augen? Ein Maul wie ein Papageienschnabel?“ – „Gerade so.“ – „Nun, wenn es meinem Herrn beliebt: Ist das da nicht der Kalmar Bouguer, so ist es doch sein Bruder.“ Ned stürzt ans Fenster.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Kalmar Bouguer",
   "text": "So wollte man den Riesenkalmar nennen, den Kommandant Bouguer von der „Alecton“ 1861 bei Teneriffa sah. Ein Teil seines Schwanzes blieb in der Schlinge der Mannschaft zurück."
  },
  "bildLoesung": "bilder/kap13/k13_05b_das-bild-in-st-malo.webp",
  "datei": "k13_l05.json"
 },
 {
  "id": "k13_l06",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 6,
  "titel": "Der Kalmar",
  "buch": "Bd. 2, Kap. 18 (Schluss)",
  "bild": "bilder/kap13/k13_06_der-kalmar.webp",
  "szene": "Vor dem Fenster bewegt sich ein Kalmar von kolossaler Größe, acht Meter lang. Er schwimmt rückwärts auf den Nautilus zu, mit starrem Blick aus riesigen graugrünen Augen. Seine Arme sitzen am Kopf, daher der Name Kopffüßler. Arronax überwindet seinen Widerwillen, nimmt einen Bleistift und zeichnet ihn ab. Bald zählt er sieben solcher Tiere; sie geleiten den Nautilus und kratzen mit den Schnäbeln am Rumpf.",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Stimmt Arronax’ Zeichnung? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "ja",
      "name": "Stimmt",
      "symbol": "✔",
      "richtung": "links"
     },
     {
      "id": "nein",
      "name": "Stimmt nicht",
      "symbol": "✘",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Acht Arme am Kopf",
      "fach": "ja"
     },
     {
      "text": "Graugrüne, sehr große Augen",
      "fach": "ja"
     },
     {
      "text": "Saugnäpfe an der Innenseite der Arme",
      "fach": "ja"
     },
     {
      "text": "Ein Schnabel wie ein Papageienschnabel",
      "fach": "ja"
     },
     {
      "text": "Drei Herzen",
      "fach": "ja"
     },
     {
      "text": "Die Arme sind kürzer als der Leib",
      "fach": "nein"
     },
     {
      "text": "Zehn Meter lang",
      "fach": "nein"
     }
    ],
    "tipps": [
     "† Die Arme sind doppelt so lang wie der Leib, und der Kalmar misst acht Meter."
    ],
    "notiz": "Der Kalmar (Bd. 2, Kap. 18): acht Meter lang, mit riesigen graugrünen Augen. Seine acht Arme sitzen am Kopf und sind doppelt so lang wie der Leib. An ihrer Innenseite sitzen zweihundert Saugnäpfe. Sein Maul ist ein horniger Schnabel wie bei einem Papagei. Er hat drei Herzen."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Arronax zählt die Saugnäpfe.",
    "frage": "Zweihundert Saugnäpfe an acht Armen. Wie viele an jedem Arm, wenn alle gleich viele haben?",
    "vorText": "200 : 8 =",
    "nachText": "Saugnäpfe",
    "loesung": 25,
    "stellen": 2,
    "tipps": [
     "8 × 25 = 200."
    ]
   }
  ],
  "aufloesung": "Plötzlich steht der Nautilus still: Ein Kalmarschnabel hat sich in der Schraube verklemmt. Nemo kommt mit dem Lieutenant, finster. Die elektrischen Kugeln sind gegen das weiche Fleisch unwirksam; die Mannschaft steigt mit Beilen hinauf, Ned mit seiner Harpune. Der Kampf auf der Plattform dauert eine Viertelstunde. Ein Arm reißt einen Matrosen fort; er ruft auf Französisch um Hilfe, und Arronax erkennt einen Landsmann. Er ist nicht zu retten. Als Ned zu Boden geworfen wird, rettet ihn Nemo. „Diese Revanche war ich mir schuldig.“ Ned verbeugt sich ohne Antwort. Dann steht Nemo allein an der Leuchte und blickt aufs Meer, und Tränen laufen ihm über das Gesicht.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Kopffüßler",
   "text": "Weichtiere wie Kalmar, Krake und Sepia: Ihre Arme sitzen am Kopf. Der Kalmar hat einen hornigen Schnabel und drei Herzen."
  },
  "bildLoesung": "bilder/kap13/k13_06b_nemos-traenen.webp",
  "datei": "k13_l06.json"
 },
 {
  "id": "k13_l07",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 7,
  "titel": "Der Golfstrom",
  "buch": "Bd. 2, Kap. 19 (erster Teil)",
  "bild": "bilder/kap13/k13_07_der-golfstrom.webp",
  "szene": "Nemos Schmerz ist unermesslich; er hat den zweiten Gefährten verloren. Zehn Tage treibt der Nautilus ziellos. Erst am 1. Mai fährt er entschlossen nach Norden, in den Golfstrom, den größten Fluss im Meer: mit eigenen Ufern, eigener Wärme, eigenen Fischen. Zu Mittag lädt Arronax Conseil ein, die Hände ins Wasser zu tauchen. Conseil spürt weder Wärme noch Kälte: Das Wasser ist beinahe blutwarm.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Weg des Golfstroms nach Maury: Ordne die Stationen. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "6."
     },
     {
      "id": "g7",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Golf von Gascogne, die Quelle"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Südwärts an der afrikanischen Küste"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "In der heißen Zone erwärmt"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Quer durch den Atlantik zum Kap San Roque"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Teilung: ein Arm ins Antillenmeer"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Aus dem Golf von Mexiko nordwärts bis Neufundland"
     },
     {
      "id": "k7",
      "platz": "g7",
      "text": "Teilung unter dem 43. Grad: zu den Azoren und nach Spitzbergen"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Er versiegt im Pazifik"
     }
    ],
    "minZuege": 7,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Ein großer Kreis: von Europa nach Süden, quer hinüber nach Amerika, hinauf nach Norden und zurück."
    ],
    "notiz": "Der Golfstrom (Bd. 2, Kap. 19): Nach Maury liegt seine Quelle im Golf von Gascogne. Er fließt südwärts an der afrikanischen Küste, erwärmt sich in der heißen Zone, quert den Atlantik bis Kap San Roque und teilt sich; ein Arm geht ins Antillenmeer. Aus dem Golf von Mexiko zieht er nordwärts bis Neufundland, teilt sich unter dem 43. Grad: Ein Arm kehrt zum Golf von Gascogne und den Azoren zurück, der andere zieht an Island und Norwegen vorbei bis über Spitzbergen.\n\nSein Wasser ist salziger als das Meer ringsum, rein indigoblau statt grün, nachts stark leuchtend, und ragt über das kalte Wasser hinaus. Es ist fast blutwarm."
   },
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Golfstrom oder umgebendes Meer? Wische jede Eigenschaft – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "golf",
      "name": "Golfstrom",
      "symbol": "🌊",
      "richtung": "links"
     },
     {
      "id": "meer",
      "name": "Umgebendes Meer",
      "symbol": "〰",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Rein indigoblau",
      "fach": "golf"
     },
     {
      "text": "Salziger",
      "fach": "golf"
     },
     {
      "text": "Nachts stark leuchtend",
      "fach": "golf"
     },
     {
      "text": "Ragt über das kalte Wasser hinaus",
      "fach": "golf"
     },
     {
      "text": "Grün",
      "fach": "meer"
     },
     {
      "text": "Kälter",
      "fach": "meer"
     }
    ],
    "tipps": [
     "† Der Golfstrom ist blau, salzig, warm und leuchtet; das Meer ringsum ist grün und kälter."
    ]
   }
  ],
  "aufloesung": "„Der Golfstrom ist ein großer Wärmeleiter“, sagt Arronax. „Er schmückt die Küsten Europas mit ewigem Grün.“ Am 8. Mai sind sie vor Kap Hatteras. Der Nautilus fährt unstet, die Küste ist voller Dampfer. Doch Gewitter und Wasserhosen machen jede Flucht im Boot unmöglich. Ned hält es kaum noch aus: „Bald sind wir vor Neuschottland, wo der St. Lorenz mündet, mein heimatlicher Fluss. Ich stürze mich lieber ins Meer! Fragen Sie den Kapitän. Heute noch.“",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Golfstrom",
   "text": "Warme Meeresströmung im Atlantik: im Mittel dreitausend Fuß tief und sechzig Meilen breit. Sie bringt Wärme bis an die Küsten Europas."
  },
  "bildLoesung": "bilder/kap13/k13_07b_die-zwei-wasser.webp",
  "datei": "k13_l07.json"
 },
 {
  "id": "k13_l08",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 8,
  "titel": "Die Frage",
  "buch": "Bd. 2, Kap. 19 (zweiter Teil)",
  "bild": "bilder/kap13/k13_08_die-frage.webp",
  "szene": "Arronax hört Nemo in seinem Zimmer auf und ab gehen. Er klopft, keine Antwort; er klopft noch einmal und tritt ein. Nemo sitzt über seinem Arbeitstisch und fährt auf.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "ueberzeugen",
    "aufgabe": "Stelle Nemo die Frage, so wie Arronax es tut. Antwortkarte antippen oder nach oben wischen.",
    "gegenueber": "Kapitän Nemo",
    "anzeige": "Arronax’ Entschlossenheit†",
    "stufen": [
     "zögernd†",
     "entschlossen†",
     "standhaft†"
    ],
    "festeHaltung": "Kapitän Nemo: unerbittlich",
    "reaktion": "Nemo runzelt die Stirn.†",
    "runden": [
     {
      "einwand": "Sie hier! Was wollen Sie von mir? Gönnen Sie mir doch die Freiheit, allein zu sein, die ich Ihnen lasse.",
      "karten": [
       {
        "text": "Ich habe mit Ihnen etwas zu reden, was sich nicht aufschieben lässt.",
        "richtig": true
       },
       {
        "text": "† Verzeihung, ich komme ein andermal wieder."
       },
       {
        "text": "† Ich wollte nur ein Buch aus der Bibliothek holen."
       }
      ]
     },
     {
      "einwand": "Hier ein Manuskript mit meinen Studien über das Meer. In einem unversenkbaren Gerät soll es ins Meer geworfen werden, von dem, der uns alle überlebt.",
      "karten": [
       {
        "text": "Das Mittel scheint mir naiv. Wer weiß, in welche Hände es gerät? Wir sind bereit, es aufzubewahren, wenn Sie uns die Freiheit geben.",
        "richtig": true
       },
       {
        "text": "† Ein vortrefflicher Gedanke, Kapitän. So soll es sein."
       },
       {
        "text": "† Werfen Sie es lieber heute noch ins Meer."
       }
      ]
     },
     {
      "einwand": "Ich antworte Ihnen heute wie vor sieben Monaten: Wer in den Nautilus hineinkommt, darf ihn nicht wieder verlassen.",
      "karten": [
       {
        "text": "Überall bleibt dem Sklaven das Recht, sich seine Freiheit wieder zu verschaffen.",
        "richtig": true
       },
       {
        "text": "† Dann füge ich mich und schweige für immer."
       },
       {
        "text": "† Dann zwingen wir Sie mit Gewalt."
       }
      ]
     },
     {
      "einwand": "Wer versagt Ihnen dieses Recht? Habe ich je daran gedacht, Sie durch einen Eid zu binden?",
      "karten": [
       {
        "text": "Wir fühlen uns hier fremd in allem, was Sie betrifft. Das macht unsere Lage unerträglich, selbst für mich, geschweige für Ned Land.",
        "richtig": true
       },
       {
        "text": "† Dann versprechen Sie uns, uns in Neuschottland abzusetzen."
       },
       {
        "text": "† Ned Land wird Ihnen verzeihen, wenn Sie ihn gehen lassen."
       }
      ],
      "antwort": "Lassen Sie dieses erste Wort, das Sie darüber sagten, auch das letzte sein."
     }
    ],
    "tipps": [
     "† Arronax bleibt höflich, aber fest: Er will reden, bietet an, das Manuskript zu bewahren, beruft sich auf das Recht auf Freiheit und sagt, wie fremd sie sich fühlen."
    ],
    "notiz": "Das Gespräch (Bd. 2, Kap. 19): Nemo: „Gönnen Sie mir die Freiheit, allein zu sein.“ Arronax: „Ich habe mit Ihnen etwas zu reden, was sich nicht aufschieben lässt.“ Nemo zeigt sein Manuskript, das in einem unversenkbaren Gerät ins Meer soll. Arronax nennt das Mittel naiv und bietet an, es aufzubewahren, wenn Nemo ihnen die Freiheit gibt. Nemo: „Wer in den Nautilus hineinkommt, darf ihn nicht wieder verlassen.“ Arronax: „Überall bleibt dem Sklaven das Recht, sich seine Freiheit wieder zu verschaffen.“ Nemo: „Habe ich Sie je durch einen Eid gebunden?“ Arronax: „Wir fühlen uns hier fremd in allem, was Sie betrifft; das macht unsere Lage unerträglich, selbst für mich, geschweige für Ned Land.“"
   }
  ],
  "aufloesung": "„Ned Land mag denken, planen, versuchen, was er will“, sagt Nemo. „Ich habe ihn nicht aufgesucht. Sie, Herr Arronax, können alles begreifen, selbst das Schweigen. Lassen Sie dieses erste Wort darüber auch das letzte sein.“ Von nun an ist die Lage gespannt. „Wir wissen jetzt, dass wir von diesem Mann nichts zu erwarten haben“, sagt Ned. „Bei Long Island fliehen wir, trotz allem Unwetter.“",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Nemos Manuskript",
   "text": "Nemos Studien über das Meer in mehreren Sprachen, mit seiner Lebensgeschichte. Wer an Bord alle überlebt, soll es in einem unversenkbaren Gerät dem Meer übergeben."
  },
  "bildLoesung": "bilder/kap13/k13_08b_das-manuskript.webp",
  "datei": "k13_l08.json"
 },
 {
  "id": "k13_l09",
  "kapitel": 13,
  "kapitelTitel": "Riesenpolypen und Golfstrom",
  "level": 9,
  "titel": "Der Orkan",
  "buch": "Bd. 2, Kap. 19 (Schluss)",
  "bild": "bilder/kap13/k13_09_der-orkan.webp",
  "szene": "Der Himmel wird milchig weiß, Wolken türmen sich, das Barometer fällt. Am 18. Mai, vor Long Island, wenige Meilen vor New York, bricht das Gewitter los. Statt in die Tiefe zu tauchen, bleibt Nemo an der Oberfläche. Er bindet sich auf der Plattform fest; Arronax tut es ihm nach, um den Sturm zu bewundern und den Mann, der ihm trotzt.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Orkan am 18. Mai: Lege jedes Ereignis auf seine Zeit.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Anfangs"
     },
     {
      "id": "g2",
      "label": "3 Uhr"
     },
     {
      "id": "g3",
      "label": "5 Uhr"
     },
     {
      "id": "g4",
      "label": "Nacht"
     },
     {
      "id": "g5",
      "label": "10 Uhr"
     },
     {
      "id": "g6",
      "label": "Mitternacht"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Wind aus Südwest, 15 Meter in der Sekunde"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "25 Meter in der Sekunde: Sturm"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Regen wie ein Bergstrom, der Orkan bricht los"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Das Barometer fällt auf 710 Millimeter, ein Dampfer kämpft am Horizont"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Der Himmel in Feuer, Blitze, Funken am Sporn"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Der Nautilus taucht, in fünfzig Meter Tiefe ist Ruhe"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Der Wind wird stärker, dann Regen, die Nacht mit dem Dampfer, um zehn die Blitze, um Mitternacht das Tauchen."
    ],
    "notiz": "Der Orkan (Bd. 2, Kap. 19): Der Wind aus Südwest weht anfangs fünfzehn Meter in der Sekunde und steigt gegen drei Uhr auf fünfundzwanzig: Sturm. Gegen fünf Uhr fällt Regen wie ein Bergstrom, der Orkan bricht los mit fünfundvierzig Meter in der Sekunde. Mit der Nacht sinkt das Barometer auf 710 Millimeter, am Horizont kämpft ein großer Dampfer. Um zehn Uhr steht der Himmel in Feuer, Funken sprühen vom Sporn. Gegen Mitternacht taucht der Nautilus; erst in fünfzig Meter Tiefe ist Ruhe."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Orkan bricht los.",
    "frage": "Er weht 45 Meter in der Sekunde. Wie viele Meter in einer Minute?",
    "vorText": "45 × 60 =",
    "nachText": "Meter",
    "loesung": 2700,
    "stellen": 4,
    "tipps": [
     "Eine Minute hat sechzig Sekunden: 45 × 6, dann eine Null."
    ]
   }
  ],
  "aufloesung": "Die Wogen sind bis fünfzehn Meter hoch. Der Nautilus liegt bald auf der Seite, bäumt sich bald wie ein Mast. Nemo scheint die Seele des Sturms einzuatmen; fast scheint es, als suche er einen Tod, der seiner würdig wäre. Erschöpft rutscht Arronax zur Luke und steigt hinab. Gegen Mitternacht taucht der Nautilus. In fünfzehn Meter Tiefe ist das Wasser noch aufgewühlt, erst in fünfzig Meter Tiefe herrscht Ruhe. Wer hätte gedacht, dass oben ein Orkan tobt?",
  "belohnung": {
   "ep": 220,
   "perlen": 22,
   "hinweis": "† Platzhalter",
   "titel": "Sturmfest"
  },
  "logbuch": {
   "titel": "König der Stürme",
   "text": "So nennt Arronax den Golfstrom: Die verschiedenen Temperaturen der Luft über ihm erzeugen gewaltige Wirbelstürme."
  },
  "bildLoesung": "bilder/kap13/k13_09b_die-stille-tiefe.webp",
  "datei": "k13_l09.json"
 },
 {
  "id": "k14_l01",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 1,
  "titel": "Über den Atlantik",
  "buch": "Bd. 2, Kap. 20 (erster Teil)",
  "bild": "bilder/kap14/k14_01_ueber-den-atlantik.webp",
  "szene": "Der Sturm hat den Nautilus nach Osten geworfen; jede Hoffnung auf New York oder den St. Lorenz ist dahin. Ned zieht sich zurück wie Nemo. Durch Nebel fährt der Nautilus über einen Meeresgrund voller Wracks. Auf der Neufundlandbank wimmelt es von Kabeljau. „Ich dachte, sie wären platt wie Seezungen“, sagt Conseil. „Platt sind sie beim Krämer“, sagt Arronax, „im Wasser sind sie rund. Weißt du, wie viele Eier man in einem einzigen Weibchen gezählt hat?“ – „Fünfhunderttausend.“ – „Elf Millionen.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Über den Atlantik: Lege jedes Ereignis auf seinen Tag.",
    "plaetze": [
     {
      "id": "g1",
      "label": "15. Mai"
     },
     {
      "id": "g2",
      "label": "17. Mai"
     },
     {
      "id": "g3",
      "label": "28. Mai"
     },
     {
      "id": "g4",
      "label": "30. Mai"
     },
     {
      "id": "g5",
      "label": "31. Mai"
     },
     {
      "id": "g6",
      "label": "1. Juni"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Am Südende der Neufundlandbank"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Das Kabel liegt in 2800 Meter Tiefe"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Nur noch 150 Kilometer vor Irland"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Land’s End und die Scilly-Inseln"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Den ganzen Tag Kreise, als suche er einen Ort"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Nemo misst die Sonnenhöhe: „Hier!“"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst die Bank vor Neufundland, dann das Kabel, dann Irland und England, zuletzt die Kreise und Nemos Messung."
    ],
    "notiz": "Über den Atlantik (Bd. 2, Kap. 20): Am 15. Mai ist der Nautilus am Südende der Neufundlandbank. Am 17. Mai sieht Arronax in 2800 Meter Tiefe das Kabel über den Atlantik. Am 28. Mai ist der Nautilus nur noch 150 Kilometer von Irland entfernt; am 30. Mai fährt er an Land’s End und den Scilly-Inseln vorbei. Den ganzen 31. Mai beschreibt er Kreise, als suche er einen Ort. Am 1. Juni misst Nemo die Sonnenhöhe und sagt: „Hier!“\n\nKabeljau: Conseil rät, ein Weibchen trage fünfhunderttausend Eier. Arronax: „Elf Millionen.“"
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Kabeljau-Eier",
    "frage": "Conseil rät 500 000 Eier in einem Weibchen; gezählt hat man 11 000 000. Wievielmal so viele sind es?",
    "vorText": "11 000 000 : 500 000 =",
    "nachText": "mal",
    "loesung": 22,
    "stellen": 2,
    "tipps": [
     "Streiche bei beiden Zahlen fünf Nullen: 110 : 5."
    ]
   }
  ],
  "aufloesung": "„Wenn alle diese Eier ausschlüpften“, meint Conseil, „wären vier Kabeljauweibchen genug, um England, Amerika und Norwegen zu versorgen.“ Bei Irland erwartet Arronax, dass der Nautilus in den Kanal einfährt, nach Frankreich. Doch er fährt nach Süden und beschreibt Kreise. Nemo ist düsterer als je. Am 1. Juni steht acht Meilen östlich ein großes Dampfschiff ohne Flagge. Nemo misst mit dem Sextanten und sagt nur ein Wort: „Hier!“",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Neufundlandbank",
   "text": "Flache Stelle im Atlantik vor Neufundland, angeschwemmt von Golfstrom und kalter Gegenströmung. Lieblingsort des Kabeljaus."
  },
  "bildLoesung": "bilder/kap14/k14_01b_hier.webp",
  "datei": "k14_l01.json"
 },
 {
  "id": "k14_l02",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 2,
  "titel": "Das Kabel",
  "buch": "Bd. 2, Kap. 20 (zweiter Teil)",
  "bild": "bilder/kap14/k14_02_das-kabel.webp",
  "szene": "Am 17. Mai liegt auf dem Grund, in 2800 Meter Tiefe, eine lange Schlange. Conseil hält sie für eine Riesenschlange. Es ist das Kabel über den Atlantik, mit Muschelresten und einer steinigen Schicht bedeckt, die es schützt. Arronax erzählt seine Geschichte.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Die Geschichte des Kabels: Lege jedes Ereignis auf sein Datum. Eine Karte stimmt nicht.",
    "plaetze": [
     {
      "id": "g1",
      "label": "1857/58"
     },
     {
      "id": "g2",
      "label": "1863"
     },
     {
      "id": "g3",
      "label": "13. Juli 1866"
     },
     {
      "id": "g4",
      "label": "23. Juli 1866"
     },
     {
      "id": "g5",
      "label": "27. Juli 1866"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Das erste Kabel: nach etwa vierhundert Telegrammen verstummt es"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Ein neues Kabel auf der Great Eastern reißt 638 Meilen vor Irland"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Die Great Eastern sticht mit einem verbesserten Kabel erneut in See"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Von Irland kommt die Nachricht vom Waffenstillstand von Sadowa"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "In Heart’s Content: die erste Depesche Amerikas an Europa"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Das Kabel wird aus Seetang geflochten"
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst das verstummte Kabel, dann das gerissene, dann die neue Fahrt der Great Eastern und ihre Ankunft. Das Kabel ist mit Guttapercha umhüllt."
    ],
    "notiz": "Das Kabel (Bd. 2, Kap. 20): Das erste Kabel, 1857 und 1858 gelegt, verstummte nach etwa vierhundert Telegrammen. 1863 wurde ein neues Kabel auf die Great Eastern geladen; es riss 638 Meilen vor Irland. Am 13. Juli 1866 stach die Great Eastern mit einem verbesserten Kabel erneut in See. Am 23. Juli kam von Irland die Nachricht vom Waffenstillstand nach der Schlacht von Sadowa. Am 27. Juli kam sie in Heart’s Content an: die erste Depesche Amerikas an Europa. Das Kabel ist mit Guttapercha umhüllt, einem Pflanzensaft, der hart wird und im Meerwasser noch besser hält."
   }
  ],
  "aufloesung": "Die erste Depesche lautete: „Ehre sei Gott im Himmel, und Friede den gut gesinnten Menschen auf Erden!“ Hinter Cyrus Field, der sein ganzes Vermögen einsetzte, stand der Mut der Amerikaner. Der elektrische Funke läuft in zweiunddreißig Hundertstel einer Sekunde von Amerika nach Europa. Und das Kabel, sagt Arronax, hält wohl ewig: Die Guttapercha-Hülle wird im Meerwasser sogar besser.",
  "belohnung": {
   "ep": 150,
   "perlen": 15,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Great Eastern",
   "text": "Riesiger Dampfer, der 1866 das Kabel durch den Atlantik legte. Im Buch Bd. 1 kreuzt der Nautilus schon einmal ihren Weg."
  },
  "bildLoesung": "bilder/kap14/k14_02b_die-great-eastern.webp",
  "datei": "k14_l02.json"
 },
 {
  "id": "k14_l03",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 3,
  "titel": "Der Vengeur",
  "buch": "Bd. 2, Kap. 20 (Schluss)",
  "bild": "bilder/kap14/k14_03_der-vengeur.webp",
  "szene": "Der Nautilus sinkt senkrecht auf 833 Meter und ruht auf dem Grund. Die Läden öffnen sich. Links liegt unter einer Decke weißer Muscheln wie unter Schnee eine große Masse: ein Schiff ohne Masten, längst versunken. Neben Arronax spricht Nemo langsam.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Was Nemo erzählt: Lege jedes Ereignis auf sein Jahr. Eine Karte stimmt nicht.",
    "plaetze": [
     {
      "id": "g1",
      "label": "1762"
     },
     {
      "id": "g2",
      "label": "1778"
     },
     {
      "id": "g3",
      "label": "1779"
     },
     {
      "id": "g4",
      "label": "1781"
     },
     {
      "id": "g5",
      "label": "1794"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Gebaut als „Le Marseillais“, mit vierundsiebzig Kanonen"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Kampf gegen den „Preston“"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Bei der Eroberung Granadas mit Admiral d’Estaing"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "In der Bucht von Chesapeake mit dem Grafen de Grasse"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Die Republik gibt ihm einen neuen Namen; Geleit für Getreide aus Amerika"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Es ergibt sich den Engländern"
     }
    ],
    "minZuege": 5,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Gebaut, dann drei Kämpfe in Amerika, zuletzt der neue Name. Das Schiff ergab sich nie."
    ],
    "notiz": "Nemos Erzählung (Bd. 2, Kap. 20): Das Schiff wurde 1762 gebaut, hieß „Le Marseillais“ und trug vierundsiebzig Kanonen. 1778 kämpfte es gegen den „Preston“, 1779 half es mit Admiral d’Estaing, Granada zu erobern, 1781 war es mit dem Grafen de Grasse in der Bucht von Chesapeake. 1794 gab ihm die Republik einen neuen Namen und schickte es als Geleit für Getreide aus Amerika. Am 1. Juni 1794 sank es hier, lieber als sich zu ergeben. Heute ist der 1. Juni 1868."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Ein Jahrestag",
    "frage": "Heute ist der 1. Juni 1868. Das Schiff sank am 1. Juni 1794. Wie viele Jahre ist das her?",
    "vorText": "1868 − 1794 =",
    "nachText": "Jahre",
    "loesung": 74,
    "stellen": 2,
    "tipps": [
     "Von 1794 bis 1800 sind es 6 Jahre, dann noch 68."
    ]
   }
  ],
  "aufloesung": "„Heute sind es gerade vierundsiebzig Jahre, dass an dieser Stelle, unter 47° 24' Breite und 17° 28' Länge, dieses Schiff nach heldenhaftem Kampf, seine drei Masten verloren, mit seinen dreihundertsechsundfünfzig Mann lieber sank, als sich zu ergeben, mit der Flagge oben und dem Ruf: Es lebe die Republik!“ – „Der Vengeur!“, ruft Arronax. „Ja, der Vengeur. Ein schöner Name“, murmelt Nemo mit gekreuzten Armen. Vengeur heißt „der Rächer“. Arronax begreift: Nicht gewöhnlicher Menschenhass hält Nemo von der Welt fern, sondern ein ungeheurer Hass, den die Zeit nicht abschwächen konnte.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Vengeur",
   "text": "Französisches Linienschiff, gesunken am 1. Juni 1794 (13. Prairial des Jahres II) im Atlantik. Der Name bedeutet „der Rächer“."
  },
  "bildLoesung": "bilder/kap14/k14_03b_das-wrack-im-schnee.webp",
  "datei": "k14_l03.json"
 },
 {
  "id": "k14_l04",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 4,
  "titel": "Das Kriegsschiff",
  "buch": "Bd. 2, Kap. 21 (erster Teil)",
  "bild": "bilder/kap14/k14_04_das-kriegsschiff.webp",
  "szene": "Der Nautilus steigt auf. Ein dumpfer Knall. „Ein Kanonenschuss“, sagt Ned. Das Dampfschiff kommt mit verstärkter Kraft näher. „Wenn es nur eine Meile entfernt fährt, stürze ich mich ins Meer“, sagt Ned. „Ich bugsiere meinen Herrn hinüber“, sagt Conseil. Da steigt vorn am Kriegsschiff eine weiße Dampfwolke auf, ein Körper spritzt ins Meer. „Sie schießen auf uns!“",
  "sternzeit": 45,
  "schritte": [
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Was erkennt Ned an dem Schiff? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "ja",
      "name": "Erkennt er",
      "symbol": "👁",
      "richtung": "links"
     },
     {
      "id": "nein",
      "name": "Erkennt er nicht",
      "symbol": "?",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Ein Kriegsschiff: ein langer Wimpel am Hauptmast",
      "fach": "ja"
     },
     {
      "text": "Ein gepanzerter Zweidecker mit Sporn",
      "fach": "ja"
     },
     {
      "text": "Zwei Schornsteine mit dichtem Rauch",
      "fach": "ja"
     },
     {
      "text": "Die Segel sind eingerollt",
      "fach": "ja"
     },
     {
      "text": "Welcher Nation es angehört",
      "fach": "nein"
     },
     {
      "text": "Die Farben seiner Wimpel",
      "fach": "nein"
     }
    ],
    "tipps": [
     "† Form, Panzer, Schornsteine und Segel sieht Ned. Nation und Farben bleiben ihm verborgen."
    ],
    "notiz": "Das Schiff (Bd. 2, Kap. 21): Ned sieht einen langen Wimpel am Hauptmast: ein Kriegsschiff. Es ist ein gepanzerter Zweidecker mit Sporn, aus zwei Schornsteinen quillt dichter Rauch, die Segel sind eingerollt. Welcher Nation es angehört und welche Farben seine Wimpel haben, kann Ned nicht erkennen.\n\nDann eine weiße Wolke am Bug: „Sie schießen auf uns!“ Arronax überlegt: Kommandant Farragut hat beim Harpunenwurf gemerkt, dass der Narwal ein Fahrzeug ist. Jetzt verfolgt man auf allen Meeren dieses Zerstörungswerkzeug. Conseil: „Sie haben den Narwal erkannt und schießen auf den Narwal.“"
   },
   {
    "mechanik": "sortieren-b",
    "aufgabe": "Warum schießen sie? Lege jede Karte an die Vermutung, zu der sie passt.",
    "tafeln": [
     {
      "id": "schiffbruch",
      "name": "Sie halten uns für Schiffbrüchige"
     },
     {
      "id": "jagd",
      "name": "Sie jagen ein gefährliches Unterseeboot"
     }
    ],
    "karten": [
     {
      "text": "„Sie schießen auf uns!“",
      "passt": [
       {
        "tafel": "schiffbruch",
        "art": "widerlegt"
       }
      ]
     },
     {
      "text": "Farragut hat beim Harpunenwurf erkannt, dass der Narwal ein Fahrzeug ist",
      "passt": [
       {
        "tafel": "jagd",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Man verfolgt jetzt auf allen Meeren das Zerstörungswerkzeug",
      "passt": [
       {
        "tafel": "jagd",
        "art": "stuetzt"
       }
      ]
     },
     {
      "text": "Conseil: „Sie haben den Narwal erkannt und schießen auf den Narwal.“",
      "passt": [
       {
        "tafel": "jagd",
        "art": "stuetzt"
       }
      ]
     }
    ],
    "minZuege": 4,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Auf Schiffbrüchige schießt man nicht. Alles andere spricht für die Jagd."
    ]
   }
  ],
  "aufloesung": "Kugeln fallen ringsum, keine trifft. Ned schwenkt sein Taschentuch, um Zeichen zu geben. Da reißt ihn eine eiserne Hand zu Boden: Nemo, bleich vor innerem Kampf. Dann wendet er sich dem Kriegsschiff zu: „Du weißt, wer ich bin, Schiff einer verfluchten Nation! Hier zeige ich dir meine Farbe!“ Und er entfaltet die schwarze Flagge vom Südpol.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Zweidecker",
   "text": "Kriegsschiff mit zwei Reihen Kanonen übereinander. Dieses ist gepanzert und hat einen Sporn am Bug."
  },
  "bildLoesung": "bilder/kap14/k14_04b_die-schwarze-flagge.webp",
  "datei": "k14_l04.json"
 },
 {
  "id": "k14_l05",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 5,
  "titel": "Gehen Sie hinab!",
  "buch": "Bd. 2, Kap. 21 (Schluss)",
  "bild": "bilder/kap14/k14_05_gehen-sie-hinab.webp",
  "szene": "Nemo zuckt die Achseln, als eine Kugel vom Rumpf abprallt. Fünfzehn seiner Männer umgeben ihn. Arronax versucht, ihn aufzuhalten.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "ueberzeugen",
    "aufgabe": "Arronax versucht, Nemo aufzuhalten. Antwortkarte antippen oder nach oben wischen.",
    "gegenueber": "Kapitän Nemo",
    "anzeige": "Arronax’ Mut†",
    "stufen": [
     "erschrocken†",
     "gefasst†",
     "standhaft†"
    ],
    "festeHaltung": "Kapitän Nemo: unerbittlich",
    "reaktion": "Nemo wendet sich ab.†",
    "runden": [
     {
      "einwand": "Gehen Sie hinab samt Ihren Genossen!",
      "karten": [
       {
        "text": "Wollen Sie denn dieses Schiff angreifen?",
        "richtig": true
       },
       {
        "text": "† Gern, Kapitän, wir gehen sofort."
       },
       {
        "text": "† Wir bleiben hier und geben Zeichen."
       }
      ]
     },
     {
      "einwand": "Ich werde es in den Grund bohren.",
      "karten": [
       {
        "text": "Tun Sie das nicht!",
        "richtig": true
       },
       {
        "text": "† Dann helfen wir Ihnen dabei."
       },
       {
        "text": "† Es wird Ihnen nicht gelingen."
       }
      ]
     },
     {
      "einwand": "Lassen Sie sich nicht einfallen, mein Richter zu sein. Der Zufall hat Sie sehen lassen, was Sie nicht sehen durften. Gehen Sie.",
      "karten": [
       {
        "text": "Was ist es für ein Schiff?",
        "richtig": true
       },
       {
        "text": "† Ich bin Ihr Richter, ob Sie wollen oder nicht."
       },
       {
        "text": "† Gut, dann sehe ich nichts mehr."
       }
      ]
     },
     {
      "einwand": "Ich bin im Recht, ich übe Gerechtigkeit! Ich bin unterdrückt, und hier ist der Unterdrücker! Durch ihn habe ich alles verloren: Vaterland, Frau, Kinder, Vater, Mutter. Schweigen Sie!",
      "bedenkzeit": 15,
      "karten": [
       {
        "text": "Schweigen",
        "richtig": true,
        "stumm": "(Arronax schweigt.)"
       },
       {
        "text": "† Dann rächen Sie sich eben."
       },
       {
        "text": "† Das gibt Ihnen kein Recht, verstehen Sie?"
       }
      ]
     }
    ],
    "tipps": [
     "† Arronax fragt, bittet, fragt nach dem Schiff – und als Nemo „Schweigen Sie!“ ruft, schweigt er."
    ],
    "notiz": "Auf der Plattform (Bd. 2, Kap. 21): Nemo: „Gehen Sie hinab samt Ihren Genossen!“ Arronax: „Wollen Sie denn dieses Schiff angreifen?“ Nemo: „Ich werde es in den Grund bohren.“ Arronax: „Tun Sie das nicht!“ Nemo: „Lassen Sie sich nicht einfallen, mein Richter zu sein … Gehen Sie.“ Arronax: „Was ist es für ein Schiff?“ Um vier Uhr nachmittags: Nemo: „Ich bin im Recht, ich übe Gerechtigkeit! … Schweigen Sie!“ Arronax schweigt."
   }
  ],
  "aufloesung": "„Wir wollen fliehen“, sagt Arronax zu den Freunden. „Besser mit dem Schiff untergehen, als an einer Rache teilzuhaben, deren Gerechtigkeit man nicht ermessen kann.“ Sie warten die Nacht ab. Am Morgen des 2. Juni legt die Mannschaft das Geländer nieder und zieht die Gehäuse ein. Als die drei zur Treppe wollen, schließt sich die Luke, und der Nautilus taucht. Er trifft das Kriegsschiff unter der Wasserlinie, wo es keinen Panzer hat, und es sinkt mit seiner ganzen Mannschaft. Arronax steht starr vor Entsetzen. Nemo sieht stumm zu. Dann geht er in sein Zimmer. Über den Bildnissen seiner Helden hängt das Bild einer jungen Frau mit zwei kleinen Kindern. Nemo breitet die Arme nach ihnen aus und kniet schluchzend nieder.",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Hekatombe",
   "text": "Altgriechisch: ein großes Opfer von hundert Tieren. Das Buch nennt so den Untergang des Kriegsschiffs."
  },
  "bildLoesung": "bilder/kap14/k14_05b_das-bild-an-der-wand.webp",
  "datei": "k14_l05.json"
 },
 {
  "id": "k14_l06",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 6,
  "titel": "Die letzte Fahrt",
  "buch": "Bd. 2, Kap. 22 (erster Teil)",
  "bild": "bilder/kap14/k14_06_die-letzte-fahrt.webp",
  "szene": "Im Nautilus herrschen Dunkel und Schweigen. Arronax empfindet unüberwindliches Grauen: Was immer Nemo von den Menschen erlitten hat, so zu strafen war er nicht befugt. Der Nautilus flieht nach Norden, fünfundzwanzig Meilen in der Stunde, in Nebel hinein. Die Uhren stehen, die Lage wird nicht mehr eingetragen. Vierzehn bis zwanzig Tage, schätzt Arronax. Niemand von der Mannschaft zeigt sich mehr. Eines Morgens beugt sich Ned über ihn: „Wir wollen fliehen! Heute Nacht.“",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Der Tag der Flucht: Lege jedes Ereignis auf seine Zeit.",
    "plaetze": [
     {
      "id": "g1",
      "label": "Am Morgen"
     },
     {
      "id": "g2",
      "label": "Im Lauf des Tages"
     },
     {
      "id": "g3",
      "label": "6 Uhr"
     },
     {
      "id": "g4",
      "label": "Halb sieben"
     },
     {
      "id": "g5",
      "label": "Danach"
     },
     {
      "id": "g6",
      "label": "Halb zehn"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Ned sieht im Nebel Land, zwanzig Meilen östlich"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Ned bringt heimlich Lebensmittel und Wasser ins Boot"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Arronax isst ohne Hunger, um bei Kräften zu bleiben"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Ned: „Um zehn Uhr ist der Mond noch nicht auf. Kommen Sie zum Boot.“"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Eine Stunde im Salon: der letzte Blick auf die Sammlung"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Die Orgel beginnt zu spielen"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Morgens sieht Ned Land, tagsüber füllt er das Boot, um sechs das Essen, um halb sieben Neds Plan, dann der Salon, zuletzt die Orgel."
    ],
    "notiz": "Der Tag der Flucht (Bd. 2, Kap. 22): Am Morgen sieht Ned im Nebel Land, zwanzig Meilen östlich. Im Lauf des Tages bringt er heimlich Lebensmittel und Wasser ins Boot. Um sechs Uhr isst Arronax ohne Hunger, um bei Kräften zu bleiben. Um halb sieben sagt Ned: „Um zehn Uhr ist der Mond noch nicht auf. Kommen Sie zum Boot.“ Danach geht Arronax eine Stunde in den Salon und wirft den letzten Blick auf die Sammlung. Um halb zehn beginnt die Orgel zu spielen."
   }
  ],
  "aufloesung": "Arronax zieht feste Meerkleidung an und steckt seine Notizen ein wie Kostbarkeiten. Er hört Nemo in seinem Zimmer auf und ab gehen. Noch eine halbe Stunde. Er liegt auf dem Bett und sieht sein ganzes Leben an Bord vor sich, vom Abraham Lincoln bis heute. Nemo erscheint ihm übermenschlich groß. Da klingt die Orgel: eine traurige, klagende Melodie. Und Arronax erschrickt: Nemo ist im Salon, durch den er hindurch muss.",
  "belohnung": {
   "ep": 180,
   "perlen": 18,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Meerkleidung",
   "text": "Die feste, warme Kleidung aus Byssus und Robbenfell, die Arronax für die Flucht anzieht."
  },
  "bildLoesung": "bilder/kap14/k14_06b_die-notizen.webp",
  "datei": "k14_l06.json"
 },
 {
  "id": "k14_l07",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 7,
  "titel": "Genug!",
  "buch": "Bd. 2, Kap. 22 (zweiter Teil)",
  "bild": "bilder/kap14/k14_07_genug.webp",
  "szene": "Zehn Uhr. Arronax öffnet behutsam seine Tür; sie scheint in den Angeln zu knarren. Er schleicht durch die dunklen Gänge, bleibt bei jedem Schritt stehen.",
  "sternzeit": null,
  "schritte": [
   {
    "mechanik": "abfolge",
    "aufgabe": "Der Weg zum Boot: Merke dir Arronax’ Weg in seiner Reihenfolge.",
    "wort": "Stationen",
    "bewegungen": [
     "Die eigene Tür",
     "Die dunklen Gänge",
     "Die Ecktür des Salons",
     "Über den Teppich, fünf Minuten lang",
     "Die Tür zur Bibliothek",
     "Die Mitteltreppe hinauf",
     "Der obere Gang",
     "Die Öffnung zum Boot"
    ],
    "runden": [
     4,
     6,
     8
    ],
    "anzeigeMs": 1100,
    "tipps": [
     "† Tür, Gänge, Salon, Teppich, Bibliothek, Treppe, oberer Gang, Boot."
    ],
    "notiz": "Der Weg zum Boot (Bd. 2, Kap. 22): Arronax öffnet seine eigene Tür, schleicht durch die dunklen Gänge zur Ecktür des Salons, geht fünf Minuten lang über den Teppich zur Tür der Bibliothek, dann die Mitteltreppe hinauf und den oberen Gang entlang zur Öffnung, durch die man ins Boot steigt."
   }
  ],
  "aufloesung": "Der Salon liegt in tiefem Dunkel, die Orgel klingt schwach. Nemo sieht ihn nicht. Arronax ist schon an der Tür zur Bibliothek, da hält ihn ein Seufzer fest. Nemo steht auf, kommt mit gekreuzten Armen auf ihn zu, schweigend, wie ein Gespenst. Er schluchzt, und Arronax hört die letzten Worte aus seinem Mund: „Allmächtiger Gott! Genug! Genug!“ War es Reue? Arronax eilt hinaus und steigt durch die Öffnung ins Boot. „Fort! Fort!“",
  "belohnung": {
   "ep": 200,
   "perlen": 20,
   "hinweis": "† Platzhalter"
  },
  "logbuch": {
   "titel": "Nemos letzte Worte",
   "text": "„Allmächtiger Gott! Genug! Genug!“ Ob es Gewissensbisse waren, lässt das Buch offen."
  },
  "bildLoesung": "bilder/kap14/k14_07b_das-boot.webp",
  "datei": "k14_l07.json"
 },
 {
  "id": "k14_l08",
  "kapitel": 14,
  "kapitelTitel": "Der Vengeur, die Flucht und der Maelstrom",
  "level": 8,
  "titel": "Der Maelstrom",
  "buch": "Bd. 2, Kap. 22 (Schluss) und Kap. 23",
  "bild": "bilder/kap14/k14_08_der-maelstrom.webp",
  "szene": "Die Öffnung im Rumpf wird geschlossen und zugeschraubt, ebenso die des Bootes. Ned beginnt die Schrauben zu lösen, die das Boot noch am Nautilus halten. Da drinnen Stimmen, lebhafter Wortwechsel. Hat man die Flucht bemerkt? Ein Wort, zwanzigmal wiederholt: „Maelstrom! Maelstrom!“",
  "sternzeit": 60,
  "schritte": [
   {
    "mechanik": "sortieren-c",
    "aufgabe": "Losmachen: Ordne, was in der Nacht geschieht. Eine Karte stimmt nicht.",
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
      "label": "4."
     },
     {
      "id": "g5",
      "label": "5."
     },
     {
      "id": "g6",
      "label": "Schluss"
     }
    ],
    "karten": [
     {
      "id": "k1",
      "platz": "g1",
      "text": "Die Öffnung im Rumpf wird zugeschraubt"
     },
     {
      "id": "k2",
      "platz": "g2",
      "text": "Die Öffnung des Bootes wird zugeschraubt"
     },
     {
      "id": "k3",
      "platz": "g3",
      "text": "Ned löst die Schrauben am Nautilus"
     },
     {
      "id": "k4",
      "platz": "g4",
      "text": "Drinnen ruft es: „Maelstrom!“"
     },
     {
      "id": "k5",
      "platz": "g5",
      "text": "Ned will die Schrauben wieder festmachen"
     },
     {
      "id": "k6",
      "platz": "g6",
      "text": "Es kracht: Das Boot wird in den Strudel geschleudert"
     },
     {
      "id": "s1",
      "platz": null,
      "text": "Sie rudern ruhig an Land"
     }
    ],
    "minZuege": 6,
    "zuglimitPuffer": 2,
    "tipps": [
     "† Erst beide Öffnungen schließen, dann losschrauben; der Ruf „Maelstrom!“ ändert alles."
    ],
    "notiz": "Die Nacht (Bd. 2, Kap. 22 und 23): Im Boot wird die Öffnung im Rumpf zugeschraubt, dann die des Bootes. Ned löst die Schrauben, die das Boot am Nautilus halten. Drinnen ruft es: „Maelstrom!“ Ned will die Schrauben wieder festmachen. Da kracht es: Das Boot wird in den Strudel geschleudert. Der Sog des Maelstroms reicht fünfzehn Kilometer weit.\n\nArronax erwacht in einer Fischerhütte auf den Lofoten, Ned und Conseil gesund bei ihm. Er war zehn Monate unter dem Meer und hat zwanzigtausend Meilen zurückgelegt. Wie das Boot dem Strudel entkam, weiß er nicht. Ob der Nautilus den Maelstrom überstand, weiß er nicht. Nemos wahren Namen erfährt er nie."
   },
   {
    "mechanik": "zahlenrad",
    "ohneZeit": true,
    "aufgabe": "Der Sog",
    "frage": "Der Sog des Maelstroms reicht fünfzehn Kilometer weit. Wie viele Meter sind das?",
    "vorText": "15 × 1000 =",
    "nachText": "Meter",
    "loesung": 15000,
    "stellen": 5,
    "tipps": [
     "Ein Kilometer hat tausend Meter."
    ]
   },
   {
    "mechanik": "sortieren-a",
    "aufgabe": "Weiß Arronax es – oder nicht? Wische jede Karte – oder tippe das Fach an.",
    "tempo": 2,
    "faecher": [
     {
      "id": "ja",
      "name": "Weiß er",
      "symbol": "✔",
      "richtung": "links"
     },
     {
      "id": "nein",
      "name": "Weiß er nicht",
      "symbol": "?",
      "richtung": "rechts"
     }
    ],
    "karten": [
     {
      "text": "Er ist mit Ned und Conseil gerettet",
      "fach": "ja"
     },
     {
      "text": "Er war zehn Monate unter dem Meer",
      "fach": "ja"
     },
     {
      "text": "Er hat zwanzigtausend Meilen zurückgelegt",
      "fach": "ja"
     },
     {
      "text": "Wie das Boot dem Strudel entkam",
      "fach": "nein"
     },
     {
      "text": "Ob der Nautilus den Maelstrom überstand",
      "fach": "nein"
     },
     {
      "text": "Nemos wahren Namen",
      "fach": "nein"
     }
    ],
    "tipps": [
     "† Was er selbst erlebt hat, weiß er. Wie die Rettung geschah und was aus Nemo wurde, bleibt offen."
    ]
   }
  ],
  "aufloesung": "Arronax’ Kopf schlägt gegen einen Eisenrahmen, und er verliert die Besinnung. Als er erwacht, liegt er in einer Fischerhütte auf den Lofoten, Ned und Conseil gesund an seiner Seite. Sie umarmen sich. Hier schreibt er die Geschichte auf: zehn Monate, zwanzigtausend Meilen unter dem Meer. Was ist aus dem Nautilus geworden? Arronax hofft, dass er dem Strudel widerstand, dass der Hass in Nemo sich beschwichtigt und der Gelehrte die friedliche Erforschung des Meeres fortsetzt. „Wer hat je die Tiefen des Abgrunds zu erforschen vermocht?“ Zwei Männer können darauf antworten: Kapitän Nemo – und Arronax.",
  "belohnung": {
   "ep": 500,
   "perlen": 50,
   "hinweis": "† Platzhalter",
   "titel": "Zwanzigtausend Meilen"
  },
  "logbuch": {
   "titel": "Maelstrom",
   "text": "Gefährlicher Gezeitenstrudel vor der norwegischen Küste bei den Lofoten. Im Buch reißt er Schiffe, Wale und Eisbären mit."
  },
  "bildLoesung": "bilder/kap14/k14_08b_die-fischerhuette.webp",
  "datei": "k14_l08.json"
 }
];
