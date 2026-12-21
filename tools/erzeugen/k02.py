# Erzeugt levels/k02_l01..07.json aus drehbuch-kapitel-2.md (Szene, Auflösung, Belohnung, Logbuch) + Spieldaten unten.
# Aufruf: python3 tools/erzeugen/k02.py [Pfad zum Drehbuch]; danach node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 1, Kap. 7–10 (Hartleben).
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from drehbuch import lies
from k02_daten import BILD, SUCH2, SUCH4
from bildpfade import loesungsbild
QUELLE = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-2.md'
APP = os.path.join(HIER, '..', '..'); ZIEL = os.path.join(APP, 'levels')
D = lies(QUELLE)
BUCH = {1: 'Bd. 1, Kap. 7 (erster Teil)', 2: 'Bd. 1, Kap. 7 (zweiter Teil)', 3: 'Bd. 1, Kap. 8 (erster Teil)', 4: 'Bd. 1, Kap. 8 (zweiter Teil)',
        5: 'Bd. 1, Kap. 9 (erster Teil)', 6: 'Bd. 1, Kap. 9 (zweiter Teil)', 7: 'Bd. 1, Kap. 10'}
PLAN = 'Arronax’ Plan: Einer liegt mit gekreuzten Händen und gestreckten Beinen auf dem Rücken, der andere schwimmt und schleppt ihn. In dieser Rolle bleibt jeder nur zehn Minuten.'
S = {}
# ---------- L1 Zahlenrad + Bahnenplan (Musterstunde) ----------
S[1] = dict(schritte=[
 dict(mechanik='zahlenrad', aufgabe=PLAN, frage='Der Zusammenstoß war gegen 23 Uhr, bis Sonnenaufgang bleiben acht Stunden. Wie viele Minuten sind das?',
      vorText='8 h × 60 =', nachText='min', loesung=480, stellen=3, tipps=['Eine Stunde hat 60 Minuten.']),
 dict(mechanik='zahlenrad', aufgabe=PLAN, frage='Jeder bleibt nur zehn Minuten in einer Rolle. In wie viele Abschnitte zerfällt die Nacht?',
      vorText='480 min : 10 min =', nachText='Abschnitte', loesung=48, stellen=2, tipps=['Teile die Minuten durch 10.']),
 dict(mechanik='zahlenrad', aufgabe=PLAN, frage='Die beiden wechseln sich ab. Wie viele Abschnitte muss jeder schwimmen? (Das sind vier Stunden.)',
      vorText='48 : 2 =', nachText='Abschnitte je Person', loesung=24, stellen=2, tipps=['Zwei Personen teilen sich die Abschnitte.']),
 dict(mechanik='bahnenplan', aufgabe='Plane die erste Stunde: Wähle eine Rolle und tippe die Felder an (oder ziehe die Karte). In jedem Block schwimmt genau einer, keiner bleibt länger als zehn Minuten in einer Rolle.',
      bahnen=[dict(id='arronax', name='Arronax'), dict(id='conseil', name='Conseil')],
      bloecke=['23:00', '23:10', '23:20', '23:30', '23:40', '23:50'],
      rollen=[dict(id='schwimmt', kurz='🏊 schwimmt', text='schwimmt und schleppt'), dict(id='liegt', kurz='〰 liegt', text='liegt auf dem Rücken, Hände gekreuzt, Beine gestreckt')],
      minZuege=12, zuglimitPuffer=4,
      abschluss='Richtig! Nach diesem Muster geht es weiter bis Sonnenaufgang: 48 Abschnitte, 24 für jeden.',
      tipps=['† Wer in einem Block schwimmt, liegt im nächsten auf dem Rücken – und umgekehrt.'])])
