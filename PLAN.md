# Plan: Das Lese-Raumschiff

Browserbasiertes Lernspiel für eine 5. Klasse (Deutsch, IGS Niedersachsen).
Die Kinder trainieren die 5-Schritt-Lesemethode für Sachtexte. Die Endfassung aller Texte steht in `data.js`.

## 1. Kapitelstruktur

| Kapitel | Himmelskörper | Leseschritt | Übungen (je ein Auftrag pro Bildschirm) |
|---|---|---|---|
| 1 | Merkur | Text überfliegen | LEO erklärt das Überfliegen, Scan-Modus (20 Sekunden, nur Überschrift und erste Sätze lesbar), Frage „Worum geht es?“, ganzen Text lesen, Check |
| 2 | Venus | Fragen an den Text stellen | LEO erklärt W-Fragen, Text lesen, 6 W-Fragen sortieren („Der Text antwortet“ oder „Der Text antwortet nicht“), eigene Frage aus Fragewort und Satzteil bauen und einschätzen, Check |
| 3 | Uranus | Gründlich lesen, Wörter klären | LEO erklärt drei Strategien (Satz davor und danach, Wörterbuch, nachfragen), Text gründlich lesen und drei schwierige Wörter antippen und klären, Frage „Welche Strategie hast du benutzt?“, Check |
| 4 | Neptun | Schlüsselwörter markieren, Zwischenüberschriften finden | LEO erklärt Schlüsselwörter, Text lesen, in Absatz 2 und Absatz 4 je höchstens drei Wörter markieren, Vergleich mit LEOs Lösung, Zwischenüberschriften den fünf Absätzen zuordnen, Check |
| 5 | Pluto | Zusammenfassen | LEO erklärt die Regeln, Text lesen, beste von drei Zusammenfassungen wählen, Sätze antippen, die nicht hineingehören (Meinung, unwichtiges Detail, Präteritum), Check |
| Finale | Rückflug zur Erde | | Titel wählen (Lese-Astronautin, Lese-Astronaut, Lese-Astronaut/in), Urkunde mit Name, Datum, Speichercode, Druckansicht |

Nachtrag während der Arbeit (Wunsch nach mehr Interaktivität): Nach LEOs Begrüßung folgt in jedem Kapitel eine kleine Point-and-Click-Mission (Szene mit antippbaren Dingen, Rucksack, Gespräche mit Auswahlantworten, Tipps von LEO). Details in ENTSCHEIDUNGEN.md.

Ablauf jedes Kapitels: Ankunft mit LEO, Mission, Übungen, Check-Einleitung, 4 Fragen mit Treibstofftank, Ergebnis.
Bestanden ab 3 von 4: Raketenstart, Speichercode, zurück zur Sternenkarte.
Nicht bestanden: LEO tröstet, nennt die Absätze mit den Antworten, Logbuch-Button, neuer Versuch mit anderen Fragen.

Startablauf: Profilauswahl (Liste mit Namen und Stand), „Neues Profil anlegen“, „Ich habe einen Speichercode“, unauffälliger Link „Für Lehrkräfte“. Neues Profil: Intro mit LEO (3 Sprechblasen), dann Sternenkarte.

## 2. Datenstruktur

`data.js` setzt `window.LESE_DATA`:

```js
{
  chapters: [{
    id: 'merkur', nr: 1, name: 'Merkur', skill: 'Text überfliegen', color: '#…',
    methodTip: 'Beim Überfliegen liest du die Überschrift und die ersten Sätze.',
    text: { title: '…', paragraphs: [['Satz 1.', 'Satz 2.'], …] },   // Absätze als Satzlisten
    steps: [ {type:'leo', …}, {type:'scan', seconds:20}, {type:'mc', …}, {type:'read'}, {type:'checkIntro'} ],
    check: [ {id:'me1', q:'…', para: 1, options:[{t:'…', ok:true}, {t:'…'}, {t:'…'}]}, … ]  // 8 Fragen
  }, …]
}
```

Schritt-Typen: `leo` (Erklärung), `read` (Text lesen), `scan` (Kapitel 1), `mc` (Auswahlaufgabe mit Rückmeldung), `sort` (Kapitel 2), `build` (Kapitel 2), `words` (Kapitel 3), `mark` (Kapitel 4), `headings` (Kapitel 4), `strike` (Kapitel 5), `checkIntro`.

