# Entscheidungen, die ich ohne Rückfrage getroffen habe

Jede Entscheidung mit kurzer Begründung. Alles lässt sich später ändern.

## Technik und Datenschutz

1. **Zwei Dateien statt einer:** `index.html` (Aussehen und Spiellogik) und `data.js` (alle Sachtexte, Übungen und Fragen). So können Sie Texte und Fragen in `data.js` prüfen und ändern, ohne den Programmcode anzufassen. Es gibt keinen Build-Schritt und keinen Server.
2. **Keine Google Fonts, nur Systemschriften.** Google Fonts werden von Google-Servern geladen, dabei wird die IP-Adresse übertragen. Das Landgericht München hat das 2022 als Datenschutzverstoß gewertet. Für eine Schule ist das zu heikel. Das Spiel nutzt die Schrift des Geräts (zum Beispiel Segoe UI, San Francisco, Roboto) und sieht damit überall ordentlich aus.
3. **Content-Security-Policy im Kopf der Seite:** Die Seite darf technisch gar keine Verbindungen zu fremden Servern aufbauen (keine Bilder, keine Schriften, keine Datenabfragen von außen). Damit ist garantiert, dass keine Daten das Gerät verlassen.
4. **Alle Grafiken als selbst gezeichnete SVGs im Code:** LEO, Planeten, Erde, Rakete, Symbole. Keine Bilddateien, keine Emojis als Grafik.
5. **Kompatibilität mit älteren iPads:** kein `<dialog>`-Element und keine sehr neuen JavaScript-Funktionen, damit das Spiel auch auf älteren Schul-iPads läuft. `100dvh` wird mit `100vh` als Rückfall verwendet.
6. **Werkzeuge für die Tests:** Auf dem Rechner waren nur Node.js 6 (zu alt für Playwright) und kein Git vorhanden. Ich habe eine portable Node-Version (22 LTS, von nodejs.org, Prüfsumme kontrolliert) und MinGit (von git-for-windows auf GitHub) in einen temporären Ordner entpackt, ohne etwas am System zu installieren. Playwright 1.64.1 liegt nur in `tests/node_modules`.

## Speichercode

7. **Format `PLANET-XYZ`, zum Beispiel `VENUS-4K7`.** Der Planetenname ist der zuletzt bestandene Himmelskörper (MERKUR = Kapitel 1 geschafft, PLUTO = alles geschafft). So sehen auch Kinder und Lehrkraft sofort den Stand.
8. **Drei statt vier Zeichen nach dem Bindestrich.** Mit vier Zeichen wären MERKUR, URANUS und NEPTUN elf Zeichen lang gewesen. Gefordert waren höchstens zehn. Mit drei Zeichen sind alle Codes höchstens zehn Zeichen lang (mit Bindestrich).
9. **Zeichenvorrat ohne Verwechslungsgefahr:** `2 3 4 5 6 7 8 9 A C D E F H J K M N P R T W X Y`. Neben 0/O und 1/I/L fehlen auch Q (wie O), S (wie 5), Z (wie 2), B (wie 8), G (wie 6) sowie U und V (in Kinderschrift leicht zu verwechseln). Tippt ein Kind trotzdem S, Z, B oder G, liest das Spiel 5, 2, 8 oder 6.
10. **Prüfzeichen:** Das erste Zeichen ist zufällig, die letzten beiden sind eine Prüfzahl aus Zufallszeichen und Kapitel. Ein falsch abgeschriebenes Zeichen, zwei vertauschte Nachbarzeichen oder ein ausgetauschter Planetenname werden immer erkannt (automatisch für alle 120 möglichen Codes getestet). Wer rät, trifft mit einer Wahrscheinlichkeit von 1 zu 576. Das ist kein Schutz gegen technisch versierte Personen, weil das Verfahren im Quelltext steht. Gegen Ausdenken und Tippfehler reicht es.
11. **Abschreiben ist möglich:** Ein Kind kann den Code eines anderen Kindes benutzen. Ohne Server lässt sich das nicht verhindern.
12. **Beim Wiederholen eines geschafften Kapitels** ändert sich der Code nicht. Ein neuer Code entsteht nur, wenn ein neues Kapitel geschafft wird.
13. **Code auf einem Gerät mit gleichnamigem Profil:** Das Spiel fragt in einem eigenen Fenster, ob das vorhandene Profil fortgesetzt werden soll. Wenn ja, übernimmt es den höheren Stand.

