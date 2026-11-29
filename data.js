/*
  Das Lese-Raumschiff: Inhalte (Sachtexte, Übungen, Fragen)
  Diese Datei gehört zusammen mit index.html in denselben Ordner.
  Absätze sind als Listen von Sätzen gespeichert.
  Check-Fragen: para = Absatz mit der Antwort, para 0 = Frage zum Leseschritt.
  Bei jeder Frage ist genau eine Antwort mit ok: true markiert.
*/
window.LESE_DATA = {
  version: 1,

  intro: [
    'Hallo, {name}! Ich bin LEO, der Bordroboter. Willkommen an Bord des Lese-Raumschiffs!',
    'Unsere Mission: Wir fliegen zu fünf Himmelskörpern. Auf jedem wartet ein kleines Abenteuer. Und du lernst einen Schritt, mit dem du Sachtexte gut verstehst.',
    'Am Ende jeder Station gibt es einen Check. Jede richtige Antwort füllt den Treibstofftank. Ist er voll genug, fliegen wir weiter.',
    'Danach zeige ich dir einen Speichercode. Schreib ihn immer in dein Heft! Mit dem Code kannst du auf jedem Gerät weiterspielen.'
  ],

  chapters: [
    /* ---------------------------------------------------------------- */
    {
      id: 'merkur', nr: 1, name: 'Merkur', artikel: 'der Merkur', dativ: 'dem Merkur', ort: 'auf dem Merkur',
      skill: 'Text überfliegen', color: '#c9bcae',
      teacher: 'LEO erklärt das Überfliegen. Mission „Die Krater-Station“ (Point-and-Click: Schutzbrille finden, Gespräch mit Mira). Im Scan-Modus sind 20 Sekunden lang nur Überschrift und erste Sätze lesbar. Danach: „Worum geht es?“, ganzen Text lesen, Check.',
      methodTip: 'Beim Überfliegen liest du die Überschrift und die ersten Sätze der Absätze. So weißt du schnell, worum es geht.',
      text: {
        title: 'Merkur: Der kleinste Planet',
        paragraphs: [
          ['Der Merkur ist der kleinste Planet in unserem Sonnensystem.', 'Er ist nur ein bisschen größer als unser Mond.', 'Von allen Planeten ist er der Sonne am nächsten.'],
          ['Der Merkur fliegt sehr schnell um die Sonne.', 'Für eine Runde braucht er nur 88 Tage.', 'Die Erde braucht dafür ein ganzes Jahr.', 'Sein Name passt gut: In alten römischen Sagen ist Merkur ein schneller Götterbote.'],
          ['Auf dem Merkur gibt es fast keine Luft.', 'Deshalb kann er die Wärme nicht festhalten.', 'Am Tag ist es dort über 400 Grad heiß.', 'In der Nacht wird es kälter als minus 170 Grad.'],
          ['Die Oberfläche des Merkurs ist grau und voller Krater.', 'Krater sind runde Löcher im Boden.', 'Sie entstehen, wenn Gesteinsbrocken aus dem Weltall auf den Planeten stürzen.', 'Deshalb sieht der Merkur unserem Mond ähnlich.'],
          ['Der Merkur hat keinen einzigen Mond.', 'Von der Erde aus ist er schwer zu sehen.', 'Er steht am Himmel immer nah bei der Sonne.', 'Man sieht ihn deshalb nur kurz am Morgen oder am Abend.']
        ]
      },
      steps: [
        {
          type: 'leo', title: 'Willkommen auf dem Merkur!',
          lines: [
            'Hier lernst du den ersten Schritt: einen Text überfliegen.',
            'Überfliegen heißt: Du liest nicht jedes Wort. Du liest nur die Überschrift und die ersten Sätze der Absätze.',
            'So weißt du schnell, worum es im Text geht.'
          ]
        },
        {
          type: 'scene', bg: 'merkur', title: 'Mission: Die Krater-Station',
          intro: 'Das Logbuch-Terminal soll uns den ersten Text zeigen. Aber irgendetwas stimmt hier nicht. Tippe auf Dinge im Bild und finde heraus, was los ist!',
          goal: 'Mit der Schutzbrille blendet nichts mehr. Das Terminal startet den Scan-Modus!',
          items: { brille: { name: 'Schutzbrille', icon: 'brille' } },
          hotspots: [
            { id: 'sonne', name: 'Sonne', art: 'sun', x: 74, y: 3, w: 22, h: 32,
              look: 'Die Sonne sieht hier riesig aus. Kein Wunder: Der Merkur ist der Sonne näher als jeder andere Planet.',
              takeNo: 'Die Sonne einpacken? Die passt nicht mal in einen sehr großen Rucksack.',
              talkNo: 'Die Sonne antwortet nicht. Sie ist zu beschäftigt mit Leuchten.' },
            { id: 'terminal', name: 'Logbuch-Terminal', label: 'Terminal', art: 'terminal', x: 57, y: 38, w: 16, h: 40,
              look: 'Das Terminal soll den ersten Text zeigen. Aber die Sonne blendet so stark, dass ich nichts lesen kann.',
              takeNo: 'Das Terminal ist am Boden festgeschraubt. Außerdem ist es schwerer als drei Roboter.',
              talkNo: 'Das Terminal piept nur. Es spricht kein Deutsch, nur Piep.',
              use: { brille: { text: 'Du setzt die Schutzbrille auf. Jetzt blendet nichts mehr!', goal: true } },
              useNo: 'Das hilft leider nicht gegen das grelle Licht.' },
            { id: 'krater', name: 'Krater', art: 'crater', x: 4, y: 70, w: 30, h: 25,
              look: 'Ein runder Krater. Ganz unten glitzert etwas.',
              after: 'Ein ganz normaler Krater. Die Brille hast du schon.',
              take: { item: 'brille', text: 'Du kletterst vorsichtig in den Krater und findest eine Schutzbrille. Ab in den Rucksack!' },
              talkNo: 'Du rufst in den Krater. Es kommt kein Echo. Auf dem Merkur gibt es fast keine Luft.' },
            { id: 'mira', name: 'Stationschefin Mira', label: 'Mira', art: 'person', color: '#ff8f5a', skin: '#c68642', hair: '#2b1a10', x: 38, y: 34, w: 15, h: 48,
              look: 'Das ist Mira, die Chefin der Krater-Station. Sie trägt einen Hitzeschutzanzug.',
              takeNo: 'Mira möchte lieber hierbleiben. Sie ist schließlich die Chefin.',
              talk: 'mira' },
            { id: 'stein', name: 'Stein', art: 'rock', x: 78, y: 70, w: 17, h: 25,
              look: 'Ein grauer Stein. Er sieht ein bisschen aus wie LEO, wenn er schläft.',
              takeNo: 'Der Stein bleibt hier. Er gehört zur Landschaft.',
              talkNo: 'Der Stein schweigt. Steine sind keine guten Gesprächspartner.' }
          ],
          dialogs: {
            mira: { start: 'a', nodes: {
              a: { say: 'Hallo, neue Crew! Ich bin Mira. Willkommen auf der heißesten Baustelle im Sonnensystem. Na ja, fast.', choices: [
                { t: 'Warum ist es hier so heiß?', reply: 'Am Tag sind es über 400 Grad! Darum arbeiten wir nur in der Station. Und nachts friert man dafür fast fest.' },
                { t: 'Ich kann das Terminal nicht lesen. Es blendet!', reply: 'Oh je. Ich habe gestern meine Schutzbrille verloren. Irgendwo beim großen Krater.' },
                { t: 'Was ist Überfliegen?', reply: 'Man liest nur die Überschrift und die ersten Sätze. So mache ich das bei jeder Bedienungsanleitung. Bei 400 Grad liest niemand gern lange!' },
                { t: 'Tschüss, Mira!', reply: 'Viel Erfolg! Und trink genug Wasser.', end: true }
              ] }
            } }
          },
          hints: [
            'Sprich mal mit Mira. Vielleicht weiß sie, was gegen das grelle Licht hilft.',
            'Mira hat ihre Brille beim großen Krater verloren. Tippe auf den Krater und dann auf „Nehmen“.',
            'Tippe auf das Terminal und dann auf „Benutzen: Schutzbrille“.'
          ],
          solution: [{ h: 'krater', a: 'take' }, { h: 'terminal', a: 'use', item: 'brille' }]
        },
        {
          type: 'scan', seconds: 20, title: 'Der Scan-Modus',
          lines: [
            'Gleich zeige ich dir einen Text. Du hast 20 Sekunden Zeit.',
            'Nur die Überschrift und die ersten Sätze sind gut lesbar. Der Rest ist verschwommen.',
            'Lies schnell, was du lesen kannst!'
          ]
        },
        {
          type: 'mc', id: 'gist', title: 'Worum geht es?', prompt: 'Worum geht es in dem Text?', rescan: true,
          options: [
            { t: 'Um Astronautinnen und Astronauten, die auf dem Merkur landen.', fb: 'Das steht nicht im Text. Von Menschen auf dem Merkur ist keine Rede. Schau noch einmal auf die Überschrift.' },
            { t: 'Um den Planeten Merkur und wie es dort ist.', ok: true, fb: 'Genau! Das hast du schon nach 20 Sekunden herausgefunden. So hilft dir das Überfliegen.' },
            { t: 'Um die Sonne und ihr helles Licht.', fb: 'Die Sonne kommt im Text vor, aber es geht um etwas anderes. Was steht in der Überschrift?' }
          ]
        },
        { type: 'read', title: 'Das Logbuch', prompt: 'Jetzt darfst du den ganzen Text in Ruhe lesen. Danach kommt der Check.' },
        { type: 'checkIntro' }
      ],
      check: [
        { id: 'me1', para: 1, q: 'Welcher Planet ist der Sonne am nächsten?',
          options: [{ t: 'die Venus' }, { t: 'der Merkur', ok: true }, { t: 'die Erde' }] },
        { id: 'me2', para: 2, q: 'Wie lange braucht der Merkur für eine Runde um die Sonne?',
          options: [{ t: '88 Tage', ok: true }, { t: 'ein ganzes Jahr' }, { t: '400 Tage' }] },
        { id: 'me3', para: 3, q: 'Warum wird es auf dem Merkur in der Nacht so kalt?',
          options: [{ t: 'Der Merkur ist sehr weit weg von der Sonne.' }, { t: 'Auf dem Merkur liegt viel Schnee.' }, { t: 'Es gibt dort fast keine Luft, die die Wärme festhält.', ok: true }] },
        { id: 'me4', para: 4, q: 'Was sind Krater?',
          options: [{ t: 'hohe Berge aus Eis' }, { t: 'runde Löcher im Boden', ok: true }, { t: 'kleine Monde' }] },
        { id: 'me5', para: 5, q: 'Wie viele Monde hat der Merkur?',
          options: [{ t: 'keinen einzigen', ok: true }, { t: 'einen' }, { t: 'viele' }] },
        { id: 'me6', para: 5, q: 'Wann kann man den Merkur von der Erde aus sehen?',
          options: [{ t: 'die ganze Nacht lang' }, { t: 'nur mitten am Tag' }, { t: 'nur kurz am Morgen oder am Abend', ok: true }] },
        { id: 'me7', para: 0, q: 'Was liest du, wenn du einen Text überfliegst?',
          options: [{ t: 'jedes Wort ganz genau' }, { t: 'die Überschrift und die ersten Sätze der Absätze', ok: true }, { t: 'nur den allerletzten Satz' }] },
        { id: 'me8', para: 0, q: 'Wozu überfliegst du einen Text?',
          options: [{ t: 'Ich will schnell wissen, worum es geht.', ok: true }, { t: 'Ich will alle Zahlen auswendig lernen.' }, { t: 'Ich will Rechtschreibfehler finden.' }] }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: 'venus', nr: 2, name: 'Venus', artikel: 'die Venus', dativ: 'der Venus', ort: 'auf der Venus',
      skill: 'Fragen an den Text stellen', color: '#f2c46d',
      teacher: 'LEO erklärt W-Fragen. Mission „Das Wolkenlabor“ (Batterie finden, Funkgerät reparieren, eine gute W-Frage an die Bodenstation stellen). Text lesen, sechs W-Fragen sortieren (Text antwortet oder nicht), eine eigene Frage aus Fragewort und Satzteil bauen und einschätzen, Check.',
      methodTip: 'Mit W-Fragen überlegst du vor dem Lesen, was du wissen willst. Dann liest du gezielt.',
      text: {
        title: 'Venus: Der heiße Nachbarplanet',
        paragraphs: [
          ['Die Venus ist ein Nachbarplanet der Erde.', 'Sie ist fast so groß wie die Erde.', 'Trotzdem ist es dort ganz anders als bei uns.'],
          ['Die Venus ist von einer dicken Schicht aus Gas und Wolken umhüllt.', 'Diese Schicht hält die Wärme fest wie eine Decke.', 'Deshalb ist die Venus der heißeste Planet in unserem Sonnensystem.', 'Auf ihrem Boden ist es fast 500 Grad heiß.'],
          ['Die Venus dreht sich sehr langsam um sich selbst.', 'Außerdem dreht sie sich rückwärts, also in die andere Richtung als die Erde.', 'Darum geht die Sonne auf der Venus im Westen auf und im Osten unter.'],
          ['Die Wolken der Venus werfen viel Sonnenlicht zurück.', 'Deshalb ist die Venus nach dem Mond der hellste Himmelskörper am Nachthimmel.', 'Man sieht sie oft am Abend kurz nach Sonnenuntergang oder früh am Morgen.', 'Darum heißt sie auch Abendstern oder Morgenstern, obwohl sie gar kein Stern ist.'],
          ['Für Menschen ist die Venus viel zu heiß.', 'Auch Raumsonden halten es auf ihrem Boden nur kurze Zeit aus.', 'Die große Hitze macht sie schnell kaputt.']
        ]
      },
      steps: [
        {
          type: 'leo', title: 'Willkommen auf der Venus!',
          lines: [
            'Hier lernst du den zweiten Schritt: Fragen an den Text stellen.',
            'Bevor du gründlich liest, überlegst du: Was will ich wissen? Dafür gibt es W-Fragen.',
            'W-Fragen beginnen zum Beispiel mit Wer, Was, Wann, Wo, Wie oder Warum.',
            'Manche Fragen beantwortet der Text. Andere nicht. Das findest du gleich heraus.'
          ]
        },
        {
          type: 'scene', bg: 'venus', title: 'Mission: Das Wolkenlabor',
          intro: 'Wir schweben in einem Labor hoch über den Wolken der Venus. Hier oben ist es zum Glück nicht so heiß. Wir sollen eine gute Frage an die Bodenstation funken.',
          goal: 'Die Bodenstation schickt euch den Text über die Venus. Jetzt wisst ihr, wonach ihr suchen müsst!',
          items: { batterie: { name: 'Batterie', icon: 'batterie' } },
          hotspots: [
            { id: 'fenster', name: 'Fenster', art: 'window', scenery: 'clouds', x: 30, y: 7, w: 38, h: 40,
              look: 'Draußen sind nur dicke, gelbe Wolken. Darunter ist es fast 500 Grad heiß. Gut, dass wir hier oben sind.',
              takeNo: 'Das Fenster bleibt besser, wo es ist. Sonst kommen die Wolken herein.',
              talkNo: 'Du winkst den Wolken zu. Die Wolken winken nicht zurück.' },
            { id: 'funk', name: 'Funkgerät', speaker: 'Bodenstation', art: 'radio', x: 5, y: 44, w: 19, h: 32,
              look: 'Ein Funkgerät für Gespräche mit der Bodenstation. Die Anzeige ist dunkel. Die Batterie fehlt.',
              takeNo: 'Das Funkgerät ist viel zu schwer.',
              talk: 'funk', talkRequires: 'strom',
              talkNo: 'Ohne Strom bleibt das Funkgerät stumm.',
              use: { batterie: { text: 'Du setzt die Batterie ein. Das Funkgerät rauscht. Jetzt kannst du mit der Bodenstation sprechen!', flag: 'strom', consume: true } } },
            { id: 'schrank', name: 'Werkzeugschrank', label: 'Schrank', art: 'cabinet', x: 78, y: 18, w: 18, h: 64,
              look: 'Ein Schrank voller Werkzeug, Schrauben und Klebeband. Ganz hinten liegt eine Batterie.',
              after: 'Ein Schrank voller Werkzeug. Die Batterie hast du schon.',
              take: { item: 'batterie', text: 'Du nimmst die Batterie aus dem Schrank. Ab in den Rucksack!' },
              talkNo: 'Du sprichst mit dem Schrank. Eine Schraube fällt herunter. Das war wohl ein Nein.' },
            { id: 'vela', name: 'Forscherin Vela', label: 'Vela', art: 'person', color: '#8c6bff', skin: '#f1c9a5', hair: '#c0392b', x: 52, y: 40, w: 15, h: 48,
              look: 'Das ist Vela. Sie erforscht die Wolken der Venus und hat immer einen Notizblock dabei.',
              takeNo: 'Vela lässt sich nicht einpacken. Sie hat zu tun.',
              talk: 'vela' },
            { id: 'pflanze', name: 'Pflanze', art: 'plant', x: 32, y: 58, w: 15, h: 32,
              look: 'Eine Pflanze im Topf. Sie heißt Herbert. Vela redet jeden Morgen mit ihr.',
              takeNo: 'Herbert bleibt hier. Vela wäre sonst traurig.',
              talkNo: 'Herbert sagt nichts. Pflanzen sind schweigsam.' }
          ],
          dialogs: {
            vela: { start: 'a', nodes: {
              a: { say: 'Hallo! Ich bin Vela. Ich sammle Fragen über die Venus.', choices: [
                { t: 'Das Funkgerät geht nicht.', reply: 'Die Batterie liegt bestimmt im Werkzeugschrank. Da liegt bei mir alles, was ich suche. Und alles, was ich nicht suche.' },
                { t: 'Was ist eine W-Frage?', reply: 'Eine Frage mit Wer, Was, Wann, Wo, Wie oder Warum. Darauf bekommst du eine richtige Antwort und nicht nur Ja oder Nein.' },
                { t: 'Warum sammelst du Fragen?', reply: 'Wer vor dem Lesen gute Fragen stellt, findet beim Lesen schneller die Antworten.' },
                { t: 'Bis später!', reply: 'Bis später! Und grüß die Bodenstation.', end: true }
              ] }
            } },
            funk: { start: 'a', nodes: {
              a: { say: 'Hier spricht die Bodenstation. Was wollt ihr über die Venus wissen?', choices: [
                { t: 'Was gibt es heute zum Mittagessen?', reply: 'Wolkensuppe. Aber das steht in keinem Sachtext. Stellt lieber eine Frage zur Venus!' },
                { t: 'Ähm, hallo?', reply: 'Hallo! Bitte stellt eine echte W-Frage zur Venus.' },
                { t: 'Warum ist es auf der Venus so heiß?', reply: 'Sehr gute Frage! Die Antwort steht in eurem Text. Ich schicke ihn euch. Lest gezielt nach!', goal: true }
              ] }
            } }
          },
          hints: [
            'Das Funkgerät braucht Strom. Frag doch mal Vela.',
            'Im Werkzeugschrank liegt eine Batterie. Nimm sie und benutze sie mit dem Funkgerät.',
            'Sprich mit dem Funkgerät und stell eine gute W-Frage zur Venus.'
          ],
          solution: [{ h: 'schrank', a: 'take' }, { h: 'funk', a: 'use', item: 'batterie' }, { h: 'funk', a: 'talk', choices: ['Warum ist es auf der Venus so heiß?'] }]
        },
        { type: 'read', title: 'Das Logbuch', prompt: 'Lies den Text über die Venus. Danach sortierst du Fragen.' },
        {
          type: 'sort', title: 'Fragen sortieren',
          prompt: 'Kann der Text diese Fragen beantworten? Tippe bei jeder Frage auf eine Antwort.',
          items: [
            { q: 'Wie dreht sich die Venus?', yes: true, para: 3 },
            { q: 'Wie viele Vulkane gibt es auf der Venus?', yes: false },
            { q: 'Warum ist die Venus der heißeste Planet?', yes: true, para: 2 },
            { q: 'Wie heißt die erste Raumsonde auf der Venus?', yes: false },
            { q: 'Was passiert mit Raumsonden auf dem Boden der Venus?', yes: true, para: 5 },
            { q: 'Wann ist die Venus entstanden?', yes: false }
          ]
        },
        {
          type: 'build', title: 'Deine eigene Frage',
          prompt: 'Baue eine eigene W-Frage an den Text.',
          words: [
            { w: 'Warum', endings: [
              { t: 'ist es auf der Venus so heiß?', yes: true, para: 2 },
              { t: 'leuchtet die Venus so hell?', yes: true, para: 4 },
              { t: 'heißt der Planet Venus?', yes: false }
            ] },
            { w: 'Wie', endings: [
              { t: 'groß ist die Venus?', yes: true, para: 1 },
              { t: 'dreht sich die Venus?', yes: true, para: 3 },
              { t: 'alt ist die Venus?', yes: false }
            ] },
            { w: 'Wann', endings: [
              { t: 'sieht man die Venus am Himmel?', yes: true, para: 4 },
              { t: 'fliegt die nächste Raumsonde zur Venus?', yes: false }
            ] },
            { w: 'Was', endings: [
              { t: 'hält die Wärme auf der Venus fest?', yes: true, para: 2 },
              { t: 'gibt es im Inneren der Venus?', yes: false }
            ] },
            { w: 'Wer', endings: [
              { t: 'hat die Venus entdeckt?', yes: false },
              { t: 'hat der Venus ihren Namen gegeben?', yes: false }
            ] }
          ]
        },
        { type: 'checkIntro' }
      ],
      check: [
        { id: 've1', para: 2, q: 'Warum ist es auf der Venus so heiß?',
          options: [{ t: 'Auf der Venus brennen viele Feuer.' }, { t: 'Eine dicke Schicht aus Gas und Wolken hält die Wärme fest.', ok: true }, { t: 'Die Venus ist der Sonne am nächsten.' }] },
        { id: 've2', para: 2, q: 'Wie heiß ist es auf dem Boden der Venus?',
          options: [{ t: 'etwa 50 Grad' }, { t: 'minus 170 Grad' }, { t: 'fast 500 Grad', ok: true }] },
        { id: 've3', para: 3, q: 'In welche Richtung dreht sich die Venus?',
          options: [{ t: 'rückwärts, also in die andere Richtung als die Erde', ok: true }, { t: 'genauso wie die Erde' }, { t: 'Sie dreht sich gar nicht.' }] },
        { id: 've4', para: 4, q: 'Warum heißt die Venus auch Abendstern?',
          options: [{ t: 'Sie ist ein besonders großer Stern.' }, { t: 'Man sieht sie oft am Abend kurz nach Sonnenuntergang.', ok: true }, { t: 'Sie leuchtet nur um Mitternacht.' }] },
        { id: 've5', para: 1, q: 'Wie groß ist die Venus?',
          options: [{ t: 'fast so groß wie die Erde', ok: true }, { t: 'viel kleiner als unser Mond' }, { t: 'doppelt so groß wie die Erde' }] },
        { id: 've6', para: 5, q: 'Warum können Menschen die Venus nicht besuchen?',
          options: [{ t: 'Dort gibt es zu viel Wasser.' }, { t: 'Dort ist es immer dunkel.' }, { t: 'Dort ist es viel zu heiß.', ok: true }] },
        { id: 've7', para: 0, q: 'Welche Frage kann der Text über die Venus beantworten?',
          options: [{ t: 'Wie alt ist die Venus?' }, { t: 'Wie viele Vulkane gibt es auf der Venus?' }, { t: 'Warum leuchtet die Venus so hell?', ok: true }] },
        { id: 've8', para: 0, q: 'Warum stellst du Fragen an einen Text, bevor du ihn gründlich liest?',
          options: [{ t: 'Dann liest du gezielt und findest wichtige Antworten.', ok: true }, { t: 'Dann musst du den Text gar nicht mehr lesen.' }, { t: 'Dann wird der Text kürzer.' }] }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: 'uranus', nr: 3, name: 'Uranus', artikel: 'der Uranus', dativ: 'dem Uranus', ort: 'beim Uranus',
      skill: 'Gründlich lesen und Wörter klären', color: '#8fe3e6',
      teacher: 'LEO erklärt drei Strategien (Satz davor und danach, Wörterbuch, nachfragen). Mission „Die schiefe Station“ (Leiter holen, Wörterbuch erreichen, Opa Orbit nach einem Wort fragen). Drei schwierige Wörter im Text antippen und die Bedeutung aus dem Zusammenhang wählen, Check.',
      methodTip: 'Lies bei einem unbekannten Wort zuerst den Satz davor und den Satz danach. Hilft das nicht, schlag im Wörterbuch nach oder frag jemanden.',
      text: {
        title: 'Uranus: Der Planet, der auf der Seite liegt',
        paragraphs: [
          ['Der Uranus ist der siebte Planet von der Sonne aus.', 'Im Jahr 1781 entdeckt ihn der Forscher Wilhelm Herschel aus Hannover.', 'Herschel benutzt dafür ein Teleskop.', 'Mit diesem großen Fernrohr kann er sehr weit ins Weltall schauen.'],
          ['Der Uranus ist ein Eisriese.', 'So nennen Fachleute riesige Planeten, die sehr kalt sind und viel Wasser und Eis enthalten.', 'Der Uranus ist etwa viermal so breit wie die Erde.'],
          ['Jeder Planet dreht sich um seine eigene Achse.', 'Die Achse ist eine gedachte Linie durch die Mitte des Planeten.', 'Bei der Erde steht diese Achse nur ein bisschen schräg.', 'Der Uranus aber liegt auf der Seite und rollt wie eine Kugel um die Sonne.'],
          ['Der Uranus sieht blaugrün aus.', 'Das liegt an einem Gas namens Methan.', 'Methan schluckt das rote Licht der Sonne.', 'Übrig bleibt vor allem blaues und grünes Licht.'],
          ['Für eine Runde um die Sonne braucht der Uranus 84 Erdenjahre.', 'Jede Jahreszeit dauert dort etwa 21 Jahre.', 'Der Uranus hat dünne, dunkle Ringe und viele Monde.']
        ]
      },
      steps: [
        {
          type: 'leo', title: 'Willkommen beim Uranus!',
          lines: [
            'Hier lernst du den dritten Schritt: gründlich lesen und unbekannte Wörter klären.',
            'Du findest ein Wort, das du nicht kennst? Dann hast du drei Möglichkeiten:'
          ],
          list: [
            'Lies den Satz davor und den Satz danach. Oft steht dort die Erklärung.',
            'Schlag das Wort im Wörterbuch nach.',
            'Frag jemanden, zum Beispiel deine Lehrkraft oder ein anderes Kind.'
          ]
        },
        {
          type: 'scene', bg: 'uranus', title: 'Mission: Die schiefe Station',
          intro: 'Der Uranus liegt auf der Seite. In dieser Station ist deshalb alles ein bisschen schief. Das Logbuch-Terminal ist voller schwieriger Wörter.',
          goal: 'Das Terminal piept zufrieden: „Wörterbuch erkannt. Text wird geladen.“',
          items: { leiter: { name: 'Leiter', icon: 'leiter' }, buch: { name: 'Wörterbuch', icon: 'buch' } },
          hotspots: [
            { id: 'regal', name: 'Regal an der Wand', label: 'Regal', art: 'shelf', x: 6, y: 6, w: 30, h: 26,
              look: 'Weil hier alles schief ist, hängt das Regal ganz oben an der Wand. Darin steht ein Wörterbuch. Ich komme aber nicht dran.',
              after: 'Ein leeres Regal. Das Wörterbuch hast du schon.',
              takeNo: 'Zu hoch! Du bräuchtest etwas, auf das du steigen kannst.',
              talkNo: 'Du rufst hinauf. Das Wörterbuch antwortet nicht. Es kennt zwar viele Wörter, sagt aber keins.',
              use: { leiter: { text: 'Du stellst die Leiter an die Wand, kletterst hinauf und holst das Wörterbuch herunter.', give: 'buch', consume: true, flag: 'buch' } } },
            { id: 'kammer', name: 'Abstellkammer', label: 'Kammer', art: 'closet', x: 80, y: 16, w: 17, h: 64,
              look: 'In der Abstellkammer liegen Socken, ein Quietscheentchen und eine kleine Leiter.',
              after: 'Socken und ein Quietscheentchen. Die Leiter hast du schon.',
              take: { item: 'leiter', text: 'Du nimmst die Leiter. Das Quietscheentchen lässt du lieber hier.' },
              talkNo: 'Aus der Kammer kommt ein leises Quietschen. Das war wohl das Entchen.' },
            { id: 'orbit', name: 'Opa Orbit', label: 'Opa Orbit', art: 'person', color: '#2fa58a', skin: '#e0ac69', hair: '#e8e8e8', x: 40, y: 38, w: 15, h: 48,
              look: 'Das ist Opa Orbit. Er beobachtet den Himmel schon sein ganzes Leben lang.',
              takeNo: 'Opa Orbit möchte nicht in deinen Rucksack. Da drin ist es ihm zu eng.',
              talk: 'orbit' },
            { id: 'teleskop', name: 'Teleskop', art: 'telescope', x: 8, y: 48, w: 20, h: 42,
              look: 'Ein großes Fernrohr. Damit kann man sehr weit ins Weltall schauen. Gerade zeigt es auf die dünnen Ringe des Uranus.',
              takeNo: 'Das Teleskop ist viel zu groß für den Rucksack.',
              talkNo: 'Du sprichst in das Teleskop. Am anderen Ende hört dich niemand.' },
            { id: 'terminal', name: 'Logbuch-Terminal', label: 'Terminal', art: 'terminal', x: 60, y: 36, w: 16, h: 42,
              look: 'Auf dem Bildschirm steht: „Text gesperrt. Zugang nur mit Wörterbuch.“ Ein Terminal mit Prinzipien.',
              takeNo: 'Das Terminal ist festgeschraubt. Sogar hier, wo alles schief ist.',
              talkNo: 'Das Terminal sagt: „Bitte Wörterbuch auflegen.“ Mehr sagt es nicht.',
              use: { buch: { text: 'Du legst das Wörterbuch auf den Scanner.', goal: true } },
              useNo: 'Das Terminal blinkt rot. Es will ein Wörterbuch.' }
          ],
          dialogs: {
            orbit: { start: 'a', nodes: {
              a: { say: 'Na so was, Besuch! Ich bin Opa Orbit. Ich beobachte den Himmel schon seit 84 Jahren. Das ist genau ein Uranus-Jahr!', choices: [
                { t: 'Wie komme ich an das Wörterbuch?', reply: 'Das Regal hängt ganz oben an der Wand. Nimm die Leiter aus der Abstellkammer.' },
                { t: 'Was ist ein Teleskop?', reply: 'Ein großes Fernrohr! Siehst du? Wenn man ein Wort nicht kennt, darf man einfach nachfragen.' },
                { t: 'Warum ist hier alles schief?', reply: 'Weil der Uranus auf der Seite liegt. Man gewöhnt sich daran. Nur Suppe essen ist schwierig.' },
                { t: 'Danke, Opa Orbit!', reply: 'Gern geschehen. Und immer schön gründlich lesen!', end: true }
              ] }
            } }
          },
          hints: [
            'Frag Opa Orbit, wie du an das Wörterbuch kommst.',
            'In der Abstellkammer steht eine Leiter. Nimm sie und benutze sie mit dem Regal.',
            'Benutze das Wörterbuch mit dem Terminal.'
          ],
          solution: [{ h: 'kammer', a: 'take' }, { h: 'regal', a: 'use', item: 'leiter' }, { h: 'terminal', a: 'use', item: 'buch' }]
        },
        {
          type: 'words', title: 'Wörter klären',
          prompt: 'Lies den Text gründlich. Drei schwierige Wörter sind markiert. Tippe sie an und finde heraus, was sie bedeuten.',
          words: [
            { w: 'Teleskop', para: 1, s: 2, q: 'Was bedeutet Teleskop?',
              options: [
                { t: 'ein Raumschiff für Forscherinnen und Forscher' },
                { t: 'ein großes Fernrohr, mit dem man weit schauen kann', ok: true },
                { t: 'eine Landkarte vom Himmel' }
              ],
              fbOk: 'Richtig! Im Satz danach steht es: Mit diesem großen Fernrohr kann er sehr weit ins Weltall schauen.',
              fbNo: 'Noch nicht ganz. Lies den Satz nach dem Wort Teleskop noch einmal.' },
            { w: 'Eisriese', para: 2, s: 0, q: 'Was bedeutet Eisriese?',
              options: [
                { t: 'ein Riese aus einem Märchen' },
                { t: 'ein großer Eisberg im Meer' },
                { t: 'ein riesiger Planet, der sehr kalt ist und viel Wasser und Eis enthält', ok: true }
              ],
              fbOk: 'Richtig! Der Satz danach erklärt, was Fachleute einen Eisriesen nennen.',
              fbNo: 'Noch nicht ganz. Im Satz danach steht, was Fachleute so nennen.' },
            { w: 'Achse', para: 3, s: 0, q: 'Was bedeutet Achse?',
              options: [
                { t: 'eine gedachte Linie durch die Mitte des Planeten', ok: true },
                { t: 'ein Ring aus Staub um den Planeten' },
                { t: 'ein Weg, auf dem Raumschiffe fliegen' }
              ],
              fbOk: 'Richtig! Der Satz danach erklärt das Wort Achse genau.',
              fbNo: 'Noch nicht ganz. Lies den Satz nach dem Wort Achse noch einmal.' }
          ]
        },
        {
          type: 'mc', id: 'strategy', title: 'Wie hast du es geschafft?', prompt: 'Wo hast du die Erklärungen für die drei Wörter gefunden?',
          options: [
            { t: 'Auf einem Plakat im Klassenzimmer.', fb: 'Hier war kein Plakat nötig. Die Erklärung stand ganz in der Nähe der Wörter.' },
            { t: 'Die Wörter wurden gar nicht erklärt.', fb: 'Doch! Schau noch einmal: Die Erklärung steht jeweils direkt neben dem schwierigen Wort.' },
            { t: 'Im Text selbst, im Satz danach.', ok: true, fb: 'Genau! Oft erklärt der Text ein schwieriges Wort selbst. Deshalb liest du zuerst den Satz davor und den Satz danach.' }
          ]
        },
        { type: 'checkIntro' }
      ],
      check: [
        { id: 'ur1', para: 1, q: 'Wer entdeckt im Jahr 1781 den Uranus?',
          options: [{ t: 'der Forscher Wilhelm Herschel', ok: true }, { t: 'eine Raumsonde' }, { t: 'ein Astronaut auf dem Mond' }] },
        { id: 'ur2', para: 1, q: 'Was ist ein Teleskop?',
          options: [{ t: 'ein kleines Raumschiff' }, { t: 'ein großes Fernrohr', ok: true }, { t: 'ein heller Stern' }] },
        { id: 'ur3', para: 2, q: 'Wie breit ist der Uranus im Vergleich zur Erde?',
          options: [{ t: 'genauso breit' }, { t: 'nur halb so breit' }, { t: 'etwa viermal so breit', ok: true }] },
        { id: 'ur4', para: 3, q: 'Was ist das Besondere am Uranus?',
          options: [{ t: 'Er liegt auf der Seite und rollt um die Sonne.', ok: true }, { t: 'Er hat gar keine Achse.' }, { t: 'Er steht ganz still.' }] },
        { id: 'ur5', para: 4, q: 'Warum sieht der Uranus blaugrün aus?',
          options: [{ t: 'Er ist ganz mit Wasser bedeckt.' }, { t: 'Das Gas Methan schluckt das rote Licht.', ok: true }, { t: 'Er spiegelt das Licht der Erde.' }] },
        { id: 'ur6', para: 5, q: 'Wie lange braucht der Uranus für eine Runde um die Sonne?',
          options: [{ t: '88 Tage' }, { t: 'ein Erdenjahr' }, { t: '84 Erdenjahre', ok: true }] },
        { id: 'ur7', para: 0, q: 'Du findest ein Wort, das du nicht kennst. Was machst du zuerst?',
          options: [{ t: 'Ich lese den Satz davor und den Satz danach.', ok: true }, { t: 'Ich höre sofort auf zu lesen.' }, { t: 'Ich überspringe den ganzen Absatz.' }] },
        { id: 'ur8', para: 0, q: 'Der Text erklärt ein Wort nicht. Was kannst du dann tun?',
          options: [{ t: 'das Wort einfach weglassen' }, { t: 'im Wörterbuch nachschlagen oder jemanden fragen', ok: true }, { t: 'mir eine Bedeutung ausdenken' }] }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: 'neptun', nr: 4, name: 'Neptun', artikel: 'der Neptun', dativ: 'dem Neptun', ort: 'beim Neptun',
      skill: 'Schlüsselwörter markieren und Zwischenüberschriften finden', color: '#6f95ff',
      teacher: 'Mission „Sturm im Hangar“ (Logbuch-Seiten beschweren, Textmarker holen). Danach in zwei Absätzen höchstens drei Schlüsselwörter markieren, Vergleich mit LEOs Lösung (Treffer werden gezählt, andere sinnvolle Wörter werden anerkannt). Danach fünf Zwischenüberschriften zuordnen, Check.',
      methodTip: 'Schlüsselwörter sind die wichtigsten Wörter in einem Absatz. Eine Zwischenüberschrift sagt kurz, worum es im Absatz geht.',
      text: {
        title: 'Neptun: Der stürmische Planet',
        paragraphs: [
          ['Der Neptun ist der achte Planet in unserem Sonnensystem.', 'Kein anderer Planet ist so weit von der Sonne entfernt.', 'Ihr Licht braucht etwa vier Stunden bis zum Neptun.', 'Bis zur Erde braucht es nur ungefähr acht Minuten.'],
          ['Auf dem Neptun wehen die stärksten Winde im ganzen Sonnensystem.', 'Die Stürme sind viel schneller als jeder Sturm auf der Erde.', 'Sie rasen mit über 2000 Kilometern pro Stunde um den Planeten.'],
          ['Der Neptun sieht blau aus, ähnlich wie der Uranus.', 'Auch er ist ein Eisriese.', 'Weil die Sonne so weit weg ist, ist es dort sehr kalt.'],
          ['Der Neptun hat viele Monde.', 'Der größte Mond heißt Triton.', 'Triton kreist rückwärts um den Neptun.', 'Er läuft also in die andere Richtung, als sich der Planet dreht.'],
          ['Im Jahr 1989 fliegt die Raumsonde Voyager 2 am Neptun vorbei.', 'Sie schickt die ersten Fotos aus der Nähe zur Erde.', 'Keine andere Raumsonde kommt dem Neptun bisher so nah.']
        ]
      },
      steps: [
        {
          type: 'leo', title: 'Willkommen beim Neptun!',
          lines: [
            'Hier lernst du den vierten Schritt: Schlüsselwörter markieren und Zwischenüberschriften finden.',
            'Schlüsselwörter sind die wichtigsten Wörter in einem Absatz. Markiere pro Absatz höchstens drei.',
            'Eine Zwischenüberschrift sagt in wenigen Wörtern, worum es in einem Absatz geht.'
          ]
        },
        {
          type: 'scene', bg: 'neptun', title: 'Mission: Sturm im Hangar',
          intro: 'Auf dem Neptun wehen die stärksten Winde im Sonnensystem. Im Hangar wirbeln die Seiten unseres Logbuchs durch die Luft!',
          goal: 'Die Seiten liegen still und du hast einen Textmarker. Jetzt kannst du Schlüsselwörter markieren!',
          items: { gewicht: { name: 'Briefbeschwerer', icon: 'gewicht' }, marker: { name: 'Textmarker', icon: 'marker' } },
          hotspots: [
            { id: 'seiten', name: 'Wirbelnde Logbuch-Seiten', label: 'Seiten', art: 'papers', x: 34, y: 8, w: 30, h: 36,
              look: 'Die Seiten fliegen wild herum. So kann ich nichts lesen und schon gar nichts markieren.',
              takeNo: 'Du greifst nach den Seiten, aber der Wind ist schneller.',
              talkNo: '„Halt!“, rufst du. Die Seiten hören nicht auf dich.',
              use: {
                gewicht: { text: 'Du legst den Briefbeschwerer auf die Seiten. Sie bleiben liegen!', flag: 'still', consume: true },
                marker: { requires: 'still', fail: 'Die Seiten fliegen zu schnell. Erst müssen sie stillliegen.', text: 'Du hältst den Textmarker bereit.', goal: true }
              } },
            { id: 'regal', name: 'Regal', art: 'shelfweight', x: 4, y: 18, w: 22, h: 36,
              look: 'Im Regal liegt ein schwerer Briefbeschwerer. Er sieht aus wie ein kleiner Neptun.',
              after: 'Ein Regal mit Ersatzhelmen. Der Briefbeschwerer ist in deinem Rucksack.',
              take: { item: 'gewicht', text: 'Du nimmst den Briefbeschwerer. Ganz schön schwer!' },
              talkNo: 'Das Regal klappert im Wind. Das zählt wohl nicht als Antwort.' },
            { id: 'kasten', name: 'Werkzeugkasten', label: 'Werkzeug', art: 'toolbox', x: 6, y: 66, w: 20, h: 26,
              look: 'Im Werkzeugkasten liegt ein gelber Textmarker.',
              after: 'Schraubenschlüssel und Klebeband. Den Textmarker hast du schon.',
              take: { item: 'marker', text: 'Du nimmst den gelben Textmarker.' },
              talkNo: 'Der Werkzeugkasten schweigt. Werkzeug arbeitet lieber, als zu reden.' },
            { id: 'kapitaenin', name: 'Kapitänin Sturmwind', label: 'Kapitänin', art: 'person', color: '#3e7bff', skin: '#8d5524', hair: '#111111', x: 62, y: 40, w: 15, h: 48,
              look: 'Das ist Kapitänin Sturmwind. Ihr Helm sitzt fest, egal wie stark der Wind weht.',
              takeNo: 'Die Kapitänin bleibt an Bord. Sie muss den Hangar bewachen.',
              talk: 'kapitaenin' },
            { id: 'fenster', name: 'Fenster', art: 'window', scenery: 'storm', x: 79, y: 8, w: 18, h: 40,
              look: 'Draußen tobt ein Sturm aus blauen Wolken. Der Neptun ist wirklich der stürmische Planet.',
              takeNo: 'Das Fenster bleibt zu. Sonst fliegt hier gleich noch mehr herum.',
              talkNo: 'Draußen heult der Wind. Ob das eine Antwort war?' }
          ],
          dialogs: {
            kapitaenin: { start: 'a', nodes: {
              a: { say: 'Festhalten! Hier zieht es ein bisschen. Über 2000 Kilometer pro Stunde, um genau zu sein.', choices: [
                { t: 'Wie bekomme ich die Seiten wieder zusammen?', reply: 'Leg etwas Schweres darauf. Im Regal liegt mein Briefbeschwerer.' },
                { t: 'Was sind Schlüsselwörter?', reply: 'Die wichtigsten Wörter in einem Absatz. Höchstens drei pro Absatz, sonst ist am Ende alles gelb.' },
                { t: 'Wo ist der Mond Triton?', reply: 'Draußen! Er kreist rückwärts um den Neptun. Ein echter Dickkopf, genau wie ich.' },
                { t: 'Tschüss!', reply: 'Halt deinen Helm fest!', end: true }
              ] }
            } }
          },
          hints: [
            'Die Seiten müssen erst stillliegen. Was ist schön schwer? Frag die Kapitänin.',
            'Nimm den Briefbeschwerer aus dem Regal und benutze ihn mit den Seiten.',
            'Hol den Textmarker aus dem Werkzeugkasten und benutze ihn mit den Seiten.'
          ],
          solution: [{ h: 'regal', a: 'take' }, { h: 'seiten', a: 'use', item: 'gewicht' }, { h: 'kasten', a: 'take' }, { h: 'seiten', a: 'use', item: 'marker' }]
        },
        { type: 'read', title: 'Das Logbuch', prompt: 'Lies den Text über den Neptun. Danach markierst du Schlüsselwörter.' },
        {
          type: 'mark', title: 'Schlüsselwörter in Absatz 2', para: 2, max: 3,
          prompt: 'Markiere in Absatz 2 höchstens drei Schlüsselwörter. Tippe dafür auf ein Wort. Tippst du noch einmal darauf, ist die Markierung wieder weg.',
          model: ['stärksten', 'Winde', '2000'],
          good: ['Neptun', 'wehen', 'Sonnensystem', 'Stürme', 'schneller', 'Sturm', 'rasen', 'Kilometern', 'Stunde'],
          explain: 'Das Wichtigste in diesem Absatz: Auf dem Neptun wehen die stärksten Winde, mit über 2000 Kilometern pro Stunde.'
        },
        {
          type: 'mark', title: 'Schlüsselwörter in Absatz 4', para: 4, max: 3,
          prompt: 'Markiere jetzt in Absatz 4 höchstens drei Schlüsselwörter.',
          model: ['größte', 'Triton', 'rückwärts'],
          good: ['Neptun', 'Monde', 'Mond', 'kreist', 'Richtung', 'andere', 'viele'],
          explain: 'Das Wichtigste in diesem Absatz: Der größte Mond heißt Triton, und er kreist rückwärts.'
        },
        {
          type: 'headings', title: 'Zwischen­überschriften finden',
          prompt: 'Ordne jedem Absatz eine passende Zwischenüberschrift zu.',
          headings: ['Ganz weit draußen', 'Rasende Stürme', 'Blau und eiskalt', 'Der Mond Triton', 'Besuch von einer Raumsonde']
        },
        { type: 'checkIntro' }
      ],
      check: [
        { id: 'ne1', para: 1, q: 'Welcher Planet ist am weitesten von der Sonne entfernt?',
          options: [{ t: 'der Uranus' }, { t: 'der Merkur' }, { t: 'der Neptun', ok: true }] },
        { id: 'ne2', para: 1, q: 'Wie lange braucht das Sonnenlicht bis zum Neptun?',
          options: [{ t: 'etwa vier Stunden', ok: true }, { t: 'etwa acht Minuten' }, { t: 'etwa vier Tage' }] },
        { id: 'ne3', para: 2, q: 'Wie schnell sind die Stürme auf dem Neptun?',
          options: [{ t: 'etwa 50 Kilometer pro Stunde' }, { t: 'über 2000 Kilometer pro Stunde', ok: true }, { t: 'Auf dem Neptun gibt es keinen Wind.' }] },
        { id: 'ne4', para: 3, q: 'Warum ist es auf dem Neptun sehr kalt?',
          options: [{ t: 'Die Sonne ist sehr weit weg.', ok: true }, { t: 'Auf dem Neptun schneit es immer.' }, { t: 'Der Neptun hat keine Monde.' }] },
        { id: 'ne5', para: 4, q: 'Wie heißt der größte Mond des Neptuns?',
          options: [{ t: 'Charon' }, { t: 'Luna' }, { t: 'Triton', ok: true }] },
        { id: 'ne6', para: 5, q: 'Welche Raumsonde fliegt im Jahr 1989 am Neptun vorbei?',
          options: [{ t: 'New Horizons' }, { t: 'Voyager 2', ok: true }, { t: 'Apollo 11' }] },
        { id: 'ne7', para: 0, q: 'Was sind Schlüsselwörter?',
          options: [{ t: 'die wichtigsten Wörter in einem Absatz', ok: true }, { t: 'alle langen Wörter im Text' }, { t: 'die Wörter am Anfang jeder Zeile' }] },
        { id: 'ne8', para: 0, q: 'Wozu ist eine Zwischenüberschrift gut?',
          options: [{ t: 'Sie verrät, wie der Text endet.' }, { t: 'Sie zählt die Wörter im Absatz.' }, { t: 'Sie sagt kurz, worum es in einem Absatz geht.', ok: true }] }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: 'pluto', nr: 5, name: 'Pluto', artikel: 'der Pluto', dativ: 'dem Pluto', ort: 'auf dem Pluto',
      skill: 'Den Inhalt zusammenfassen', color: '#e8c3a2',
      teacher: 'Mission „Das Herz aus Eis“ (die lange Geschichte des Roboters Pip zusammenfassen, Tür auftauen). Danach aus drei Zusammenfassungen die beste wählen. In einer Zusammenfassung drei Sätze finden, die nicht hineingehören (Meinung, unwichtiges Detail, Präteritum), mit Begründung. Check.',
      methodTip: 'Eine Zusammenfassung ist kurz und enthält nur das Wichtigste. Sie steht im Präsens. Deine eigene Meinung gehört nicht hinein.',
      text: {
        title: 'Pluto: Ein Zwergplanet mit Herz',
        paragraphs: [
          ['Der Pluto ist sehr weit von der Sonne entfernt.', 'Von 1930 bis 2006 gilt er als neunter Planet.', 'Im Jahr 2006 entscheiden Fachleute: Der Pluto ist ein Zwergplanet.', 'Er ist sogar kleiner als unser Mond.'],
          ['Auf dem Pluto ist es eisig kalt.', 'Er besteht aus Gestein und Eis.', 'Für eine Runde um die Sonne braucht er 248 Erdenjahre.'],
          ['Im Jahr 2015 fliegt die Raumsonde New Horizons am Pluto vorbei.', 'Sie ist etwa so groß wie ein großes Klavier.', 'Ihre Reise dauert fast zehn Jahre.', 'Die Sonde macht viele Fotos und schickt sie zur Erde.'],
          ['Auf den Fotos entdecken Forscherinnen und Forscher eine riesige helle Fläche.', 'Sie hat die Form eines Herzens.', 'Die Fläche besteht vor allem aus Eis.', 'Am Rand des Herzens gibt es sogar hohe Berge aus Eis.'],
          ['Der Pluto hat mehrere Monde.', 'Der größte heißt Charon.', 'Er ist etwa halb so groß wie der Pluto.', 'Die beiden kreisen umeinander wie ein Tanzpaar.']
        ]
      },
      steps: [
        {
          type: 'leo', title: 'Willkommen auf dem Pluto!',
          lines: [
            'Hier lernst du den letzten Schritt: den Inhalt zusammenfassen.',
            'Eine gute Zusammenfassung ist kurz. Sie enthält nur das Wichtigste aus dem Text.',
            'Sie steht im Präsens, also in der Gegenwart. Deine eigene Meinung gehört nicht hinein.'
          ]
        },
        {
          type: 'scene', bg: 'pluto', title: 'Mission: Das Herz aus Eis',
          intro: 'Wir stehen auf dem Pluto, ganz nah am großen Herz aus Eis. Das Logbuch liegt in der Forschungsstation. Aber die Tür ist zugefroren.',
          goal: 'Die Wärmflasche taut das Eis. Die Tür geht auf und drinnen wartet das Logbuch!',
          items: { flasche: { name: 'Wärmflasche', icon: 'flasche' } },
          hotspots: [
            { id: 'tuer', name: 'Vereiste Tür', label: 'Tür', art: 'door', x: 5, y: 26, w: 20, h: 56,
              look: 'Die Tür der Forschungsstation ist komplett zugefroren. Mit etwas Warmem ginge sie bestimmt auf.',
              takeNo: 'Eine ganze Tür passt nicht in den Rucksack.',
              talkNo: '„Sesam, öffne dich!“ Die Tür bleibt zu. Das klappt nur in Märchen.',
              use: { flasche: { text: 'Du drückst die warme Flasche an das Eis.', goal: true } },
              useNo: 'Das bringt das Eis nicht zum Schmelzen.' },
            { id: 'pip', name: 'Eisroboter Pip', label: 'Pip', art: 'robot', x: 32, y: 56, w: 16, h: 34,
              look: 'Ein kleiner Roboter aus glänzendem Metall. Er redet gern. Sehr gern. Sehr, sehr gern.',
              takeNo: 'Pip kichert: „Ich bin doch kein Gepäck!“',
              talk: 'pip' },
            { id: 'herz', name: 'Eis-Herz', art: 'heart', x: 56, y: 56, w: 30, h: 32,
              look: 'Die riesige helle Fläche hat die Form eines Herzens. Sie besteht vor allem aus Eis. Am Rand stehen hohe Berge aus Eis.',
              takeNo: 'Das Herz ist größer als ein ganzes Land. Das passt nicht in den Rucksack.',
              talkNo: 'Das Eis-Herz schweigt. Aber es sieht sehr freundlich aus.' },
            { id: 'charon', name: 'Mond Charon', label: 'Charon', art: 'moon', x: 70, y: 5, w: 16, h: 30,
              look: 'Das ist Charon, der größte Mond des Plutos. Er ist etwa halb so groß wie der Pluto. Die beiden kreisen umeinander wie ein Tanzpaar.',
              takeNo: 'Einen ganzen Mond einpacken? Lieber nicht.',
              talkNo: 'Charon ist viel zu weit weg, um dich zu hören.' },
            { id: 'sonde', name: 'Modell der Raumsonde', label: 'Sonde', art: 'probe', x: 33, y: 10, w: 18, h: 32,
              look: 'Ein Modell der Raumsonde New Horizons. Die echte Sonde ist etwa so groß wie ein großes Klavier.',
              takeNo: 'Das Modell gehört der Station. Finger weg!',
              talkNo: 'Das Modell piept nicht einmal. Es ist ja nur ein Modell.' }
          ],
          dialogs: {
            pip: { start: 'a', nodes: {
              a: { say: 'Hallo, hallo! Ich bin Pip! Weißt du, was heute passiert ist? Zuerst bin ich aufgewacht, dann habe ich mein Metall poliert, dann habe ich Charon gewinkt, dann ist eine Schneeflocke vorbeigeflogen, sie war eher mittelgroß, und dann habe ich die Wärmflasche der Station gefunden, und dann …', choices: [
                { t: 'Kannst du das kurz zusammenfassen?', reply: 'Zusammenfassen? Puh, das kann ich nicht gut. Hilf mir!', go: 'b', hideIf: 'pipdone' },
                { t: 'Was ist das helle Herz da hinten?', reply: 'Eine riesige Fläche aus Eis in Form eines Herzens! Die Raumsonde New Horizons fotografiert sie im Jahr 2015.' },
                { t: 'Tschüss, Pip!', reply: 'Tschüss! Nächstes Mal erzähle ich dir den Rest. Er ist sehr lang.', end: true }
              ] },
              b: { say: 'Welcher Satz fasst meine Geschichte am besten zusammen?', choices: [
                { t: 'Eine Schneeflocke ist eher mittelgroß.', reply: 'Hm, das ist ein unwichtiges Detail. Versuch es noch einmal!' },
                { t: 'Ich finde Schneeflocken toll.', reply: 'Das ist eine Meinung. Die gehört nicht in eine Zusammenfassung!' },
                { t: 'Pip findet heute die Wärmflasche der Station.', reply: 'Genau! Kurz, nur das Wichtigste und im Präsens. Danke! Hier, nimm die Wärmflasche.', give: 'flasche', flag: 'pipdone', go: 'a' }
              ] }
            } }
          },
          hints: [
            'Pip redet viel. Vielleicht hat er etwas Nützliches gefunden.',
            'Bitte Pip, seine Geschichte zusammenzufassen. Wähle den Satz mit dem Wichtigsten.',
            'Benutze die Wärmflasche mit der vereisten Tür.'
          ],
          solution: [{ h: 'pip', a: 'talk', choices: ['Kannst du das kurz zusammenfassen?', 'Pip findet heute die Wärmflasche der Station.', 'Tschüss, Pip!'] }, { h: 'tuer', a: 'use', item: 'flasche' }]
        },
        { type: 'read', title: 'Das Logbuch', prompt: 'Lies den Text über den Pluto. Danach geht es um Zusammenfassungen.' },
        {
          type: 'mc', id: 'summary', title: 'Die beste Zusammenfassung', prompt: 'Welche Zusammenfassung ist die beste?', long: true,
          options: [
            { t: 'Die Raumsonde New Horizons ist etwa so groß wie ein großes Klavier. Ihre Reise dauert fast zehn Jahre. Sie macht viele Fotos und schickt sie zur Erde.',
              fb: 'Hier geht es fast nur um die Raumsonde. Das Wichtigste über den Pluto fehlt.' },
            { t: 'Der Pluto ist ein Zwergplanet weit draußen im Sonnensystem. Er ist kleiner als unser Mond und eisig kalt. Im Jahr 2015 fliegt die Raumsonde New Horizons an ihm vorbei. Auf ihren Fotos sieht man eine helle Fläche in Form eines Herzens. Sein größter Mond heißt Charon.',
              ok: true, fb: 'Genau! Diese Zusammenfassung ist kurz, enthält das Wichtigste und steht im Präsens.' },
            { t: 'Ich finde den Pluto super. Früher war er ein Planet, das war viel schöner. Eine Sonde flog dorthin und machte tolle Fotos.',
              fb: 'Hier stehen eigene Meinungen. Die Sätze sind in der Vergangenheit geschrieben, und vieles Wichtige fehlt.' }
          ]
        },
        {
          type: 'strike', title: 'Was gehört nicht hinein?',
          prompt: 'In dieser Zusammenfassung stehen drei Sätze, die nicht hineingehören. Tippe sie an.',
          hint: 'Achte auf eine eigene Meinung, auf ein unwichtiges Detail und auf die falsche Zeitform.',
          sentences: [
            { t: 'Der Text handelt vom Zwergplaneten Pluto.' },
            { t: 'Seit 2006 gilt der Pluto nicht mehr als Planet, sondern als Zwergplanet.' },
            { t: 'Ich finde, der Pluto sollte wieder ein Planet sein.', bad: 'Meinung', why: 'Das ist eine eigene Meinung. Sie gehört nicht in eine Zusammenfassung.' },
            { t: 'Im Jahr 2015 fliegt die Raumsonde New Horizons am Pluto vorbei und macht Fotos.' },
            { t: 'Die Raumsonde ist etwa so groß wie ein großes Klavier.', bad: 'Detail', why: 'Das stimmt zwar, ist aber ein unwichtiges Detail. In eine Zusammenfassung kommt nur das Wichtigste.' },
            { t: 'Auf den Fotos entdeckten Forscherinnen und Forscher eine Fläche in Form eines Herzens.', bad: 'Zeitform', why: 'Hier steht „entdeckten“. Das ist Präteritum, also Vergangenheit. In einer Zusammenfassung steht das Präsens: „entdecken“.' },
            { t: 'Der größte Mond des Plutos heißt Charon.' }
          ]
        },
        { type: 'checkIntro' }
      ],
      check: [
        { id: 'pl1', para: 1, q: 'Seit wann gilt der Pluto als Zwergplanet?',
          options: [{ t: 'seit dem Jahr 1930' }, { t: 'seit dem Jahr 2006', ok: true }, { t: 'seit dem Jahr 2015' }] },
        { id: 'pl2', para: 1, q: 'Wie groß ist der Pluto?',
          options: [{ t: 'Er ist größer als die Erde.' }, { t: 'Er ist so groß wie die Sonne.' }, { t: 'Er ist kleiner als unser Mond.', ok: true }] },
        { id: 'pl3', para: 2, q: 'Wie lange braucht der Pluto für eine Runde um die Sonne?',
          options: [{ t: '248 Erdenjahre', ok: true }, { t: '84 Erdenjahre' }, { t: '88 Tage' }] },
        { id: 'pl4', para: 3, q: 'Welche Raumsonde fliegt im Jahr 2015 am Pluto vorbei?',
          options: [{ t: 'Voyager 2' }, { t: 'New Horizons', ok: true }, { t: 'Apollo 11' }] },
        { id: 'pl5', para: 4, q: 'Welche Form hat die helle Fläche auf dem Pluto?',
          options: [{ t: 'die Form eines Sterns' }, { t: 'die Form eines Rings' }, { t: 'die Form eines Herzens', ok: true }] },
        { id: 'pl6', para: 5, q: 'Wie heißt der größte Mond des Plutos?',
          options: [{ t: 'Charon', ok: true }, { t: 'Triton' }, { t: 'Luna' }] },
        { id: 'pl7', para: 0, q: 'Was gehört nicht in eine Zusammenfassung?',
          options: [{ t: 'die wichtigsten Informationen' }, { t: 'deine eigene Meinung', ok: true }, { t: 'Sätze im Präsens' }] },
        { id: 'pl8', para: 0, q: 'In welcher Zeitform schreibst du eine Zusammenfassung?',
          options: [{ t: 'im Präteritum, also in der Vergangenheit' }, { t: 'im Futur, also in der Zukunft' }, { t: 'im Präsens, also in der Gegenwart', ok: true }] }
      ]
    }
  ]
};
