/* Kurzporträts der Autoren (Buchseite „Über den Autor“ und Kabinett). Florian 21.12.2026: grobe Daten und Anekdoten,
   die den Leser näher an den Autor bringen. Nur belegte Angaben; Legenden und Selbstaussagen sind als solche benannt.
   Neuer Autor: hier eintragen (Schlüssel = autorId aus buch.json). */
window.AUTOREN = {
  verne: {
    name: 'Jules Verne', leben: '1828 in Nantes – 1905 in Amiens',
    punkte: [
      'Er wuchs in der Hafenstadt Nantes auf. Eine Familienlegende erzählt, er habe als Junge auf einem Segelschiff nach Indien anheuern wollen und sei vom Vater im letzten Moment zurückgeholt worden. Ob das wirklich so war, ist nicht belegt.',
      'Er sollte wie sein Vater Anwalt werden und studierte in Paris Jura, schrieb aber viel lieber Theaterstücke.',
      'Mit dem Verleger Pierre-Jules Hetzel begann er die Reihe der „Außergewöhnlichen Reisen“: über 60 Romane, darunter „Reise zum Mittelpunkt der Erde“ und „In 80 Tagen um die Welt“.',
      'Er liebte das Meer und besaß eigene Segeljachten, die größte hieß „Saint-Michel III“.',
      '1886 schoss ihm sein verwirrter Neffe Gaston ins Bein. Verne hinkte danach bis an sein Lebensende.',
      'Er gehört bis heute zu den meistübersetzten Schriftstellern der Welt.'
    ]
  },
  poe: {
    name: 'Edgar Allan Poe', leben: '1809 in Boston – 1849 in Baltimore',
    punkte: [
      'Seine Eltern waren Schauspieler und starben früh. Er wuchs bei dem Kaufmann John Allan in Richmond auf, der ihn aber nie adoptierte – zwischen beiden gab es immer wieder Streit ums Geld.',
      'Von der Militärakademie West Point wurde er 1831 entlassen.',
      'Er liebte Geheimschriften: In einer Zeitschrift forderte er die Leser auf, ihm verschlüsselte Texte zu schicken, und löste sie. „Der Goldkäfer“ gewann 1843 ein Preisausschreiben über 100 Dollar.',
      'Mit „Der Doppelmord in der Rue Morgue“ (1841) gilt er als Erfinder der Detektivgeschichte; sein Detektiv Dupin war ein Vorbild für Sherlock Holmes.',
      'Berühmt wurde er 1845 mit dem Gedicht „Der Rabe“, arm blieb er trotzdem. Er starb mit 40 Jahren in Baltimore – wie genau, ist bis heute ungeklärt.'
    ]
  },
  stevenson: {
    name: 'Robert Louis Stevenson', leben: '1850 in Edinburgh – 1894 auf Samoa',
    punkte: [
      'Er stammte aus einer Familie berühmter Leuchtturmbauer und sollte selbst Ingenieur werden, studierte dann Jura – und wurde Schriftsteller. Seine Lunge war schwach, er war oft krank.',
      '„Die Schatzinsel“ begann 1881 mit einer Landkarte, die er an einem Regentag in Schottland zusammen mit seinem Stiefsohn Lloyd malte.',
      'Die Geschichte erschien zuerst in Fortsetzungen in einer Jugendzeitschrift, unter dem ausgedachten Namen „Captain George North“.',
      'Von ihm stammt auch „Der seltsame Fall des Dr. Jekyll und Mr. Hyde“ (1886).',
      'Seine letzten Jahre lebte er auf Samoa in der Südsee. Die Menschen dort nannten ihn „Tusitala“ – Geschichtenerzähler.'
    ]
  },
  may: {
    name: 'Karl May', leben: '1842 in Ernstthal (Sachsen) – 1912 in Radebeul',
    punkte: [
      'Er stammte aus einer armen Weberfamilie. Nach eigener Erzählung war er als kleines Kind mehrere Jahre blind.',
      'Er wurde Lehrer, verlor die Stelle und saß wegen Betrügereien und Diebstählen mehrere Jahre im Gefängnis. Dort las er viel.',
      'Seine Reiseerzählungen schrieb er in der Ich-Form und behauptete später, selbst Old Shatterhand und Kara Ben Nemsi zu sein.',
      'Den Wilden Westen hat er nie gesehen: Nach Amerika reiste er erst 1908, lange nach seinen Wildwest-Romanen, und kam nur in den Osten, etwa zu den Niagarafällen.',
      '„Der Schatz im Silbersee“ erschien 1890/91 in Fortsetzungen in der Jugendzeitschrift „Der gute Kamerad“.',
      'Er gehört bis heute zu den meistgelesenen deutschen Schriftstellern.'
    ]
  },
  wells: {
    name: 'H. G. Wells', leben: '1866 in Bromley (bei London) – 1946 in London',
    punkte: [
      'Sein Vater hatte einen kleinen Laden und spielte Kricket, seine Mutter wurde Haushälterin auf dem Landsitz Uppark. Dort durfte der Junge in der großen Bibliothek lesen.',
      'Als Lehrling bei einem Tuchhändler war er unglücklich. Mit einem Stipendium studierte er dann Biologie bei Thomas Henry Huxley, einem berühmten Verteidiger Darwins.',
      '„Die Zeitmaschine“ (1895) war sein erster Roman und machte ihn mit einem Schlag bekannt.',
      'Danach folgten „Der Unsichtbare“ und „Der Krieg der Welten“. Als Orson Welles diesen 1938 als Hörspiel sendete, soll es Panik gegeben haben – wie groß sie wirklich war, ist umstritten.',
      'Er schrieb sogar Spielregeln: „Little Wars“ (1913) ist eines der ersten Bücher über Kriegsspiele mit Zinnsoldaten.',
      'In einem Roman von 1914 sprach er schon von „Atombomben“ – Jahrzehnte bevor es sie gab.'
    ]
  },
  lovecraft: {
    name: 'H. P. Lovecraft', leben: '1890 in Providence – 1937 in Providence (USA)',
    punkte: [
      'Sein Vater kam in eine Nervenheilanstalt, als Howard drei Jahre alt war. Er wuchs bei Mutter, Tanten und dem Großvater auf, in dessen großer Bibliothek er schon als Kind Schauergeschichten und Astronomiebücher las.',
      'Er war oft krank und verließ die Schule ohne Abschluss.',
      'Seine Geschichten erschienen fast nur in billigen Groschenmagazinen wie „Weird Tales“. Er starb mit 46 Jahren arm und fast unbekannt.',
      'Er schrieb unzählige Briefe – Schätzungen gehen in die Zehntausende.',
      'Berühmt wurde er erst nach seinem Tod: Zwei Freunde gründeten 1939 einen eigenen Verlag, um seine Geschichten als Bücher herauszubringen.',
      'Von ihm stammt das Meeresungeheuer Cthulhu, das heute in Filmen, Spielen und Büchern auftaucht.'
    ]
  },
  twain: {
    name: 'Mark Twain', leben: '1835 in Florida (Missouri) – 1910 in Redding (Connecticut)',
    punkte: [
      'Eigentlich hieß er Samuel Langhorne Clemens. Als er vier war, zog die Familie nach Hannibal am Mississippi. Das Städtchen wurde zum Vorbild für St. Petersburg in „Tom Sawyer“.',
      'Als er elf war, starb sein Vater. Bald darauf ging er von der Schule ab und lernte in einer Druckerei.',
      '1859 bekam er sein Patent als Lotse auf Mississippi-Dampfern. „Mark Twain“ war ein Ruf der Flussschiffer: zwei Faden, also etwa dreieinhalb Meter Wasser – tief genug zum Fahren.',
      'Huckleberry Finn hatte ein echtes Vorbild: Tom Blankenship, einen armen Jungen aus Hannibal.',
      'Er war auch Erfinder. Sein Sammelalbum mit selbstklebenden Seiten verkaufte sich gut. An einer Setzmaschine verlor er dagegen ein Vermögen. 1894 war er bankrott, ging auf Vortragsreise um die Welt und zahlte am Ende alle Schulden zurück.',
      'Als er geboren wurde, war der Halleysche Komet zu sehen. Er sagte voraus, er werde mit ihm auch wieder gehen – und starb 1910, einen Tag nachdem der Komet der Sonne am nächsten war.'
    ]
  },
  defoe: {
    name: 'Daniel Defoe', leben: 'um 1660 in London – 1731 in London',
    punkte: [
      'Eigentlich hieß er Daniel Foe. Das vornehme „De“ setzte er erst später vor seinen Namen.',
      'Als Kind erlebte er in London die Große Pest von 1665 und das große Feuer von 1666.',
      'Er war Kaufmann, handelte unter anderem mit Strümpfen und Wein und ging 1692 mit hohen Schulden bankrott.',
      'Wegen einer spöttischen Schrift musste er 1703 drei Tage am Pranger stehen und kam ins Gefängnis. Es heißt, die Menge habe ihn mit Blumen statt mit Abfall beworfen.',
      'Danach arbeitete er heimlich als Agent für die Regierung und schrieb fast allein eine eigene Zeitung.',
      '„Robinson Crusoe“ erschien 1719, als er schon fast 60 war. Sein Name stand nicht auf dem Buch: Dort hieß es, Robinson habe alles selbst geschrieben. Es wurde sofort ein Erfolg.'
    ]
  },
  doyle: {
    name: 'Arthur Conan Doyle', leben: '1859 in Edinburgh – 1930 in Crowborough',
    punkte: [
      'Er war Arzt. Weil in seine Praxis nur wenige Kranke kamen, schrieb er in den langen Pausen Geschichten.',
      'Das Vorbild für Sherlock Holmes war sein Lehrer Joseph Bell. Der erkannte an Kleinigkeiten, woher ein Mensch kam und was er arbeitete.',
      'Die erste Geschichte mit Holmes erschien 1887. Doyle bekam dafür 25 Pfund.',
      '1893 ließ er Holmes sterben, weil er lieber andere Bücher schreiben wollte. Die Leser waren so traurig und wütend, dass er ihn zurückholte.',
      'Insgesamt gibt es vier Romane und 56 kurze Geschichten mit Sherlock Holmes.'
    ]
  },
  london: {
    name: 'Jack London', leben: '1876 in San Francisco – 1916 in Glen Ellen (Kalifornien)',
    punkte: [
      'Er wuchs arm auf und musste schon als Junge in einer Fabrik arbeiten.',
      'Mit 17 fuhr er als Matrose auf einem Robbenschoner bis vor Japan. Daraus wurde später „Der Seewolf“.',
      '1897 suchte er in Kanada nach Gold. Gold fand er kaum, aber viele Geschichten.',
      'Lange schickten ihm die Zeitungen seine Texte zurück. Berühmt wurde er 1903 mit „Ruf der Wildnis“.',
      'Er ließ sich ein eigenes Segelschiff bauen, die Snark, und fuhr damit durch die Südsee.'
    ]
  },
  carroll: {
    name: 'Lewis Carroll', leben: '1832 in Daresbury (England) – 1898 in Guildford',
    punkte: [
      'Er hieß eigentlich Charles Lutwidge Dodgson und unterrichtete in Oxford Mathematik.',
      'Die Geschichte von Alice erfand er 1862 auf einer Bootsfahrt für drei Schwestern. Eine von ihnen hieß Alice.',
      '„Alice im Wunderland“ erschien 1865. Sechs Jahre später folgte „Alice hinter den Spiegeln“.',
      'Er war einer der besten Fotografen seiner Zeit.',
      'Er liebte Rätsel und erfand selbst viele, auch Wortspiele, bei denen man Buchstabe für Buchstabe ein Wort in ein anderes verwandelt.'
    ]
  },
  ebronte: {
    name: 'Emily Brontë', leben: '1818 in Thornton (England) – 1848 in Haworth',
    punkte: [
      'Sie wuchs in einem Pfarrhaus am Rand des Hochmoors auf und war am liebsten draußen.',
      'Mit ihren Geschwistern Charlotte, Anne und Branwell erfand sie als Kind ganze Länder mit eigenen Helden.',
      '„Wuthering Heights“ (Sturmhöhe) erschien 1847 unter dem Männernamen Ellis Bell. Es ist ihr einziger Roman.',
      'Ihre Schwester Charlotte schrieb „Jane Eyre“.',
      'Sie schrieb auch Gedichte. Heute zählen sie zu den schönsten in englischer Sprache.'
    ]
  },
  stoker: {
    name: 'Bram Stoker', leben: '1847 in Clontarf bei Dublin – 1912 in London',
    punkte: [
      'Als kleines Kind war er lange krank und lag viel im Bett. Seine Mutter kannte viele unheimliche Geschichten aus Irland.',
      'Er leitete viele Jahre lang das Lyceum-Theater in London für den berühmten Schauspieler Henry Irving.',
      '„Dracula“ erschien 1897. In Transsilvanien war er nie, er las darüber in Büchern.',
      'Ferien in der Hafenstadt Whitby brachten ihn auf die Idee mit dem gestrandeten Schiff.',
      'Weltberühmt wurde sein Graf erst nach seinem Tod, durch Theater und Kino.'
    ]
  },
  mshelley: {
    name: 'Mary Shelley', leben: '1797 in London – 1851 in London',
    punkte: [
      'Ihre Mutter Mary Wollstonecraft schrieb eines der ersten Bücher über die Rechte der Frauen.',
      '1816 war sie mit Freunden am Genfer See. Es regnete wochenlang, und alle dachten sich Gruselgeschichten aus. Mary war achtzehn.',
      'So entstand „Frankenstein“. Das Buch erschien 1818, zuerst ohne ihren Namen.',
      '1831 überarbeitete sie es noch einmal. Diese Fassung ist die Grundlage für das Spiel.',
      'Viele nennen sie die Mutter der Science-Fiction.'
    ]
  },
  lasswitz: {
    name: 'Kurd Laßwitz', leben: '1848 in Breslau – 1910 in Gotha',
    punkte: [
      'Er war Lehrer für Mathematik und Physik an einem Gymnasium in Gotha. Dort unterrichtete er mehr als dreißig Jahre lang.',
      'Er gilt als Begründer der deutschen Science-Fiction. Schon 1871 erschien eine Zukunftsgeschichte von ihm.',
      'Einer seiner Schüler war Hans Dominik. Der schrieb später selbst berühmte Zukunftsromane.',
      '„Auf zwei Planeten“ erschien 1897 und wurde in viele Sprachen übersetzt.',
      'Seit 1980 gibt es einen Preis mit seinem Namen. Ihn bekommen die besten deutschen Science-Fiction-Geschichten.'
    ]
  },
  bronte: {
    name: 'Charlotte Brontë', leben: '1816 in Thornton (England) – 1855 in Haworth',
    punkte: [
      'Sie wuchs in einem Pfarrhaus am Rand des Moors auf. Ihre Schwestern Emily und Anne schrieben auch berühmte Romane.',
      'Als Kinder erfanden die Geschwister eigene Königreiche und schrieben darüber winzige Büchlein in kleinster Schrift.',
      'Mit acht Jahren kam sie auf eine strenge Schule für Pfarrerstöchter. Zwei ihrer Schwestern wurden dort krank und starben. Diese Schule war das Vorbild für Lowood.',
      'Sie arbeitete als Lehrerin und als Gouvernante in fremden Häusern, so wie Jane.',
      '„Jane Eyre“ erschien 1847 unter dem Namen „Currer Bell“, damit niemand merkte, dass eine Frau das Buch geschrieben hatte. Es wurde sofort ein Erfolg.'
    ]
  },
  austen: {
    name: 'Jane Austen', leben: '1775 in Steventon – 1817 in Winchester',
    punkte: [
      'Sie war die Tochter eines Pfarrers und wuchs mit sechs Brüdern und ihrer Schwester Cassandra auf dem Land in Südengland auf.',
      'Die erste Fassung von „Stolz und Vorurteil“ hieß „Erste Eindrücke“. Ihr Vater bot 1797 einem Verleger einen Roman von ihr an. Der schickte den Brief ungelesen zurück, mit dem Vermerk: abgelehnt.',
      'Erst 1813 erschien das Buch. Sie verkaufte alle Rechte daran für 110 Pfund.',
      'Ihr Name stand zu ihren Lebzeiten auf keinem ihrer Bücher. Auf dem ersten hieß es nur: „Von einer Dame“.',
      '1802 nahm sie einen Heiratsantrag an und sagte am nächsten Morgen wieder ab. Sie blieb unverheiratet.',
      'Seit 2017 ist sie auf der englischen Zehn-Pfund-Note zu sehen.'
    ]
  },
  watts: {
    name: 'Peter Watts', leben: 'geboren 1958 in Kanada',
    punkte: [
      'Er ist Biologe und hat über Robben geforscht. Seine Doktorarbeit handelt davon, wann Seehunde an Land gehen.',
      '„Blindsight“ erschien 2006 und war 2007 für den Hugo Award nominiert, einen der wichtigsten Preise für Science-Fiction.',
      'Er stellte den Roman unter einer freien Lizenz kostenlos ins Netz. Er selbst sagt, das habe seine Laufbahn gerettet.',
      '2010 gewann er den Hugo Award für eine längere Erzählung.'
    ]
  }
};