## Profile

14. **Namen müssen auf einem Gerät eindeutig sein** (Groß- und Kleinschreibung egal). Gibt es „Mia“ schon, schlägt das Spiel „Mia K.“ vor. So verwechseln Kinder an geteilten Tablets ihre Profile nicht.
15. **Namen höchstens 20 Zeichen.**
16. **Wer über einen Speichercode einsteigt, sieht das Intro nicht noch einmal.**

## Spielablauf und Inhalte

17. **Historisches Präsens:** Die Texte sollen im Präsens stehen. Für Ereignisse wie die Entdeckung des Uranus (1781) oder den Vorbeiflug von New Horizons (2015) verwende ich das historische Präsens („Im Jahr 1781 entdeckt ihn …“). Das passt zur Regel aus Kapitel 5, dass Zusammenfassungen im Präsens stehen.
18. **Pro Check-Versuch 3 Fragen zum Text und 1 Frage zum Leseschritt.** Jeder Pool hat 6 Textfragen und 2 Methodenfragen. Ein neuer Versuch nimmt zuerst die Fragen, die im letzten Versuch nicht dran waren. Dadurch bekommt ein Kind beim zweiten Versuch vier ganz andere Fragen. Reihenfolge der Fragen und der Antworten wird jedes Mal neu gemischt.
19. **Bei einer falschen Antwort im Check** verrät LEO nicht die Lösung, sondern nennt den Absatz, in dem sie steht. Nach einem nicht bestandenen Check sind diese Absätze im Logbuch gelb markiert („Hier nachlesen“).
20. **Bestehen ab 3 von 4 richtigen Antworten**, wie gefordert. Auch 3 von 4 lässt die Rakete starten.
21. **Kapitel 1:** Im Scan-Modus sind die Überschrift und der erste Satz jedes Absatzes lesbar, der Rest ist verschwommen. Wer schneller fertig ist, kann auf „Ich bin fertig“ tippen. Bei einer falschen Antwort auf „Worum geht es?“ kann man noch einmal scannen.
22. **Kapitel 2:** Die Kinder lesen den Text zuerst, weil sie sonst nicht entscheiden können, ob er eine Frage beantwortet. Die eigene Frage entsteht aus Fragewort und Satzteil. Damit keine ungrammatischen Fragen entstehen, zeigt das Spiel nach der Wahl des Fragewortes nur passende Satzteile. Danach schätzt das Kind selbst ein, ob der Text die Frage beantwortet.
23. **Kapitel 3:** Die drei Wörter sind Teleskop, Eisriese und Achse. Alle drei werden im Satz danach erklärt, damit die Strategie „Satz davor und danach lesen“ wirklich funktioniert. Danach fragt LEO, wo die Erklärung stand.
24. **Kapitel 4:** Markiert wird in Absatz 2 (Winde) und Absatz 4 (Triton). LEOs Lösung: „stärksten, Winde, 2000“ und „größte, Triton, rückwärts“. Weitere sinnvolle Wörter (zum Beispiel „Stürme“, „Kilometern“, „kreist“) werden als „auch sinnvoll“ anerkannt. Es gibt keine Punkte und keinen Abzug. Die Zwischenüberschriften werden allen fünf Absätzen zugeordnet. Bei einer falschen Zuordnung ändert das Kind sie und prüft erneut.
25. **Kapitel 5:** Die falsche Zeitform ist ein Satz im Präteritum („entdeckten“). Die Erklärung nennt die richtige Form („entdecken“).
26. **Urkunde:** Das Kind wählt selbst, ob dort „Lese-Astronautin“, „Lese-Astronaut“ oder „Lese-Astronaut/in“ steht. Datum ist der Tag, an dem Pluto geschafft wurde (bei Einstieg mit Code der Tag der Eingabe). Gedruckt wird nur die Urkunde, ohne Hintergrund und Buttons.
27. **Wer ein Kapitel mitten drin verlässt,** fängt es später von vorn an. Vorher fragt das Spiel in einem eigenen Fenster nach.