Check-Fragen: `para` = Nummer des Absatzes mit der Antwort, `para: 0` = Frage zum Leseschritt. Pro Versuch 3 Textfragen und 1 Methodenfrage. Ein neuer Versuch nimmt zuerst Fragen, die im letzten Versuch nicht dran waren, Reihenfolge der Fragen und Antworten wird neu gemischt.

Speicherstand in `localStorage` unter `leseRaumschiff.v1` (immer in try/catch, sonst nur im Arbeitsspeicher):

```js
{ v: 1, profiles: [{ id, name, passed: 0..5, lastCode: 'VENUS-4K7' | null, unlockedAll: false,
                     introSeen: true, title: 'Lese-Astronautin' | …, finishedAt: '2026-11-29' }] }
```

## 3. Aufbau des Speichercodes

Format: `PLANET-XYZ`, zum Beispiel `VENUS-4K7`.

* `PLANET` ist der zuletzt bestandene Himmelskörper: MERKUR (Kapitel 1), VENUS (2), URANUS (3), NEPTUN (4), PLUTO (5, alles geschafft). Damit sieht man den Stand schon am Code.
* Danach drei Zeichen aus einem Alphabet ohne verwechselbare Zeichen: `23456789ACDEFHJKMNPRTWXY` (24 Zeichen). Es fehlen 0/O/Q, 1/I/L, 5/S, 2/Z, 8/B, 6/G und U/V.
* Zeichen X ist eine Zufallszahl n (0 bis 23), damit nicht alle Kinder denselben Code haben.
* Y und Z sind zusammen die Prüfzahl v = (a · n + b · Kapitel + c) mod 576, aufgeteilt in zwei Zeichen. Die Prüfzahl hängt vom Kapitel ab: Wer `VENUS-4K7` zu `PLUTO-4K7` umschreibt, bekommt einen ungültigen Code. Ein einzelner falsch abgeschriebener Buchstabe wird immer erkannt. Wer rät, trifft nur mit einer Wahrscheinlichkeit von 1 zu 576.
* Höchstens 10 Zeichen mit Bindestrich (MERKUR-XYZ, URANUS-XYZ und NEPTUN-XYZ haben genau 10).
* Eingabe: Groß- und Kleinschreibung egal, Leerzeichen, Bindestriche, Punkte werden entfernt. Werden S, Z, B oder G im hinteren Teil getippt, liest das Spiel sie als 5, 2, 8 oder 6.
* Der Name steckt nicht im Code.

## 4. Design-Idee

* Dunkles Nachtblau mit Sternenhimmel (per JavaScript erzeugte SVG-Punkte, leichtes Funkeln, aus bei reduzierter Bewegung).
* Das Logbuch (der Lesetext) ist ein helles „Papier“ mit dunkler Schrift, nummerierten Absätzen, Zeilenlänge höchstens etwa 60 bis 65 Zeichen (Spaltenbreite 34em), Schrift mindestens 20 px auf dem Handy.
* LEO als gezeichneter SVG-Roboter mit Bildschirmgesicht und Antenne, daneben eine Sprechblase.
* Jeder Planet als SVG: Merkur grau mit Kratern, Venus goldgelb mit Wolkenbändern, Uranus blaugrün mit senkrechtem Ring, Neptun blau mit Sturmstreifen, Pluto hellbraun mit hellem Herz, Erde für das Finale.
* Oben eine Routenleiste mit den fünf Stationen: Häkchen für geschafft, Schloss für gesperrt, Ring für „hier geht es weiter“, immer auch als Text.
* Große Buttons (mindestens 48 px hoch), sichtbarer gelber Fokusrahmen, Systemschriften (keine Google Fonts, siehe ENTSCHEIDUNGEN.md).
* Eigene Fenster statt alert/confirm/prompt.

## 5. Sachtexte (Entwurf, Überarbeitung siehe unten)