# ---------- L2 Suchbild → Indizienbrett → Schlusskette ----------
S[2] = dict(schritte=[
 dict(mechanik='suchbild', aufgabe='Prüfe den Rumpf wie Arronax: Tippe die drei Stellen an, an denen er ihn prüft. Ein Tipp ins Meer oder auf eine Person kostet Fassung.', **SUCH2,
      tipps=['† Gesucht sind: Arronax’ Schuh auf dem Rumpf, seine anklopfende Hand und die glatte, glänzende Fläche vor ihm.']),
 dict(mechanik='sortieren-b', aufgabe='Was ist der Körper? Lege jeden Befund auf eine Erklärung, gegen die (✗) oder für die (✓) er spricht. Oft passen mehrere.',
      tafeln=[dict(id='wal', name='Walartige (Riesen-Narwal)'), dict(id='reptil', name='Reptilamphibien (Schildkröte, Alligator)'), dict(id='fahrzeug', name='Fahrzeug von Menschenhand')],
      # passt: jede sinnvolle Zuordnung zählt (Florian, 13.12.2026)
      karten=[dict(text='Hart, undurchdringlich – nicht der weiche Stoff der großen Seesäugetiere',
                   passt=[dict(tafel='wal', art='widerlegt'), dict(tafel='reptil', art='stuetzt'), dict(tafel='fahrzeug', art='stuetzt')]),
              dict(text='Neds Harpune „nicht eindringen konnte, und stumpf ward“',
                   passt=[dict(tafel='wal', art='widerlegt'), dict(tafel='reptil', art='stuetzt'), dict(tafel='fahrzeug', art='stuetzt')]),
              dict(text='Glatt, poliert, nicht schuppig – keine knochenartige Schilddecke',
                   passt=[dict(tafel='reptil', art='widerlegt'), dict(tafel='fahrzeug', art='stuetzt')]),
              dict(text='Metallton beim Anklopfen, eingebolzte Platten',
                   passt=[dict(tafel='fahrzeug', art='stuetzt'), dict(tafel='wal', art='widerlegt'), dict(tafel='reptil', art='widerlegt')])],
      zuglimitPuffer=3, tipps=['† Ein Wal ist weich, eine Schildkröte hat einen schuppigen oder knochigen Panzer.']),
 dict(mechanik='sortieren-c', aufgabe='Ordne Arronax’ Schlusskette. Eine Karte gehört nicht hinein und bleibt liegen.',
      plaetze=[dict(id='g1', label='1.'), dict(id='g2', label='2.'), dict(id='g3', label='3.'), dict(id='g4', label='Schluss')],
      karten=[dict(id='tempo', platz='g1', text='Das Fahrzeug hat eine große Geschwindigkeit.'),
              dict(id='maschine', platz='g2', text='Also muss es eine Maschine haben …'),
              dict(id='maschinist', platz='g3', text='… und einen Maschinisten, der sie leitet.'),
              dict(id='gerettet', platz='g4', text='Daraus schließe ich: Wir sind gerettet.'),
              dict(id='stoer', platz=None, text='„Es läßt sich von den Wellen schaukeln, ohne selbst sich zu bewegen.“')],
      minZuege=4, zuglimitPuffer=2, tipps=['† Neds Beobachtung, dass es still liegt, beweist nichts über seine Maschine.'])])
# ---------- L3 Blitzbild + Abfolge ----------
ANF = ['hohe Statur', 'weite Stirn', 'gerade Nase', 'klar gezeichneter Mund', 'schwarze, etwas weit auseinanderstehende Augen', 'feine, lange Hände', 'Alter zwischen 35 und 50']
BEG = ['kleine Statur', 'kräftige Muskeln, breite Schultern', 'dicker Kopf', 'reichliches schwarzes Haar', 'dichter Schnurrbart', 'lebhafter, durchdringender Blick']
BEIDE = ['Mütze aus Seeotterfell', 'Seestiefel aus Robbenfell', 'Kleider aus einem besonderen Gewebe']
KEINER = ['barfuß', 'ein Messer in der Hand']
S[3] = dict(schritte=[
 dict(mechanik='blitzbild', aufgabe='Die beiden Männer stehen kurz im Licht. Präge dir ein, wer wie aussieht.',
      steckbriefe=[dict(titel='Der Größere', faecher=['anf', 'beide']), dict(titel='Sein Begleiter', faecher=['beg', 'beide'])],
      faecher=[dict(id='anf', name='Der Größere'), dict(id='beg', name='Sein Begleiter'), dict(id='beide', name='beide'), dict(id='keiner', name='keiner von beiden')],
      karten=[dict(text=t, fach='anf') for t in ANF] + [dict(text=t, fach='beg') for t in BEG] + [dict(text=t, fach='beide') for t in BEIDE]
             + [dict(text=t, fach='keiner', distraktor=True) for t in KEINER],
      durchgaenge=[4, 6, 8], anzeigeMs=10000, tipps=['† Was beide tragen: Mütze, Stiefel und Kleider. Gesicht und Hände gehören zum Größeren.']),
 dict(mechanik='abfolge', aufgabe='Vergeblich erzählen die drei ihre Geschichte in vier Sprachen. Merke dir, wer wann spricht.',
      bewegungen=['Arronax – Französisch', 'Ned Land – Englisch', 'Conseil – Deutsch', 'Arronax – Latein'],
      runden=[3, 4], anzeigeMs=1400, tipps=['† Arronax beginnt und endet; dazwischen Ned, dann Conseil.'])])
