# Das Lese-Raumschiff

Ein Lernspiel im Browser für die 5. Klasse. Die Kinder sind neue Crew-Mitglieder auf dem Lese-Raumschiff und fliegen mit dem Roboter LEO zu fünf Himmelskörpern. Auf jeder Station lernen sie einen Schritt der 5-Schritt-Lesemethode für Sachtexte. Am Ende gibt es eine Urkunde als Lese-Astronautin oder Lese-Astronaut.

| Kapitel | Himmelskörper | Leseschritt | Was die Kinder tun |
|---|---|---|---|
| 1 | Merkur | Text überfliegen | Mission „Die Krater-Station“, Scan-Modus (20 Sekunden, nur Überschrift und erste Sätze lesbar), „Worum geht es?“ |
| 2 | Venus | Fragen an den Text stellen | Mission „Das Wolkenlabor“, W-Fragen sortieren, eigene Frage bauen |
| 3 | Uranus | Gründlich lesen, Wörter klären | Mission „Die schiefe Station“, drei schwierige Wörter aus dem Zusammenhang klären |
| 4 | Neptun | Schlüsselwörter markieren, Zwischenüberschriften finden | Mission „Sturm im Hangar“, höchstens drei Wörter pro Absatz markieren, Überschriften zuordnen |
| 5 | Pluto | Zusammenfassen | Mission „Das Herz aus Eis“, beste Zusammenfassung wählen, falsche Sätze finden |

Jede Station beginnt mit einer kleinen Mission zum Erkunden: Die Kinder tippen Dinge im Bild an, sehen sie sich an, nehmen Gegenstände in ihren Rucksack, benutzen sie und sprechen mit Figuren. Danach folgen die Übungen und ein Treibstoff-Check mit 4 Fragen. Ab 3 richtigen Antworten startet die Rakete zum nächsten Planeten.

## Welche Dateien gehören auf GitHub?

**Hochladen (Pflicht):**

* `index.html`
* `data.js`

Beide Dateien müssen im selben Ordner liegen, sonst startet das Spiel nicht.

**Darf mit hoch, muss aber nicht:** `README.md` (diese Anleitung). GitHub zeigt sie dann auf der Startseite des Repositorys an.

**Nicht hochladen:**

* den Ordner `tests/` (automatische Tests, nur für die Entwicklung)
* `PLAN.md`, `PRUEFPROTOKOLL.md`, `ENTSCHEIDUNGEN.md`, `FAKTEN.md` (Arbeits- und Protokolldateien)
* `.gitignore` und den versteckten Ordner `.git`, falls Sie sie sehen

## Schritt für Schritt: Veröffentlichen mit GitHub Pages