## Bereich für Lehrkräfte

28. **Der Code „LEHRER“ wird ohne Rücksicht auf Groß- und Kleinschreibung akzeptiert** („lehrer“ geht auch). Andere Wörter, zum Beispiel „LEHRERIN“, öffnen den Bereich nicht.
29. **„Alle Profile auf diesem Gerät zurücksetzen“ löscht alle Profile** (nach Sicherheitsabfrage im Spiel). Die Kinder können mit ihren Speichercodes weiterspielen.
30. **„Alle Kapitel freischalten“** macht für ein Profil alle fünf Planeten spielbar, zum Vorführen am Beamer. Das zählt nicht als bestanden: Speichercode und Urkunde gibt es weiterhin nur für wirklich geschaffte Kapitel. Die Freischaltung lässt sich wieder aufheben.

## Missionen (Ihr Wunsch während der Arbeit: „interaktiver, à la Monkey Island“)

31. **Jedes Kapitel hat jetzt eine kleine Point-and-Click-Mission**, direkt nach LEOs Begrüßung und vor den Übungen. Die Kinder tippen Dinge in einer gezeichneten Szene an und wählen dann **Ansehen**, **Nehmen**, **Sprechen** oder **Benutzen** mit einem Gegenstand aus dem **Rucksack**. Gespräche laufen über Auswahlantworten. Unsinnige Aktionen bekommen freundliche, witzige Antworten, wie man es aus klassischen Adventures kennt.
32. **Nur das Genre als Vorbild:** Figuren (Mira, Vela, Opa Orbit, Kapitänin Sturmwind, Pip), Orte, Rätsel und Witze sind neu erfunden. Aus Monkey Island ist nichts übernommen.
33. **Kurz und mit Lesebezug:** Jede Mission hat zwei bis vier nötige Aktionen, damit der Lesefokus bleibt. Jede greift den Leseschritt auf: Mira erklärt das Überfliegen, auf der Venus muss eine gute W-Frage an die Bodenstation gefunkt werden, Opa Orbit erklärt ein Wort auf Nachfrage und das Wörterbuch öffnet das Terminal, die Kapitänin erklärt Schlüsselwörter, und auf dem Pluto fassen die Kinder die viel zu lange Geschichte des Roboters Pip zusammen (Meinung und unwichtiges Detail sind dabei die falschen Antworten).
34. **Fakten in den Missionen** stammen nur aus dem Sachtext des Kapitels (zum Beispiel über 400 Grad, 84 Jahre, über 2000 Kilometer pro Stunde, so groß wie ein großes Klavier).
35. **Hilfe statt Frust:** Der Knopf **Tipp von LEO** gibt drei immer deutlichere Hinweise. Es gibt keine Fehlerzählung und keine Zeitbegrenzung. Wer eine Mission verlässt oder ein Kapitel wiederholt, beginnt die Mission neu.
36. **Bedienung ohne Hover und Tastatur:** Die Namen der antippbaren Dinge stehen immer sichtbar im Bild. Jedes antippbare Ding ist mindestens 44 Pixel groß und auch mit der Tastatur erreichbar.

## Arbeitsweise

37. **Commits:** Die erste Fassung des Spiels ist in einem Zug entstanden und wurde als „Grundgerüst und alle Spielteile“ committet (nach den Inhalten in einem eigenen Commit). Danach habe ich nach jeder Prüfschleife einen Commit gemacht. Die feinere Aufteilung nach Kapiteln, die Sie vorgeschlagen hatten, hätte ich nur künstlich nachstellen können.