# ---------- L4 Suchbild + Einblendung ----------
S[4] = dict(sternzeit=45, schritte=[
 dict(mechanik='suchbild', aufgabe='Auf jedem Löffel, jeder Gabel, jedem Messer und jedem Teller steht dieselbe Aufschrift. Tippe alle an, auch das Besteck in den Händen.', **SUCH4,
      gruppen=[dict(id='loeffel', name='Löffel'), dict(id='gabel', name='Gabeln'), dict(id='messer', name='Messer'), dict(id='teller', name='Teller')],
      tipps=['† Drei Teller, vier Gabeln (drei davon in den Händen), zwei Messer und ein Löffel. Glocken und Karaffe tragen keine Aufschrift.']),
 dict(mechanik='wahl', ohneZeit=True, keinTipp=True, aufgabe='Die Aufschrift auf dem Tafelgerät:',
      einblendung=dict(gross='MOBILIS IN MOBILE · N', klein='„Beweglich im beweglichen Element“'),
      frage='Wofür steht das N?', hinweis='Jede Antwort wird angenommen.',
      optionen=[dict(text=t, folge='Arronax vermutet: Das N ist der Anfangsbuchstabe des rätselhaften Mannes, der auf dem Meeresgrund herrscht.')
                for t in ['Für den Namen des Fahrzeugs†', 'Für den Namen seines Herrn', 'Für den Norden†']])])
# ---------- L5 Strömung zwei Runden + Zahlenrad ----------
FA = [dict(id='chemie', name='(a) chemisch', symbol='⚗', richtung='links'), dict(id='druck', name='(b) Behälter mit Druckluft', symbol='🛢', richtung='rechts'),
      dict(id='wal', name='(c) wie ein Wal auftauchen', symbol='🐋', richtung='oben')]
S[5] = dict(sternzeit=40, schritte=[
 dict(mechanik='sortieren-a', aufgabe='Wie erneuert der Kommandant die Luft? Wische jedes Merkmal zu seinem Verfahren – oder tippe das Fach an.', tempo=2.5, faecher=FA,
      karten=[dict(text='Sauerstoff aus chlorsaurem Kali (Kaliumchlorat†), mit Wärme', fach='chemie'), dict(text='Kaustisches Kali (Ätzkali†) verzehrt die Kohlensäure', fach='chemie'),
              dict(text='Braucht Verbindung zum Festland für die Stoffe', fach='chemie'),
              dict(text='Luft unter Hochdruck in Behältern sammeln', fach='druck'), dict(text='Nach Bedarf der Bemannung zuteilen', fach='druck'),
              dict(text='An die Oberfläche kommen', fach='wal'), dict(text='Atmosphäre für 24 Stunden erneuern', fach='wal'),
              dict(text='Bequemer, sparsamer, folglich wahrscheinlicher', fach='wal')],
      tipps=['† Chemie braucht Stoffe vom Festland, Behälter speichern Luft, der Wal holt sie oben.']),
 dict(mechanik='sortieren-a', aufgabe='Welches Verfahren belegen die Befunde? Was nichts über das Verfahren verrät, kommt zu „nicht belegt“.', tempo=2.5,
      faecher=FA + [dict(id='nicht', name='nicht belegt', symbol='?', richtung='unten')],
      karten=[dict(text='Ein Strom salziger, jodhaltiger Seeluft', fach='wal'), dict(text='Ein regelmäßiges Schwanken von mäßigem Umfang', fach='wal'),
              dict(text='Ned erinnert sich an das zischende Brausen beim Abraham Lincoln', fach='wal'),
              dict(text='Ein Luftloch über der Tür', fach='nicht')],
      tipps=['† Schwanken kommt von Wellen, also von der Oberfläche. Das Luftloch zeigt nur, wo die Luft hereinkommt.']),
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='Conseil schätzt, dass sie vierundzwanzig Stunden geschlafen haben.',
      frage='Jeder Mensch verbraucht in einer Stunde den Sauerstoff aus hundert Litern Luft. Wie viel Luft verbrauchen die drei in einer Stunde?',
      vorText='3 × 100 l =', nachText='l pro Stunde', loesung=300, stellen=3, tipps=['Drei Personen, je 100 Liter.']),
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='Conseil schätzt, dass sie vierundzwanzig Stunden geschlafen haben.',
      frage='Und in vierundzwanzig Stunden?', vorText='300 l × 24 =', nachText='l', loesung=7200, stellen=4, tipps=['300 × 24 = 300 × 20 + 300 × 4.'])])
