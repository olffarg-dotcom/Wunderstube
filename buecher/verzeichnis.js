/* Alle Werke im Bücherregal. Ein Werk gilt als spielbar, wenn sein Paket (buecher/<paket>/buch.js) geladen ist;
   die übrigen erscheinen als „in Vorbereitung“. Ein Paket kann mehrere Werke enthalten (buch.json „werke“).
   Neues Buch: Eintrag hier + Ordner + Skript-Zeile in index.html (buch.js) – sonst keine Programmänderung.
   autorId: gemeinsames Kabinett aller Werke eines Autors. */
Buecher.verzeichnis([
  { id: 'nautilus1', titel: 'Zwanzigtausend Meilen unter dem Meer · Teil I', autor: 'Jules Verne', autorId: 'verne' },
  { id: 'nautilus2', titel: 'Zwanzigtausend Meilen unter dem Meer · Teil II', autor: 'Jules Verne', autorId: 'verne' },
  { id: 'goldkaefer', titel: 'Der Goldkäfer', autor: 'Edgar Allan Poe', autorId: 'poe' },
  { id: 'brief', titel: 'Der entwendete Brief', autor: 'Edgar Allan Poe', autorId: 'poe' },
  { id: 'maelstroem', titel: 'Hinab in den Maelström', autor: 'Edgar Allan Poe', autorId: 'poe' },
  { id: 'schatzinsel', titel: 'Die Schatzinsel', autor: 'Robert Louis Stevenson', autorId: 'stevenson' },
  { id: 'silbersee', titel: 'Der Schatz im Silbersee', autor: 'Karl May', autorId: 'may' },
  { id: 'zeitmaschine', titel: 'Die Zeitmaschine', autor: 'H. G. Wells', autorId: 'wells' },
  { id: 'tom-sawyer', titel: 'Tom Sawyers Abenteuer', autor: 'Mark Twain', autorId: 'twain' },
  { id: 'robinson', titel: 'Robinson Crusoe', autor: 'Daniel Defoe', autorId: 'defoe' },
  { id: 'jane-eyre', titel: 'Jane Eyre', autor: 'Charlotte Brontë', autorId: 'bronte' },
  { id: 'stolz-und-vorurteil', titel: 'Stolz und Vorurteil', autor: 'Jane Austen', autorId: 'austen' },
  { id: 'auf-zwei-planeten', titel: 'Auf zwei Planeten', autor: 'Kurd Laßwitz', autorId: 'lasswitz' },
  { id: 'blindsicht', titel: 'Blindsicht', autor: 'Peter Watts', autorId: 'watts' },
  { id: 'sherlock-holmes', titel: 'Sherlock Holmes', autor: 'Arthur Conan Doyle', autorId: 'doyle' },
  { id: 'seewolf', titel: 'Der Seewolf', autor: 'Jack London', autorId: 'london' },
  { id: 'alice', titel: 'Alice im Wunderland', autor: 'Lewis Carroll', autorId: 'carroll' },
  { id: 'sturmhoehe', titel: 'Sturmhöhe', autor: 'Emily Brontë', autorId: 'ebronte' },
  { id: 'hund-der-baskervilles', titel: 'Der Hund der Baskervilles', autor: 'Arthur Conan Doyle', autorId: 'doyle' },
  { id: 'dracula', titel: 'Dracula', autor: 'Bram Stoker', autorId: 'stoker' },
  { id: 'frankenstein', titel: 'Frankenstein', autor: 'Mary Shelley', autorId: 'mshelley' },
  { id: 'sinn-und-sinnlichkeit', titel: 'Sinn und Sinnlichkeit', autor: 'Jane Austen', autorId: 'austen' },
  { id: 'cthulhu', titel: 'Der Ruf des Cthulhu', autor: 'H. P. Lovecraft', autorId: 'lovecraft' },
  { id: 'farbe', titel: 'Die Farbe aus dem All', autor: 'H. P. Lovecraft', autorId: 'lovecraft' },
  { id: 'dunwich', titel: 'Das Grauen von Dunwich', autor: 'H. P. Lovecraft', autorId: 'lovecraft' },
  { id: 'innsmouth', titel: 'Schatten über Innsmouth', autor: 'H. P. Lovecraft', autorId: 'lovecraft' }
]);