1. **Konto anlegen:** Auf [github.com](https://github.com) ein kostenloses Konto anlegen (oder anmelden).
2. **Repository anlegen:** Oben rechts auf **+** und dann auf **New repository** klicken.
   * Bei **Repository name** einen Namen eintragen, zum Beispiel `lese-raumschiff`. Der Name taucht später im Link auf.
   * **Public** auswählen. Mit einem kostenlosen Konto funktioniert GitHub Pages nur bei öffentlichen Repositorys. Das ist unproblematisch, weil im Spiel keine persönlichen Daten stehen.
   * Unten auf **Create repository** klicken.
3. **Dateien hochladen:** Auf der Seite des neuen, leeren Repositorys auf den Link **uploading an existing file** klicken. (Bei einem Repository mit Inhalt: **Add file** und dann **Upload files**.)
   * `index.html` und `data.js` in das Feld ziehen oder über **choose your files** auswählen.
   * Unten auf **Commit changes** klicken.
4. **GitHub Pages einschalten:** Im Repository oben auf **Settings** klicken, links im Menü auf **Pages**.
   * Unter **Build and deployment** bei **Source** die Einstellung **Deploy from a branch** wählen.
   * Bei **Branch** den Branch `main` und den Ordner `/ (root)` auswählen.
   * Auf **Save** klicken.
5. **Warten:** Nach ein bis zwei Minuten die Seite neu laden. Oben steht dann: „Your site is live at …“. Der Link sieht so aus: `https://IHR-BENUTZERNAME.github.io/lese-raumschiff/`
6. **Link prüfen:** Den Link öffnen, ein Testprofil anlegen und das erste Kapitel anspielen. Am besten auch auf einem Handy oder Tablet ausprobieren. Danach das Testprofil wieder löschen.

**Später etwas ändern:** Die geänderte Datei einfach noch einmal über **Add file** und **Upload files** hochladen. Eine Datei mit gleichem Namen wird ersetzt. Nach ein bis zwei Minuten ist die neue Fassung online. Falls noch die alte Fassung erscheint, die Seite im Browser neu laden.

## Link in itslearning einbinden

1. Im itslearning-Kurs zu den **Ressourcen** (oder in den gewünschten Plan oder Ordner) gehen.
2. Über **Hinzufügen** (je nach Version auch **Element hinzufügen** oder **Neu**) einen **Link** beziehungsweise **Weblink** anlegen.
3. Den GitHub-Pages-Link einfügen und einen Titel vergeben, zum Beispiel „Das Lese-Raumschiff“.
4. Wenn es die Option gibt: **in neuem Fenster öffnen** auswählen.

Bitte das Spiel nicht als eingebetteten Rahmen (iframe) in eine itslearning-Seite einbauen. Viele Browser, vor allem Safari auf iPad und iPhone, erlauben eingebetteten Seiten kein dauerhaftes Speichern. Das Spiel funktioniert dann zwar, der Fortschritt hält aber nur über den Speichercode.

## QR-Code erstellen

So kommen die Kinder mit Tablet oder Handy schnell auf die Seite:

* **Chrome oder Edge am Computer:** Die Spielseite öffnen, mit der rechten Maustaste auf eine freie Stelle klicken und **QR-Code für diese Seite erstellen** wählen (in Chrome auch über das Teilen-Symbol in der Adresszeile). Den QR-Code herunterladen.
* Den QR-Code ausdrucken, ins Arbeitsblatt kopieren oder am Beamer zeigen.
* Online-Generatoren funktionieren auch. Der Link enthält keine persönlichen Daten.

## So funktioniert der Speichercode (bitte lesen)

Das Spiel speichert den Fortschritt im Browser des Geräts. Das ist bequem, aber nicht sicher genug: Kinder wechseln Geräte, teilen sich Tablets, und Safari auf iPhone und iPad löscht gespeicherte Daten einer Webseite, wenn sie einige Tage nicht besucht wurde. Deshalb gibt es den **Speichercode**.

* Nach jedem geschafften Kapitel zeigt LEO einen Code, zum Beispiel `VENUS-4K7`. Der Planet ist der zuletzt geschaffte Himmelskörper: `MERKUR` heißt Kapitel 1 geschafft, `PLUTO` heißt alles geschafft.
* **Die Kinder schreiben den Code ins Heft.** Am besten immer an dieselbe Stelle, zum Beispiel auf die letzte Seite, mit Datum. Den aktuellen Code kann man auf der Sternenkarte über **Mein Speichercode** jederzeit noch einmal anzeigen lassen.
* **Weiterspielen auf einem anderen Gerät:** Auf der Startseite **Ich habe einen Speichercode** antippen, den Code eingeben und den Vornamen eintragen. Der Name steckt nicht im Code.
* Groß- oder Kleinschreibung, Leerzeichen und Bindestrich sind egal. Im Code kommen nie 0, O, 1, I oder L vor, damit nichts verwechselt wird.
* Ein falsch abgeschriebenes Zeichen erkennt das Spiel und bittet freundlich darum, noch einmal ins Heft zu schauen. Einen Code für ein späteres Kapitel kann man sich nicht einfach ausdenken.
* **Kontrolle durch Sie:** Im Bereich für Lehrkräfte einen Code eingeben. Das Spiel zeigt, ob er gültig ist und welche Kapitel bestanden sind.
* Grenzen: Ein Kind kann den Code eines anderen Kindes abschreiben. Ohne Server lässt sich das nicht verhindern.

**Mehrere Kinder an einem Gerät:** Auf der Startseite kann jedes Kind ein eigenes Profil anlegen und auswählen. Gibt es einen Namen schon, schlägt das Spiel vor, den ersten Buchstaben des Nachnamens anzuhängen (zum Beispiel „Mia K.“). Profile lassen sich über **Löschen** nach einer Sicherheitsabfrage entfernen.

## Bereich für Lehrkräfte

Unten auf der Startseite steht der unauffällige Link **Für Lehrkräfte**. Der Code lautet **LEHRER**. Das ist nur ein Schutz gegen versehentliches Öffnen durch Kinder, kein echter Passwortschutz.

Dort finden Sie:

* eine kurze Erklärung und die Übersicht, welches Kapitel welchen Leseschritt trainiert,
* **Speichercode prüfen:** zeigt, ob ein Code gültig ist und welche Kapitel bestanden sind,
* **Alle Kapitel freischalten** für ein Profil, zum Beispiel zum Vorführen am Beamer (zählt nicht als bestanden, die Freischaltung lässt sich wieder aufheben),
* **Alle Profile auf diesem Gerät zurücksetzen**, zum Beispiel für geteilte Tablets am Schuljahresende.

## Datenschutz

* Das Spiel schickt keine Daten weg. Es gibt keine Anmeldung, keine Cookies, kein Tracking und keine Werbung. Schriften und Grafiken werden nicht von fremden Servern geladen. Eine eingebaute Sicherheitsregel (Content-Security-Policy) verbietet der Seite technisch jede Verbindung nach außen.
* Profile mit Vornamen und Fortschritt liegen nur im Browser des jeweiligen Geräts.
* Bitte lassen Sie die Kinder nur ihren Vornamen eingeben.
* Hinweis zum Hosting: Wie jeder Webserver speichert auch GitHub (GitHub Inc., USA) beim Aufruf der Seite technisch bedingt Verbindungsdaten wie die IP-Adresse. Bitte klären Sie mit der oder dem Datenschutzbeauftragten Ihrer Schule, ob GitHub Pages genutzt werden darf. Da das Spiel nur aus zwei Dateien besteht, kann es auch auf jedem anderen Webspace liegen, zum Beispiel auf einem Schulserver.

## Inhalte anpassen

Alle Sachtexte, Übungen, Missionen und Fragen stehen in `data.js`. Sie können die Datei mit einem einfachen Texteditor öffnen. Beim Ändern bitte die Anführungszeichen und Kommas stehen lassen. Bei jeder Check-Frage ist genau eine Antwort mit `ok: true` markiert. `para` gibt an, in welchem Absatz die Antwort steht (`0` heißt: Frage zum Leseschritt).

Alle Zahlen und Fakten der Sachtexte stehen zum Prüfen in `FAKTEN.md`.

## Automatische Tests (für Technikinteressierte)

Im Ordner `tests/` liegen Playwright-Tests, die das Spiel wie ein Kind durchspielen (Chromium und WebKit). Voraussetzung ist Node.js ab Version 18.

```powershell
cd tests
npm install
npx playwright install chromium webkit
npm test
```