# ---------- L6 Überzeugen Ned ----------
S[6] = dict(schritte=[dict(mechanik='ueberzeugen', aufgabe='Beruhige Ned Land, bevor sein Zorn alles verdirbt. Antwortkarte antippen oder nach oben wischen.',
  gegenueber='Ned Land', anzeige='Neds Haltung', stufen=['trotzig†', 'wankend†', 'Versprechen'], reaktion='Ned schnaubt und ballt die Fäuste.†',
  runden=[
   dict(einwand='Reden Sie offen heraus. Glauben Sie, dass sie uns lange in diesem eisernen Käfig einbehalten werden?',
        karten=[dict(text='Die Wahrheit zu sagen, weiß ich die Dauer so wenig wie Sie. Ich vermute, dass uns das Schicksal ein wichtiges Geheimnis in die Hand gegeben hat.', richtig=True),
                dict(text='† Nur bis zum nächsten Hafen, so will es das Seerecht.'),
                dict(text='† Höchstens ein paar Tage, dann lässt man uns gewiss frei.')]),
   dict(einwand='Es muss etwas getan werden: uns retten.',
        karten=[dict(text='Aus einem Kerker zu Lande entkommen ist oft schwierig, aber aus einem unterseeischen scheint mir durchaus unausführbar.', richtig=True),
                dict(text='† Gut, beim nächsten Auftauchen schwimmen wir davon.'),
                dict(text='† Wir bitten den Steward, uns hinauszulassen.')],
        antwort='Dann müssen sie sich bequemen zu bleiben. Aber nachdem man Kerkermeister, Schließer und Hüter hinausgeworfen!'),
   dict(einwand='Wenn nicht mehr als zwanzig Mann an Bord sind, werden zwei Franzosen und ein Canadier ihnen nicht weichen!',
        karten=[dict(text='Lassen wir die Umstände herankommen. Man kann nur mit List zum Handeln schreiten, und durch Erzürnen bewirken Sie nicht, dass sich günstige Gelegenheiten ergeben.', richtig=True),
                dict(text='† Recht so, Ned. Beim nächsten Besuch handeln wir.'),
                dict(text='† Zwanzig Mann sind zu viele. Geben Sie jeden Gedanken daran auf.')])],
  tipps=['† Arronax weiß nichts Sicheres, hält Flucht für unmöglich und rät zu Geduld und List.'])])
