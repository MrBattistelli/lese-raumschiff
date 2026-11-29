# Prüfprotokoll

## Zusammenfassung für Sie

**Was ist fertig?**
Das komplette Spiel „Das Lese-Raumschiff“: Profilauswahl, Intro mit LEO, Sternenkarte mit Route, fünf Kapitel (Merkur bis Pluto) mit je einer Point-and-Click-Mission, den Übungen zum jeweiligen Leseschritt und einem Treibstoff-Check (Fragenpool mit 8 Fragen pro Kapitel), Speichercode nach jedem Kapitel, mehrere Profile pro Gerät, Urkunde mit Druckansicht und der Bereich für Lehrkräfte (Code `LEHRER`). Dazu `README.md` mit der Anleitung für GitHub Pages, itslearning und QR-Code, `FAKTEN.md`, `ENTSCHEIDUNGEN.md` und dieses Protokoll. Alles ist in Git committet.

**Welche Tests laufen?**
29 automatische Tests, jeweils in Chromium (Chrome, Edge, Android) und WebKit (die Technik von Safari auf iPhone und iPad), zusammen 58 Testläufe. Das Testskript spielt wie ein Kind mit Klicks und Tippen. Geprüft werden alle 15 geforderten Punkte, zum Beispiel: alle fünf Kapitel komplett durchspielen, jeden Check absichtlich nicht bestehen, jeden Speichercode in einem frischen Browser einlösen, blockierter Speicher, zwei Profile, Lehrkraft-Bereich, Layout in fünf Bildschirmgrößen mit Screenshots. Dazu Zusatztests für Missionen, Scan-Modus, Fehlerrückmeldungen, Textlänge, Gedankenstriche und das Code-Schema (alle 120 möglichen Codes). Letzter Stand: siehe Durchlauf 4 unten.

**Was konnte nicht getestet werden?**

* Echte Geräte: iPhone, iPad, Android-Handy, Schul-Laptop, Beamer. WebKit unter Windows kommt Safari sehr nahe, ist aber nicht identisch. Bitte einmal auf einem echten iPad und einem Handy ausprobieren.
* Ältere iPads mit iOS unter 15 (das Spiel ist dafür vorbereitet, aber nicht getestet).
* Bedienung mit dem Finger: Die Tests klicken mit Touch-Unterstützung, echte Fingergesten nicht.
* Bildschirmleser (VoiceOver, TalkBack).
* Ausdruck auf Papier: geprüft ist nur die Druckansicht im Browser.
* GitHub Pages selbst, die Einbindung in itslearning und das automatische Löschen durch Safari nach einigen Tagen.

**Welche Fakten sollten Sie vor dem Einsatz prüfen?**
In `FAKTEN.md` sind alle Zahlen aufgelistet. Mit „bitte prüfen“ markiert sind vor allem Vereinfachungen: Merkur „nur ein bisschen größer als unser Mond“, die Erklärung der Venus-Hitze, die Erklärung „Eisriese“ beim Uranus, die Farbe des Neptun („blau, ähnlich wie der Uranus“) und New Horizons „etwa so groß wie ein großes Klavier“.

**Welche Dateien kommen auf GitHub?**
Nur `index.html` und `data.js` (im selben Ordner). `README.md` darf mit, muss aber nicht. Nicht hochladen: den Ordner `tests/` sowie `PLAN.md`, `PRUEFPROTOKOLL.md`, `ENTSCHEIDUNGEN.md` und `FAKTEN.md`.

**Gültige Speichercodes zum Ausprobieren**
(Startseite, „Ich habe einen Speichercode“, dann einen beliebigen Namen eingeben)

| Code | Stand |
|---|---|
| `MERKUR-TRT` | Kapitel 1 geschafft, weiter mit Venus |
| `VENUS-6EY` | Kapitel 1 und 2 geschafft, weiter mit Uranus |
| `NEPTUN-D7R` | Kapitel 1 bis 4 geschafft, weiter mit Pluto |
| `PLUTO-H4N` | alles geschafft, Urkunde abholen |

Zum Testen der Fehlererkennung: `VENUS-6EX` (ein Zeichen falsch) oder `PLUTO-6EY` (Planet ausgetauscht) werden freundlich abgelehnt, `venus 6ey` wird angenommen.

**Ihr Wunsch während der Arbeit** (Missionen „à la Monkey Island“) ist umgesetzt: Jedes Kapitel beginnt mit einer kleinen Point-and-Click-Mission mit eigenen Figuren, Rucksack, Gesprächen und Rätseln, die zum Leseschritt passen. Details in `ENTSCHEIDUNGEN.md`, Punkte 31 bis 36.

## Durchläufe

### Durchlauf 1 (nur Chromium, erster Testlauf)

* **Ergebnis:** 17 bestanden, 11 fehlgeschlagen.
* **Gefundene Fehler:**
  1. Auf dem Bildschirm „Was soll auf deiner Urkunde stehen?“ hatten die Auswahlknöpfe eine andere technische Kennung als alle anderen Auswahlknöpfe. Die Tests (und damit der Weg zur Urkunde im Test) kamen nicht weiter.
  2. Gesperrte Planeten auf der Sternenkarte waren als „deaktiviert“ markiert (`aria-disabled`), obwohl man sie antippen kann und dann LEOs Hinweis „noch gesperrt“ erscheint. Bildschirmleser hätten die Karten als nicht bedienbar angesagt, und die Tests konnten sie nicht antippen.