### Merkur: Der kleinste Planet
1. Der Merkur ist der kleinste Planet in unserem Sonnensystem. Er ist nur ein bisschen größer als unser Mond. Von allen Planeten ist er der Sonne am nächsten.
2. Der Merkur fliegt sehr schnell um die Sonne. Für eine Runde braucht er nur 88 Tage. Die Erde braucht dafür ein ganzes Jahr. Sein Name passt gut: In alten römischen Sagen ist Merkur ein schneller Götterbote.
3. Auf dem Merkur gibt es fast keine Luft. Deshalb kann er die Wärme nicht festhalten. Am Tag ist es dort über 400 Grad heiß. In der Nacht wird es kälter als minus 170 Grad.
4. Die Oberfläche des Merkurs ist grau und voller Krater. Krater sind runde Löcher im Boden. Sie entstehen, wenn Gesteinsbrocken aus dem Weltall auf den Planeten stürzen. Deshalb sieht der Merkur unserem Mond ähnlich.
5. Der Merkur hat keinen einzigen Mond. Von der Erde aus ist er schwer zu sehen. Er steht am Himmel immer nah bei der Sonne. Man sieht ihn deshalb nur kurz am Morgen oder am Abend.

### Venus: Der heiße Nachbarplanet
1. Die Venus ist ein Nachbarplanet der Erde. Sie ist fast so groß wie die Erde. Trotzdem ist es dort ganz anders als bei uns.
2. Die Venus ist von einer dicken Schicht aus Gas und Wolken umhüllt. Diese Schicht hält die Wärme fest wie eine Decke. Deshalb ist die Venus der heißeste Planet in unserem Sonnensystem. Auf ihrem Boden ist es fast 500 Grad heiß.
3. Die Venus dreht sich sehr langsam um sich selbst. Außerdem dreht sie sich rückwärts, also in die andere Richtung als die Erde. Darum geht die Sonne auf der Venus im Westen auf und im Osten unter.
4. Am Nachthimmel ist die Venus nach dem Mond der hellste Himmelskörper. Ihre Wolken werfen das Sonnenlicht stark zurück. Oft sieht man sie am Abend kurz nach Sonnenuntergang. Darum heißt sie auch Abendstern, obwohl sie gar kein Stern ist.
5. Für Menschen ist die Venus viel zu heiß. Auch Raumsonden halten es auf ihrem Boden nur kurze Zeit aus. Die große Hitze macht sie schnell kaputt.

### Uranus: Der Planet, der auf der Seite liegt
1. Der Uranus ist der siebte Planet von der Sonne aus. Im Jahr 1781 entdeckt ihn der Forscher Wilhelm Herschel aus Hannover. Herschel benutzt dafür ein Teleskop. Mit diesem großen Fernrohr kann er sehr weit ins Weltall schauen.
2. Der Uranus ist ein Eisriese. So nennen Fachleute riesige Planeten, die sehr kalt sind und viel Wasser und Eis enthalten. Der Uranus ist etwa viermal so breit wie die Erde.
3. Jeder Planet dreht sich um seine eigene Achse. Die Achse ist eine gedachte Linie durch die Mitte des Planeten. Bei der Erde steht diese Achse nur ein bisschen schräg. Der Uranus aber liegt auf der Seite und rollt wie eine Kugel um die Sonne.
4. Der Uranus sieht blaugrün aus. Das liegt an einem Gas namens Methan. Methan schluckt das rote Licht der Sonne. Übrig bleibt vor allem blaues und grünes Licht.
5. Für eine Runde um die Sonne braucht der Uranus 84 Erdenjahre. Jede Jahreszeit dauert dort etwa 21 Jahre. Der Uranus hat dünne, dunkle Ringe und viele Monde.

### Neptun: Der stürmische Planet
1. Der Neptun ist der achte Planet in unserem Sonnensystem. Kein anderer Planet ist so weit von der Sonne entfernt. Ihr Licht braucht etwa vier Stunden bis zum Neptun. Bis zur Erde braucht es nur ungefähr acht Minuten.
2. Auf dem Neptun wehen die stärksten Winde im ganzen Sonnensystem. Die Stürme sind viel schneller als jeder Sturm auf der Erde. Sie rasen mit über 2000 Kilometern pro Stunde um den Planeten.
3. Der Neptun sieht blau aus, ähnlich wie der Uranus. Auch er ist ein Eisriese. Weil die Sonne so weit weg ist, ist es dort sehr kalt.
4. Der Neptun hat viele Monde. Der größte Mond heißt Triton. Triton kreist rückwärts um den Neptun. Er läuft also in die andere Richtung, als sich der Planet dreht.
5. Im Jahr 1989 fliegt die Raumsonde Voyager 2 am Neptun vorbei. Sie schickt die ersten Fotos aus der Nähe zur Erde. Keine andere Raumsonde kommt dem Neptun bisher so nah.