# ---------- L7 Überzeugen Gegenrichtung ----------
S[7] = dict(schritte=[dict(mechanik='ueberzeugen', aufgabe='Antworte dem Kommandanten gefasst und so, wie Arronax es tut. Antwortkarte antippen oder nach oben wischen.',
  gegenueber='Der Kommandant', anzeige='Arronax’ Fassung†', stufen=['erschrocken†', 'gefasst†', 'standhaft†'], festeHaltung='Der Kommandant: unerbittlich',
  reaktion='Der Kommandant sieht ihn kalt an.†',
  runden=[
   dict(einwand='Sehr bedauerliche Umstände haben Sie in die Nähe eines Mannes gebracht, der mit der Menschheit gebrochen hat. Sie stören durch Ihre Anwesenheit meine Existenz.',
        karten=[dict(text='Ohne es zu wollen.', richtig=True), dict(text='† Dann setzen Sie uns an Land, und wir stören nicht länger.'),
                dict(text='† Wir haben Sie gesucht, um Sie kennenzulernen.')]),
   dict(einwand='Ohne zu wollen? Verfolgt mich der Abraham Lincoln wider Willen auf allen Meeren? Hat mich Meister Ned Land wider Willen mit seiner Harpune getroffen?',
        karten=[dict(text='Der Abraham Lincoln meinte, ein starkes Seeungeheuer zu verfolgen, von welchem der Ozean um jeden Preis befreit werden müsse.', richtig=True),
                dict(text='† Der Abraham Lincoln wollte Ihr Fahrzeug unversehrt erbeuten.'),
                dict(text='† Meister Land hat ohne Befehl geworfen.')]),
   dict(einwand='Ihre Fregatte hätte ebenso wohl ein unterseeisches Boot verfolgt und kanoniert. Sie begreifen also, dass ich Sie als Feinde zu behandeln berechtigt bin.',
        karten=[dict(text='Schweigen – die Antwort schuldig bleiben', richtig=True, stumm='(Arronax bleibt die Antwort schuldig.)'),
                dict(text='† Nein, ein Fahrzeug hätte Kommandant Farragut verschont.'),
                dict(text='† Wir sind nicht Ihre Feinde, nur Gelehrte.')]),
   dict(einwand='Ich ließ Sie wieder auf die Plattform bringen, tauchte in die Tiefe und vergaß Ihr Dasein. War ich nicht dazu berechtigt?', bedenkzeit=15,
        karten=[dict(text='Es war vielleicht die Berechtigung eines Wilden, aber nicht eines zivilisierten Menschen.', richtig=True),
                dict(text='† Es war vielleicht die Berechtigung eines Kapitäns, aber nicht eines Gelehrten.'),
                dict(text='† Es war Ihr gutes Recht, mein Herr.')],
        antwort='Ich gehöre nicht zu denen, welche Sie zivilisiert nennen!'),
   dict(einwand='Sie sollen frei sein: die Freiheit, hin und her zu gehen, zu sehen, selbst alles, was hier vorgeht, zu beobachten.', bedenkzeit=15,
        karten=[dict(text='Diese Freiheit besteht nur in derjenigen, welche jeder Gefangene hat, in seinem Kerker hin- und herzugehen! Diese kann uns nicht genügen.', richtig=True),
                dict(text='† Diese Freiheit nehmen wir dankbar an.'),
                dict(text='† Diese Freiheit genügt uns, wenn wir an Land dürfen.')],
        antwort='Doch muss sie Ihnen genügen!')],
  tipps=['† Arronax bleibt höflich, gibt aber nichts zu, was ihn bindet. Auf den Vorwurf der Feindschaft weiß er nichts zu sagen.'])])