* **Änderungen:** Einheitliche Kennung für die Titel-Auswahl. `aria-disabled` bei den Planetenkarten entfernt. Der Zustand steht weiter sichtbar als Text („Gesperrt“ mit Schloss) auf der Karte.
* **Nach der Änderung:** Die 11 Tests erneut ausgeführt, alle grün.

### Durchlauf 2 (Chromium und WebKit, komplette Suite)

* **Ergebnis:** 55 bestanden, 1 übersprungen (die Prüfung aller 120 Codes im Lehrkraft-Bereich läuft absichtlich nur in Chromium), 0 Fehler.
* **Screenshots angesehen** (alle Größen in Chromium, Stichproben in WebKit). Gefunden:
  1. Auf dem Handy nahm die Kopfzeile drei Zeilen ein (Titel, Knopf „Sternenkarte“, Route).
  2. „1 von 4 Antworten sind richtig“ ist grammatisch falsch.
  3. Markier-Übung: Satzzeichen standen auf halber Höhe neben den Wort-Knöpfen und sahen aus wie Mittelpunkte. Die Abstände zwischen den Wörtern waren sehr groß.
  4. Die Überschrift „Schlüsselwörter in Absatz 2“ wurde auf dem Handy unschön als „Ab-satz“ getrennt (automatische Silbentrennung).
  5. Auf kleinen Bildschirmen lag die Rückmeldung nach einer Antwort manchmal unterhalb des sichtbaren Bereichs.
  6. Auf dem Beamer (1920 px) waren die Antwortknöpfe im Check sehr breit.
  7. Sonst nichts abgeschnitten, nichts überlappend, alles gut lesbar.

### Durchlauf 3 (nach Ihrem Wunsch nach mehr Interaktivität)

* **Neu:** Fünf Point-and-Click-Missionen. Neue Tests: Jede Mission wird in jedem Durchspiel-Test gelöst, ein eigener Test prüft Ansehen, Nehmen, Sprechen, Rucksack, Tipps und freundliche Rückmeldungen, die Layout-Tests machen Screenshots von vier Missionen in allen Größen.
* **Behoben aus Durchlauf 2:** Kopfzeile auf dem Handy zweizeilig (Name und Knopf in einer Zeile, Schriftzug „Lese-Raumschiff“ erst ab 480 px Breite), Grammatik bei 0 und 1 richtigen Antworten, Satzzeichen in der Markier-Übung auf der Grundlinie und engere Abstände, keine automatische Silbentrennung in Überschriften (bei „Zwischenüberschriften“ eine weiche Trennstelle), automatisches Scrollen zur Rückmeldung, Antwortbreite begrenzt.
* **Vor dem Komplettlauf gefunden:** Der Gedankenstrich-Test schlug bei Rechenzeichen im Programmcode an (Fehlalarm). Der Test liest jetzt nur noch echte Texte. Der Layout-Test meldete Teile der Missionszeichnung außerhalb des Bildschirms. Diese Teile sind im Szenenrahmen abgeschnitten und nicht sichtbar. Der Test prüft jetzt den Rahmen selbst und die antippbaren Dinge darin.
* **Ergebnis:** 57 bestanden, 1 übersprungen (wie oben), 0 Fehler.
* **Screenshots angesehen** (Missionen in Chromium und WebKit, Markier-Übung in WebKit): Missionen gut lesbar, Beschriftungen vollständig sichtbar. In der Markier-Übung stand noch eine kleine Lücke vor Punkten.

### Durchlauf 4 (Endkontrolle)

* **Änderungen vorher:** Lücke vor Satzzeichen in der Markier-Übung entfernt. Textkorrekturen aus der inhaltlichen Endkontrolle (siehe unten).
* **Ergebnis:** 57 bestanden, 1 übersprungen (die Prüfung aller 120 Codes läuft absichtlich nur in Chromium), 0 Fehler. Chromium und WebKit, alle fünf Bildschirmgrößen.
* **Screenshots angesehen:** Markier-Übung ohne Lücke vor den Satzzeichen. Keine weiteren Auffälligkeiten. Die Prüfschleife endet damit nach 4 von höchstens 15 Durchläufen.

## Inhaltliche Endkontrolle

Alle Texte in `data.js` und `index.html` sowie `README.md` gelesen (Rechtschreibung, Zeichensetzung, Gedankenstriche, kindgerechte Sprache). Ein automatischer Test stellt sicher, dass keine Gedankenstriche vorkommen. Korrigiert:

* Merkur-Mission: Der Witz „sonst wäre das Terminal längst weggeweht“ war falsch, denn auf dem Merkur gibt es fast keine Luft und damit keinen Wind. Ersetzt.
* Pip sagt jetzt „gewinkt“ statt umgangssprachlich „gewunken“.
* Einheitlich „des Plutos“ (wie „des Neptuns“, „des Merkurs“).
* Im Lehrkraft-Bereich durchgehend „Sie“ statt „du“.
* Das Intro erwähnt jetzt die Abenteuer auf jeder Station.

Für jede Check-Frage geprüft, dass die richtige Antwort im angegebenen Absatz steht oder direkt aus dem geübten Leseschritt folgt (LEOs Erklärung am Kapitelanfang). Zahlen in richtigen Antworten prüft zusätzlich ein automatischer Test.
