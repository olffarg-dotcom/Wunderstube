/* Android-Zurück (Taste oder Wischgeste): eine Ebene zurück statt die App zu schließen.
   Ein Platzhalter-Eintrag im Browserverlauf fängt „Zurück“ ab; dann wird der Zurück-Knopf des aktuellen Schirms gedrückt
   (bzw. ein offener Dialog über „Abbrechen“/„Schließen“ geschlossen). Auf der Startseite schließt erst das zweite Zurück die App. */
(function () {
  const ZURUECK = ['Zurück', 'Zur Startseite', 'Zur Übersicht', 'Zur Buchseite', 'Zur Bibliothek', 'Zur Wunderstube', 'Zum Levelpfad', 'Hörbuch schließen'];
  const SCHLIESSEN = /^(Abbrechen|Schließen|Fortsetzen|Zurück zum Rätsel)$/;
  let scharf = false;
  function scharfMachen() { if (!scharf) { history.pushState({ wunderstube: true }, ''); scharf = true; } }
  function zurueck() {
    const dialog = [...document.querySelectorAll('#spiel .overlay')].pop();
    if (dialog) { // Dialog: nur schließen, wenn er einen Knopf dafür hat (sonst Zurück ignorieren, z. B. Level-Ende)
      const k = [...dialog.querySelectorAll('button')].find(b => SCHLIESSEN.test(b.textContent.trim()) || ZURUECK.includes(b.getAttribute('aria-label')));
      if (k) k.click();
      return true;
    }
    const k = [...document.querySelectorAll('#spiel button[aria-label]')].find(b => ZURUECK.includes(b.getAttribute('aria-label')));
    if (k) { k.click(); return true; }
    // Mitten in einer Aufgabe: Pause öffnen (dort geht es zur Szene, zur Übersicht oder weiter)
    const pause = document.querySelector('#spiel .leiste button[aria-label="Pause"]');
    if (pause) { pause.click(); return true; }
    return false; // Startseite
  }
  window.addEventListener('popstate', () => {
    scharf = false;
    if (zurueck()) scharfMachen();
    else if (window.Spiel) Spiel.meldung('Zum Beenden noch einmal zurück', 2000);
  });
  // Erst nach der ersten Berührung scharf machen (Chrome verlangt eine Nutzeraktion), danach bei jeder Aktion erneuern.
  document.addEventListener('pointerdown', scharfMachen, true);
})();