# Was die Rätsel voraussetzen (Regel 12.12.2026: jede Lösung muss aus dem nachlesbaren Spieltext erschließbar sein).
WISSEN = {
 1: 'Arronax’ Plan (Kap. 7): Während der eine mit gekreuzten Händen und gestreckten Beinen unbeweglich auf dem Rücken liegt, schwimmt der andere und schleppt ihn. In dieser Rolle darf jeder nur zehn Minuten bleiben. So wollen sie es bis zum Tagesanbruch aushalten.',
 2: 'Arronax prüft den Rumpf (Kap. 7): Mit dem Fuß spürt er einen harten, undurchdringlichen Körper, nicht den weichen Stoff der großen Seesäugetiere. Hart könnte auch eine knochenartige Schilddecke sein wie bei den Reptilamphibien (Schildkröten, Alligatoren). Doch der Rücken ist glatt, poliert, nicht schuppig. Klopft man an, hört man einen Metallton; er scheint aus eingebolzten Platten gemacht.\n\nArronax’ Schluss: Das Fahrzeug hat eine große Geschwindigkeit. Dazu braucht es eine Maschine und einen Maschinisten, der sie leitet – also sind sie gerettet. Ned dagegen meint, es lasse sich nur von den Wellen schaukeln.',
 3: 'Die Gefangenen sind barfuß, Ned Land hält ein Messer in der Hand (Kap. 8). Die beiden Fremden zeigt das Blitzbild mit ihren Steckbriefen.',
 4: 'Auf jedem Löffel, jeder Gabel, jedem Messer und jedem Teller steht dieselbe Aufschrift (Kap. 8). Die Speisen stehen unter silbernen Glocken; dazu gibt es frisches Wasser.',
 5: 'Die drei Verfahren, die Arronax abwägt (Kap. 9):\n\n(a) Chemisch: Mit Wärme den Sauerstoff aus chlorsaurem Kali entwickeln und mit kaustischem Kali die Kohlensäure verzehren. Dafür bräuchte der Kommandant Verbindung zum Festland, um die Stoffe zu beschaffen.\n\n(b) Die Luft unter Hochdruck in Behältern sammeln und nach Bedarf der Bemannung zuteilen.\n\n(c) Wie ein Wal an die Oberfläche kommen und die Atmosphäre für 24 Stunden erneuern. Das ist bequemer, sparsamer, folglich wahrscheinlicher.\n\nWas Arronax dann bemerkt: einen Strom salziger, jodhaltiger Seeluft und ein regelmäßiges Schwanken von mäßigem Umfang – so schwankt ein Fahrzeug nur an der Oberfläche. Ned erinnert sich an das zischende Brausen beim Abraham Lincoln: Es war das Atmen des Fahrzeugs. Das Luftloch über der Tür findet Arronax erst danach; es zeigt nur, wo die Luft hereinkommt, nicht wie sie erneuert wird.',
 6: 'Arronax’ Haltung (Kap. 9): Wie lange man sie festhält, weiß er so wenig wie Ned; er vermutet, dass sie ein wichtiges Geheimnis kennen. Aus einem Kerker zu Lande zu entkommen ist schwierig, aus einem unterseeischen hält er es für unausführbar. Er rät, die Umstände abzuwarten: Handeln könne man nur mit List, und Zorn schaffe keine günstige Gelegenheit.',
 7: 'So antwortet Arronax dem Kommandanten (Kap. 10): Er stört ihn ohne es zu wollen. Der Abraham Lincoln glaubte, ein Seeungeheuer zu jagen, von dem der Ozean befreit werden müsse. Auf den Vorwurf, die Fregatte hätte ebenso ein Boot beschossen, bleibt er die Antwort schuldig, denn Farragut hätte es getan. Die Gefangenen einfach auf dem Meer zurückzulassen, nennt er die Berechtigung eines Wilden, nicht eines zivilisierten Menschen. Eine Freiheit, wie sie jeder Gefangene in seinem Kerker hat, kann ihm nicht genügen.'}
for nr, extra in S.items():
    d = D[nr]
    webp = os.path.join(APP, 'bilder', 'kap02', BILD[nr] + '.webp')
    bild = f'bilder/kap02/{BILD[nr]}.' + ('webp' if os.path.exists(webp) else 'svg')
    lv = dict(id=f'k02_l{nr:02d}', kapitel=2, kapitelTitel='Gefangen im Nautilus', level=nr,
              titel=re.sub(r'\s*\(Kap\..*\)$', '', d['titel']), buch=BUCH[nr], bild=bild,
              szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
    if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
    lb = loesungsbild(2, nr)
    if lb: lv['bildLoesung'] = lb
    lv['schritte'][0]['notiz'] = WISSEN[nr]  # Kern zeigt 'notiz' in Szene und beim Nachlesen (📜)
    if nr == 7: lv['belohnung']['titel'] = 'Passagier des Nautilus'
    json.dump(lv, open(os.path.join(ZIEL, lv['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(lv['id'], lv['titel'], bild)