### Pluto: Ein Zwergplanet mit Herz
1. Der Pluto ist sehr weit von der Sonne entfernt. Von 1930 bis 2006 gilt er als neunter Planet. Im Jahr 2006 entscheiden Fachleute: Der Pluto ist ein Zwergplanet. Er ist sogar kleiner als unser Mond.
2. Auf dem Pluto ist es eisig kalt. Er besteht aus Gestein und Eis. Für eine Runde um die Sonne braucht er 248 Erdenjahre.
3. Im Jahr 2015 fliegt die Raumsonde New Horizons am Pluto vorbei. Sie ist etwa so groß wie ein großes Klavier. Ihre Reise dauert fast zehn Jahre. Die Sonde macht viele Fotos und schickt sie zur Erde.
4. Auf den Fotos entdecken Forscherinnen und Forscher eine riesige helle Fläche. Sie hat die Form eines Herzens. Die Fläche besteht vor allem aus Eis. Am Rand des Herzens gibt es sogar hohe Berge aus Eis.
5. Der Pluto hat mehrere Monde. Der größte heißt Charon. Er ist etwa halb so groß wie der Pluto. Die beiden kreisen umeinander wie ein Tanzpaar.

## 6. Kritische Durchsicht der Sachtexte (wie eine Deutschlehrkraft)

* **Verständlichkeit:** Sätze meist 6 bis 12 Wörter, fast keine Nebensätze. Fachwörter werden direkt im Text erklärt: Krater (Satz danach), Teleskop (Fernrohr), Eisriese (Satz danach), Achse (Satz danach), Methan (Gas, schluckt rotes Licht), Zwergplanet (kleiner als der Mond, eigene Gruppe). „Erdenjahre“ ist als zusammengesetztes Wort ableitbar.
* **Zeitform:** Alles im Präsens. Für Ereignisse aus der Vergangenheit (1781, 1989, 2006, 2015) steht das historische Präsens („Im Jahr 1781 entdeckt ihn …“). Das passt zur Regel aus Kapitel 5: Zusammenfassungen im Präsens.
* **Überarbeitet nach der Durchsicht:**
  * Merkur: Der Götterbote in Absatz 2 ist für den Check nicht nötig, erklärt aber anschaulich, warum der schnelle Planet so heißt. Er bleibt drin. „88 Tage“ wird durch den Vergleich mit dem Erdenjahr verständlich.
  * Venus: „hellstes Objekt“ ersetzt durch „hellster Himmelskörper“ (die Raumstation ISS kann zeitweise heller sein, ist aber kein Himmelskörper). Morgenstern ergänzt, weil die Venus auch morgens zu sehen ist. „Die große Hitze und der hohe Druck“ gekürzt zu „Die große Hitze“ (Druck wäre ein unerklärtes Fachwort).
  * Uranus: Eine Temperaturangabe habe ich weggelassen, weil die Werte je nach Höhe in der Gashülle stark schwanken. „Weil er auf der Seite liegt, dauert jede Jahreszeit 21 Jahre“ war fachlich falsch (die Länge kommt von der langen Umlaufzeit), daher ohne „weil“.
  * Neptun: Nicht „kräftig blau“, weil neuere Auswertungen zeigen, dass Neptun und Uranus in echten Farben ähnlich blaugrün aussehen. Deshalb „sieht blau aus, ähnlich wie der Uranus“.
  * Pluto: „Er ist nämlich kleiner als der Mond“ hätte nahegelegt, dass die Größe der Grund für die neue Einordnung ist. Das stimmt so nicht. Deshalb „sogar kleiner“. „Klavier“ ist eine Vereinfachung von „Konzertflügel“ (so vergleicht die NASA die Größe), daher „großes Klavier“.
  * Anzahl der Monde bei Uranus, Neptun und Pluto als „viele“ oder „mehrere“ umschrieben, weil immer wieder neue Monde entdeckt werden.
* **Länge:** Alle Texte zwischen 150 und 220 Wörtern (wird beim Bauen automatisch nachgezählt).
