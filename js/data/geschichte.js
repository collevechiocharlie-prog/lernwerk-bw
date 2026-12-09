export const GESCHICHTE_DATA = {
  subjectId: 'geschichte',
  exams: [
    {
      id: 'j1_1',
      title: 'Klausur J 1.1',
      subtitle: 'Industrialisierung & Revolution 1848/49',
      totalVP: 30
    },
    {
      id: 'j1_2',
      title: 'Klausur J 1.2',
      subtitle: 'Novemberrevolution 1918/19 & Weimarer Republik',
      totalVP: 30
    }
  ],

  /* ============================================================
     1. QUELLEN-DETEKTIV (2 Original-Klausurquellen + 2 Prognosen)
     ============================================================ */
  sources: [
    {
      id: 'verbruderung_1849',
      examId: 'j1_1',
      isPrognosis: false,
      shortTab: 'J1.1 · Verbrüderung (1849)',
      tag: 'Echte Klausur J1.1 · M2 · 8 VP',
      title: 'Ursachen des Scheiterns der Revolution 1848/49',
      citation: 'Artikel der Arbeiterzeitung „Die Verbrüderung“ vom 27. Juli 1849 (Leipzig)',
      vocab: [
        { term: 'Proletariat', meaning: 'Arbeiter ohne eigenes Vermögen/Fabriken.' },
        { term: 'Despot', meaning: 'Brutaler Alleinherrscher.' },
        { term: 'Bourgeoisie', meaning: 'Reiches Bürgertum (Fabrikbesitzer, Bankiers).' },
        { term: 'Kartätschen', meaning: 'Kanonen-Munition gegen Menschenmengen.' }
      ],
      segments: [
        {
          id: 'v1',
          lines: 'Z. 1–3',
          text: 'Wer hat die Revolutionen der letzten Jahre gemacht, wer hat auf den Barrikaden gekämpft? Das Proletariat.',
          simple: 'Wer hat die Revolution gemacht und gekämpft? Die Arbeiter!'
        },
        {
          id: 'v2',
          lines: 'Z. 3–7',
          text: 'Wer sind die erbittersten Gegner der Revolutionen, an wessen Verrat, an wessen Feigheit sind alle jene großartigen Erhebungen der europäischen Nationen gescheitert?',
          simple: 'Wer hat die Revolution durch Verrat und Feigheit kaputt gemacht?'
        },
        {
          id: 'v3',
          lines: 'Z. 7–14',
          text: 'Nicht der Trotz wahnsinniger Despoten, nicht die Gewaltherrschaft der fürstlichen Bayonette hat unsre Revolutionen vernichtet; die Bourgeoisie war es […], die ihrem Götzen, dem Geldsacke, Ehre, Freiheit, alles opferte, und mit dem Blute von Tausenden der edelsten Söhne des Vaterlandes ihren ekelhaften Sieg befestigte.',
          simple: 'Nicht die Fürsten sind schuld, sondern das reiche Bürgertum! Für Geld hat es Freiheit und Ehre geopfert.'
        },
        {
          id: 'v4',
          lines: 'Z. 14–18',
          text: 'Deshalb traten sie sofort auf die Seite der fürstlichen Reaktion, von der sie hofften, dass sie auch sie mit Kartätschen [Munition] vor den drohenden Forderungen des beraubten, misshandelten Volkes schützen würde.',
          simple: 'Die Reichen gingen auf die Seite der Fürsten, damit das Militär sie vor den Forderungen der armen Arbeiter schützt.'
        },
        {
          id: 'v5',
          lines: 'Z. 19–22',
          text: 'Die Geschichte unserer beiden letzten Jahre ist eine fortgesetzte ununterbrochene Kette feiger Verrätereien vonseiten jener Bourgeoisie.',
          simple: 'Die letzten zwei Jahre waren ein einziger feiger Verrat des reichen Bürgertums.'
        },
        {
          id: 'v6',
          lines: 'Z. 22–26',
          text: 'Wäre dies nicht der Fall, hätte diese Bourgeoisie sich mit dem Kern des Volkes verbunden gegen die gottbegnadeten Standsrechtsfürsten, ich frage, wo wäre da noch ein fürstliches Individuum zu finden?',
          simple: 'Hätte das Bürgertum mit dem Volk zusammengehalten, wären die Fürsten längst weg!'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Formal',
          type: 'choice',
          prompt: 'An wen richtet sich dieser Artikel vom 27. Juli 1849 und welcher Standort (Perspektive) wird vertreten?',
          simplePrompt: 'Für wen ist dieser Artikel geschrieben – und auf wessen Seite steht der Autor?',
          options: [
            {
              text: 'An wohlhabende Fabrikanten (Bourgeoisie) aus neutral-liberaler Sicht',
              simpleText: 'An reiche Fabrikbesitzer (neutral geschrieben)',
              correct: false,
              feedback: 'Im Gegenteil: Die Bourgeoisie wird als Hauptfeind angegriffen.',
              simpleFeedback: 'Nein! Die Reichen werden im Text stark beschimpft.'
            },
            {
              text: 'An Arbeiter (Proletariat) aus klar parteiischer, arbeiterfreundlicher Perspektive',
              simpleText: 'An Arbeiter – der Autor steht klar auf Seite der Arbeiter',
              correct: true,
              feedback: 'Volle VP! „Die Verbrüderung“ war das Blatt der Allgemeinen Deutschen Arbeiterverbrüderung – der Autor spricht direkt aus Sicht des Proletariats.',
              simpleFeedback: 'Richtig! Es ist eine Arbeiterzeitung – komplett aus Sicht der Arbeiter.'
            },
            {
              text: 'An die Fürsten im Deutschen Bund als offizielle Regierungserklärung',
              simpleText: 'An die Fürsten als offizielle Nachricht',
              correct: false,
              feedback: 'Fürsten werden im Text abwertend als „wahnsinnige Despoten“ bezeichnet.',
              simpleFeedback: 'Nein, die Fürsten werden „wahnsinnige Despoten“ genannt.'
            }
          ]
        },
        {
          step: 'Schritt 2 · Beweis im Text',
          type: 'highlight',
          prompt: 'Klicke auf den Textabschnitt, in dem der Autor die Schuldfrage klar beantwortet und der Bourgeoisie reine Geldgier („Götzen, dem Geldsacke“) vorwirft.',
          simplePrompt: 'Tippe auf die Stelle, wo der Autor sagt: Das reiche Bürgertum ist schuld – wegen Geldgier!',
          targetSegmentId: 'v3',
          successFeedback: 'Treffer! In Z. 7–14 entlastet der Autor rhetorisch sogar die Fürsten, um die volle Schuld der Bourgeoisie und ihrem „Götzen, dem Geldsacke“ zuzuschreiben.',
          simpleSuccess: 'Volltreffer! Z. 7–14 nennt klar die Bourgeoisie als schuldig („Geldsack“).',
          hint: 'Suche nach der Metapher mit dem Geld („Geldsacke“).'
        },
        {
          step: 'Schritt 3 · Sprache & Wirkung',
          type: 'highlight',
          prompt: 'Klicke auf die Stelle, an der der Autor im Konjunktiv (Irrealis) + rhetorischer Frage behauptet, die Revolution hätte leicht siegen können.',
          simplePrompt: 'Tippe auf den Abschnitt am Ende: „Hätten sie zusammengehalten, gäbe es keine Fürsten mehr!“',
          targetSegmentId: 'v6',
          successFeedback: 'Stark! Durch „Wäre dies nicht der Fall … wo wäre da noch ein fürstliches Individuum zu finden?“ (Z. 22–26) verstärkt er die Empörung.',
          simpleSuccess: 'Stark! Z. 22–26 nutzt eine rhetorische Frage, um Wut zu wecken: Der Sieg war eigentlich leicht möglich.',
          hint: 'Schau ganz ans Ende des Textes (Z. 22–26).'
        },
        {
          step: 'Schritt 4 · Gesamtaussage',
          type: 'choice',
          prompt: 'Welche kurze Gesamtaussage trifft Teilaufgabe 3c (Schuldfrage + Standort) am präzisesten?',
          simplePrompt: 'Welche kurze Zusammenfassung (Aufgabe 3c) holt volle Punkte?',
          options: [
            {
              text: 'Der Autor erklärt neutral, dass sowohl Fürsten als auch Arbeiter taktische Fehler gemacht haben.',
              simpleText: 'Alle Seiten haben Fehler gemacht (neutral).',
              correct: false,
              feedback: 'Der Autor ist keineswegs neutral und gibt den Arbeitern keinerlei Schuld.',
              simpleFeedback: 'Falsch – der Autor gibt nur den Reichen die Schuld, nie den Arbeitern.'
            },
            {
              text: 'Aus Sicht des Proletariats trägt allein die feige, geldgierige Bourgeoisie die Schuld am Scheitern der Revolution, weil sie sich aus Angst vor sozialen Forderungen mit den Fürsten verbündete.',
              simpleText: 'Aus Arbeitersicht ist allein das reiche Bürgertum schuld: Aus Angst ums Geld verbündete es sich mit den Fürsten.',
              correct: true,
              feedback: 'Perfekte 3c-Antwort! Du benennst Schuldfrage, Motiv (Angst um Geld) UND den proletarischen Standort.',
              simpleFeedback: 'Perfekt! Schuldfrage + Grund (Geld) + Sichtweise (Arbeiter) sind drin.'
            },
            {
              text: 'Die Revolution scheiterte vor allem an den überlegenen Waffen („Bayonette“) der Fürsten.',
              simpleText: 'Die Waffen der Fürsten waren einfach zu stark.',
              correct: false,
              feedback: 'Vorsicht: Der Text sagt explizit „Nicht … die fürstlichen Bayonette“!',
              simpleFeedback: 'Falle! Im Text steht extra „NICHT die fürstlichen Bayonette“.'
            }
          ]
        }
      ]
    },
    {
      id: 'fw4_krone_1849',
      examId: 'j1_1',
      isPrognosis: true,
      shortTab: 'Prognose J1.1 · Kaiserkrone (1849)',
      tag: 'Klausur-Prognose J1.1 · Klassiker',
      title: 'Friedrich Wilhelm IV. lehnt die Kaiserkrone ab',
      citation: 'Aus einem privaten Brief des preußischen Königs Friedrich Wilhelm IV. an Ernst August (April 1849) & Ablehnung der Kaiserdeputation',
      vocab: [
        { term: 'Gottesgnadentum', meaning: 'Glaube, dass Könige ihre Macht direkt von Gott erhalten – nicht vom Volk.' },
        { term: 'Kaiserdeputation', meaning: 'Abgeordnete der Paulskirche, die dem König die Krone anboten.' },
        { term: 'Revolution von unten', meaning: 'Veränderung durch das Volk statt durch Fürsten.' }
      ],
      segments: [
        {
          id: 'k1',
          lines: 'Z. 1–4',
          text: 'Die Krone, die mir die Frankfurter Versammlung anbietet, ist in Wahrheit gar keine Krone, sondern ein eisernes Halsband der Knechtschaft.',
          simple: 'Die Krone aus der Paulskirche ist für mich keine echte Krone, sondern macht mich zum Gefangenen.'
        },
        {
          id: 'k2',
          lines: 'Z. 5–9',
          text: 'Denn eine echte Kaiserkrone kann nur von ebenbürtigen Fürsten und aus Gottes Gnaden verliehen werden – niemals aber aus den Händen einer aus der Revolution geborenen Volksvertretung.',
          simple: 'Eine echte Krone bekomme ich nur von Gott und anderen Fürsten – niemals von einem gewählten Parlament!'
        },
        {
          id: 'k3',
          lines: 'Z. 10–14',
          text: 'Wer eine solche „Krone aus der Gosse“ annimmt, macht sich zum Leibeigenen der Revolution und verleugnet das göttliche Recht der Monarchie.',
          simple: 'Wer diese „Krone aus dem Dreck“ nimmt, ordnet sich der Revolution unter und verrät das Königtum.'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Standort & Grundidee',
          type: 'highlight',
          prompt: 'Klicke auf die Textstelle, in der Friedrich Wilhelm IV. seine Ablehnung mit dem „Gottesgnadentum“ begründet.',
          simplePrompt: 'Tippe auf die Stelle, wo er sagt: Nur Gott und Fürsten dürfen mir eine Krone geben!',
          targetSegmentId: 'k2',
          successFeedback: 'Genau! Für den preußischen König war Volkssouveränität inakzeptabel – Legitimität kam für ihn nur „von Gottes Gnaden“ und von den Fürsten.',
          simpleSuccess: 'Richtig! Er lehnt Volkssouveränität komplett ab und pocht auf Gottesgnadentum.',
          hint: 'Schau in den mittleren Abschnitt (Z. 5–9).'
        },
        {
          step: 'Schritt 2 · Sprachmittel (Abwertung)',
          type: 'highlight',
          prompt: 'Finde die drastische Metapher, mit der der König die Krone des Parlaments verächtlich macht („aus der Gosse“).',
          simplePrompt: 'Tippe auf die Stelle mit dem beleidigenden Bild „Krone aus der Gosse“.',
          targetSegmentId: 'k3',
          successFeedback: 'Stark! „Krone aus der Gosse“ und „Leibeigener der Revolution“ drücken tiefste Verachtung gegenüber dem Parlament aus.',
          simpleSuccess: 'Treffer! „Krone aus der Gosse“ zeigt seine riesige Verachtung für die Paulskirche.',
          hint: 'Letzter Abschnitt (Z. 10–14).'
        },
        {
          step: 'Schritt 3 · Historische Folge (Kontext)',
          type: 'choice',
          prompt: 'Welche entscheidende Folge hatte diese Ablehnung im April 1849 für die Revolution?',
          simplePrompt: 'Was passierte direkt danach, als er „Nein“ sagte?',
          options: [
            {
              text: 'Die Paulskirchenverfassung und der Plan eines kleindeutschen Nationalstaats „von unten“ waren praktisch gescheitert.',
              simpleText: 'Die Paulskirchenverfassung scheiterte – es gab 1849 keinen deutschen Nationalstaat.',
              correct: true,
              feedback: 'Richtig! Ohne Preußen fehlte dem Parlament jede militärische und politische Macht zur Durchsetzung.',
              simpleFeedback: 'Genau! Ohne Preußen konnte die Paulskirche die Verfassung nicht durchsetzen.'
            },
            {
              text: 'Österreich übernahm sofort die Führung einer demokratischen Republik.',
              simpleText: 'Österreich gründete sofort eine Demokratie.',
              correct: false,
              feedback: 'Im Gegenteil: Österreich schlug die Revolution mit harter Gegenrevolution nieder.',
              simpleFeedback: 'Nein, Österreich bekämpfte die Revolution ebenfalls hart.'
            }
          ]
        }
      ]
    },
    {
      id: 'manifest_1848',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      shortTab: 'Lernzettel · Komm. Manifest (1848)',
      tag: 'Lernzettel J1.1 · Quellen-Beispiel',
      title: 'Marx & Engels: „Kommunistisches Manifest“ (1848)',
      citation: 'Karl Marx & Friedrich Engels: Manifest der Kommunistischen Partei (1848) – Beispiel aus deinem Lernzettel S. 5',
      vocab: [
        { term: 'Bourgeoisie', meaning: 'Besitzer der Produktionsmittel (Fabriken, Maschinen, Kapital).' },
        { term: 'Proletariat', meaning: 'Lohnarbeiter, die nur ihre eigene Arbeitskraft verkaufen können.' },
        { term: 'Arbeitsteilung', meaning: 'Zerlegung der Arbeit in immer kleinere, eintönige Handgriffe.' }
      ],
      segments: [
        {
          id: 'km1',
          lines: 'Z. 1–6',
          text: 'Die ganze Gesellschaft spaltet sich mehr und mehr in zwei große feindliche Lager, in zwei große, einander direkt gegenüberstehende Klassen: Bourgeoisie und Proletariat.',
          simple: 'Die Gesellschaft teilt sich immer stärker in zwei verfeindete Gruppen: reiche Fabrikbesitzer und arme Lohnarbeiter.'
        },
        {
          id: 'km2',
          lines: 'Z. 38–44',
          text: 'Durch die Ausdehnung der Maschinerie und die Teilung der Arbeit hat die Arbeit der Proletarier allen selbstständigen Charakter verloren. Der Arbeiter wird ein bloßes Zubehör der Maschine, von dem nur der einfachste, eintönigste, am leichtesten erlernbare Handgriff verlangt wird.',
          simple: 'Wegen der Maschinen und Arbeitsteilung ist der Arbeiter nicht mehr selbstständig – er ist nur noch ein „Anhängsel der Maschine“.'
        },
        {
          id: 'km3',
          lines: 'Z. 45–50',
          text: 'Die Kosten, die der Arbeiter verursacht, beschränken sich daher fast nur auf die Lebensmittel, die er zu seinem Unterhalt und zur Fortpflanzung seiner Rasse bedarf.',
          simple: 'Der Arbeiter bekommt gerade so viel Lohn, dass er überleben und weiterarbeiten kann.'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Einordnen',
          type: 'choice',
          prompt: 'Wie ordnest du diesen Text von 1848 formal richtig ein (Lernzettel S. 5)?',
          simplePrompt: 'Was für eine Quelle ist das Kommunistische Manifest (1848)?',
          options: [
            {
              text: 'Zeitgenössische politische Programmschrift von Karl Marx & Friedrich Engels (1848) aus stark parteiischer, antikapitalistischer Perspektive',
              simpleText: 'Eine zeitgenössische politische Kampfschrift von Marx & Engels (1848) – klar gegen Kapitalisten',
              correct: true,
              feedback: 'Volle VP! Du trennst sauber „zeitgenössische Quelle“ von einer späteren Darstellung und benennst den Standort.',
              simpleFeedback: 'Richtig! Zeitgenössische Quelle + klar parteiisch auf Seite der Arbeiter.'
            },
            {
              text: 'Neutrale historische Rückschau eines Historikers aus dem 20. Jahrhundert',
              simpleText: 'Ein neutraler Schulbuchtext aus dem 20. Jahrhundert',
              correct: false,
              feedback: 'Achtung (Lernzettel S. 5): Immer unterscheiden zwischen zeitgenössischer Quelle (1848) und späterer historischer Darstellung!',
              simpleFeedback: 'Nein! Der Text entstand direkt 1848 – also eine zeitgenössische Quelle.'
            }
          ]
        },
        {
          step: 'Schritt 2 · Sprachbild & Wirkung',
          type: 'highlight',
          prompt: 'Klicke auf die Passage mit dem berühmten Sprachbild aus deinem Lernzettel („bloßes Zubehör der Maschine“).',
          simplePrompt: 'Tippe auf die Stelle mit „bloßes Zubehör der Maschine“!',
          targetSegmentId: 'km2',
          successFeedback: 'Exakt wie im Lernzettel! Das Bild „bloßes Zubehör der Maschine“ (Z. 42–43) kehrt das Verhältnis von Mensch und Werkzeug um und zeigt den Verlust von Selbstständigkeit.',
          simpleSuccess: 'Volltreffer! Normalerweise steuert der Mensch das Werkzeug – hier ist es umgekehrt!',
          hint: 'Mittlerer Abschnitt (Z. 38–44).'
        },
        {
          step: 'Schritt 3 · Deuten & Grenzen prüfen',
          type: 'choice',
          prompt: 'Was zeigt diese Quelle besonders gut – und was blendet sie bewusst aus?',
          simplePrompt: 'Was zeigt der Text gut und was lässt er weg?',
          options: [
            {
              text: 'Sie zeigt eindrucksvoll die Entfremdung und Armut der Fabrikarbeiter, blendet aber das breite Bürgertum (Klein-/Bildungsbürger) sowie langfristige Fortschritte und Reformen bewusst aus.',
              simpleText: 'Zeigt die harte Fabrikarbeit sehr deutlich – blendet aber andere Gruppen (z. B. Kleinbürger) und spätere Verbesserungen aus.',
              correct: true,
              feedback: 'Perfekte Quellenkritik (Schritt 3 im Lernzettel)! Eine politische Streitschrift spitzt bewusst auf zwei Lager zu.',
              simpleFeedback: 'Super! Genau so prüft man eine Quelle kritisch.'
            },
            {
              text: 'Sie beweist objektiv, dass es 1848 in Deutschland überhaupt keine Bauern oder Handwerker mehr gab.',
              simpleText: 'Sie beweist, dass es 1848 keine Bauern mehr gab.',
              correct: false,
              feedback: 'Falsch! 1848 lebte noch ein Großteil der Deutschen auf dem Land – Marx & Engels spitzen bewusst zu.',
              simpleFeedback: 'Falsch – 1848 gab es noch sehr viele Bauern! Der Text übertreibt bewusst.'
            }
          ]
        }
      ]
    },
    {
      id: 'luxemburg_1918',
      examId: 'j1_2',
      isPrognosis: false,
      shortTab: 'J1.2 · Luxemburg (1918)',
      tag: 'Echte Klausur J1.2 · M1 · 19 VP',
      title: 'Rosa Luxemburg: „Die Nationalversammlung“',
      citation: 'Artikel von Rosa Luxemburg in „Die Rote Fahne“ (Spartakusbund) vom 20.11.1918',
      vocab: [
        { term: 'Die Rote Fahne', meaning: 'Zeitung des Spartakusbundes (später KPD) in Berlin.' },
        { term: 'Junker', meaning: 'Adlige Großgrundbesitzer (oft abwertend).' },
        { term: 'Kretinismus', meaning: 'Damals stark abwertend für „Dummheit/Beschränktheit“.' },
        { term: 'Nationalversammlung', meaning: 'Gewähltes Parlament (Gegenmodell zur Räterepublik).' }
      ],
      segments: [
        {
          id: 'l1',
          lines: 'Z. 1–7',
          text: 'Von der „Deutschen Tageszeitung“, der „Vossischen“ und dem „Vorwärts“ bis zur unabhängigen „Freiheit“ ertönt ein einmütiger Ruf nach der Nationalversammlung und ein ebenso einmütiger Angstschrei vor der Idee: die Macht in die Hände der Arbeiterklasse.',
          simple: 'Fast alle anderen Zeitungen rufen nach einem Parlament – weil sie Angst haben, dass die Arbeiter die Macht bekommen.'
        },
        {
          id: 'l2',
          lines: 'Z. 8–17',
          text: 'Das ganze „Volk“, die ganze „Nation“ soll dazu berufen werden, über die weiteren Schicksale der Revolution durch Mehrheitsbeschluss zu entscheiden. […] Auch unabhängige Führer stellen sich in dieser entscheidenden Frage mit den Wächtern des Kapitals in Reih und Glied. Sie wollen der Revolution […] die Gewaltanwendung, den Bürgerkrieg mit all seinen Schrecken ersparen.',
          simple: 'Sie wollen per Wahl abstimmen lassen, um Gewalt und Bürgerkrieg zu vermeiden – dabei stehen sie auf Seite der Kapitalisten.'
        },
        {
          id: 'l3',
          lines: 'Z. 18–26',
          text: 'Kleinbürgerliche Illusionen! Sie stellen sich den Verlauf der gewaltigsten sozialen Revolution, seit die Menschheit besteht, in der Form vor, dass verschiedene Gesellschaftsklassen zusammenkommen, eine schöne ruhige und „würdige“ Diskussion miteinander pflegen, sodann eine Abstimmung […] veranstalten.',
          simple: 'Naiver Traum! Sie glauben echt, Reiche und Arbeiter setzen sich brav hin, diskutieren nett und stimmen ab.'
        },
        {
          id: 'l4',
          lines: 'Z. 26–35',
          text: 'Wenn dann die Kapitalistenklasse sieht, dass sie in der Minderheit ist, erklärt sie als wohldisziplinierte parlamentarische Partei mit einem Seufzer: Nichts zu machen! Wir sehen, dass wir überstimmt worden sind. Wohlan, wir fügen uns und übergeben unsere gesamten Ländereien, Fabriken, Bergwerke, alle unsere feuersicheren Kassen und schönen Profite den Arbeitern.',
          simple: 'IRONIE: Als ob die Reichen nach einer Abstimmung brav seufzen würden: „Okay, ihr habt gewonnen, hier sind unsere Fabriken und unser ganzes Geld!“'
        },
        {
          id: 'l5',
          lines: 'Z. 36–51',
          text: 'Diese Herren Junker und Kapitalisten sind nur so lange ruhig, solange die Revolution brav ist, d. h. solange der Lebensnerv, die Schlagader der bürgerlichen Klassenherrschaft: das kapitalistische Privateigentum, das Lohnverhältnis, der Profit, unbehelligt bleibt. Geht es dem Profit an den Kragen, wird das Privateigentum ans Messer geliefert, dann hört die Gemütlichkeit auf. […] Wenn die Bourgeoisie ins Herz getroffen wird – und ihr Herz schlägt im Kassenschrank – wird sie auf Tod und Leben um ihre Herrschaft ringen.',
          simple: 'Die Reichen bleiben nur ruhig, solange ihr Geld sicher ist. Geht es an ihren Profit („ihr Herz schlägt im Kassenschrank“), kämpfen sie auf Tod und Leben!'
        },
        {
          id: 'l6',
          lines: 'Z. 52–68',
          text: 'Denn Bürgerkrieg ist nur ein anderer Name für Klassenkampf, und der Gedanke, den Sozialismus ohne Klassenkampf, durch parlamentarischen Mehrheitsbeschluss einführen zu können, ist eine lächerliche kleinbürgerliche Illusion. Was gewinnt man also durch diesen feigen Umweg der Nationalversammlung? Man stärkt die Position der Bourgeoisie, man schwächt und verwirrt durch leere Illusionen das Proletariat […] um sie zu einer bürgerlich demokratischen Revolution zu entmannen.',
          simple: 'Sozialismus per Wahl ist eine Illusion. Die Nationalversammlung hilft nur den Reichen und nimmt der Revolution ihre Kraft.'
        },
        {
          id: 'l7',
          lines: 'Z. 69–78',
          text: 'Wer heute zur Nationalversammlung greift, schraubt die Revolution bewusst oder unbewusst auf das historische Stadium bürgerlicher Revolutionen zurück […]. Keine Ausflüchte, keine Zweideutigkeiten, – die Würfel müssen fallen. Der parlamentarische Kretinismus war gestern eine Schwäche, ist heute eine Zweideutigkeit, wird morgen ein Verrat am Sozialismus sein.',
          simple: 'Schluss mit Ausreden! Wer jetzt die Nationalversammlung will, verrät morgen den Sozialismus!'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Formal (Lehrer-Falle!)',
          type: 'choice',
          prompt: 'An wen genau ist Luxemburgs Artikel in „Die Rote Fahne“ (20.11.1918) gerichtet?',
          simplePrompt: 'Wer genau sind die Leser von „Die Rote Fahne“? (Achtung: echte Klausur-Falle!)',
          options: [
            {
              text: 'Allgemein an alle Arbeiter und Bürger in Deutschland',
              simpleText: 'Einfach an alle Arbeiter',
              correct: false,
              feedback: 'Achtung, echte Klausur-Korrektur! „Arbeiter“ allein wurde als zu ungenau (ug) markiert.',
              simpleFeedback: 'Zu ungenau! Viele Arbeiter wählten MSPD. Die Lehrkraft wollte es genauer.'
            },
            {
              text: 'Gezielt an linksrevolutionäre Kräfte / Anhänger des Spartakusbundes',
              simpleText: 'An linksrevolutionäre Kräfte (Spartakusbund)',
              correct: true,
              feedback: 'Exakt! Die Rote Fahne war das Kampfblatt des Spartakusbundes – gerichtet an linksrevolutionäre Kräfte.',
              simpleFeedback: 'Exakt! „Die Rote Fahne“ war das Blatt der Linksrevolutionäre (Spartakusbund).'
            },
            {
              text: 'An die Redaktionen der „Vossischen Zeitung“ und des „Vorwärts“',
              simpleText: 'An die anderen Zeitungen',
              correct: false,
              feedback: 'Diese Zeitungen werden als politische Gegner angegriffen.',
              simpleFeedback: 'Nein, die anderen Zeitungen sind ihre politischen Gegner.'
            }
          ]
        },
        {
          step: 'Schritt 2 · Sprachanalyse (Ironie)',
          type: 'highlight',
          prompt: 'Klausur-Auftrag: „Gehen Sie an einem Beispiel auf die Sprache Luxemburgs ein.“ Klicke auf die Passage mit beißender Ironie / fiktiver Rede der Kapitalisten!',
          simplePrompt: 'Tippe auf die Ironie-Stelle, wo die Kapitalisten angeblich brav sagen: „Nichts zu machen, nehmt unser Geld!“',
          targetSegmentId: 'l4',
          successFeedback: 'Genial gefunden! In Z. 26–35 lässt Luxemburg die Kapitalisten ironisch seufzen, um eine friedliche Enteignung per Wahl lächerlich zu machen.',
          simpleSuccess: 'Super! Z. 26–35 macht den Gedanken einer friedlichen Abstimmung total lächerlich.',
          hint: 'Suche die Stelle mit „Nichts zu machen! … Wohlan, wir fügen uns“.'
        },
        {
          step: 'Schritt 3 · Metaphern-Check',
          type: 'highlight',
          prompt: 'Klicke auf die Textstelle mit den drastischen Körper- und Gewaltmetaphern („Schlagader“, „ans Messer geliefert“, „Herz schlägt im Kassenschrank“).',
          simplePrompt: 'Tippe auf die Stelle mit „ihr Herz schlägt im Kassenschrank“.',
          targetSegmentId: 'l5',
          successFeedback: 'Volle Punktzahl! „ihr Herz schlägt im Kassenschrank“ (Z. 47) verdichtet Luxemburgs Hauptargument bildhaft.',
          simpleSuccess: 'Treffer! Das Bild zeigt sofort: Für Reiche zählt nur ihr Geld.',
          hint: 'Schau in die Mitte des Textes (Z. 36–51).'
        },
        {
          step: 'Schritt 4 · Historischer Kontext',
          type: 'choice',
          prompt: 'Welche historischen Fakten MÜSSEN im 3. Analyseschritt (Historischer Kontext) unbedingt vorkommen?',
          simplePrompt: 'Welche historischen Fakten gehören unbedingt in den Kontext?',
          options: [
            {
              text: '9.11.1918 (Novemberrevolution), Übergangsregierung (Rat der Volksbeauftragten aus MSPD/USPD), Streit: parlamentarische Nationalversammlung vs. sozialistische Räterepublik',
              simpleText: '9.11.1918 (Revolution) + Übergangsregierung (MSPD/USPD) + Streit: Parlament vs. Räterepublik',
              correct: true,
              feedback: '100% Klausur-Treffer! Genau diese Anker standen am Rand der Klausur.',
              simpleFeedback: 'Perfekt! Genau diese 3 Punkte bringen im Kontext volle VP.'
            },
            {
              text: 'Weltwirtschaftskrise 1929, Präsidialkabinette und Machtergreifung Hitlers 1933',
              simpleText: 'Weltwirtschaftskrise 1929 und Hitler 1933',
              correct: false,
              feedback: 'Das ist über 10 Jahre später! Der Text ist vom 20. November 1918.',
              simpleFeedback: 'Viel zu spät! Der Artikel ist vom 20.11.1918.'
            }
          ]
        },
        {
          step: 'Schritt 5 · Zuspitzung (Klimax)',
          type: 'highlight',
          prompt: 'Finde den Schlussabschnitt mit der dreistufigen Steigerung (Klimax): „gestern … heute … morgen“.',
          simplePrompt: 'Tippe auf das Ende mit der Steigerung „gestern … heute … morgen“.',
          targetSegmentId: 'l7',
          successFeedback: 'Boom! Die Klimax (Z. 76–78) + „die Würfel müssen fallen“ erzeugen maximalen Handlungsdruck.',
          simpleSuccess: 'Geschafft! Die Steigerung am Schluss zwingt die Leser zur Entscheidung.',
          hint: 'Letzter Absatz (Z. 69–78).'
        }
      ]
    },
    {
      id: 'doppelausrufung_1918',
      examId: 'j1_2',
      isPrognosis: true,
      shortTab: 'Prognose J1.2 · 9.11.1918 Reden',
      tag: 'Klausur-Prognose J1.2 · Sehr häufig!',
      title: 'Doppelte Ausrufung der Republik (9.11.1918)',
      citation: 'Vergleich der Reden von Philipp Scheidemann (MSPD, Reichstag) und Karl Liebknecht (Spartakusbund, Stadtschloss) am 9. November 1918',
      vocab: [
        { term: 'MSPD', meaning: 'Mehrheits-SPD (Ebert, Scheidemann) – für parlamentarische Demokratie.' },
        { term: 'Spartakusbund', meaning: 'Radikal linke Gruppe (Liebknecht, Luxemburg) – für sozialistische Räterepublik.' }
      ],
      segments: [
        {
          id: 'd1',
          lines: 'Scheidemann (14 Uhr)',
          text: 'Arbeiter und Soldaten! Das Alte und Morsche, die Monarchie ist zusammengebrochen. Es lebe das Neue; es lebe die deutsche Republik! […] Sorgt dafür, dass die neue deutsche Republik durch nichts befleckt werde. Seid einig, treu und pflichtbewusst!',
          simple: 'SCHEIDEMANN (MSPD): Die Monarchie ist vorbei! Es lebe die deutsche Republik! Bleibt ruhig, friedlich und geordnet!'
        },
        {
          id: 'd2',
          lines: 'Liebknecht (16 Uhr)',
          text: 'Parteigenossen! Ich proklamiere die freie sozialistische Republik Deutschland, die alle Stämme umfassen soll, in der es keine Knechte mehr geben wird! […] Die Herrschaft des Kapitalismus, der Europa in ein Leichenfeld verwandelt hat, ist gebrochen!',
          simple: 'LIEBKNECHT (Spartakus): Ich rufe die sozialistische Republik aus! Schluss mit dem Kapitalismus, der den Krieg verursacht hat!'
        },
        {
          id: 'd3',
          lines: 'Liebknecht (Forts.)',
          text: 'Alle Gewalt in die Hände der Arbeiter- und Soldatenräte! Wir müssen alle Kräfte anspannen, um die Regierung der Arbeiter und Soldaten aufzubauen!',
          simple: 'LIEBKNECHT: Alle Macht gehört den Arbeiter- und Soldatenräten – kein bürgerliches Parlament!'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Zwei politische Ziele',
          type: 'choice',
          prompt: 'Worin liegt der zentrale Gegensatz zwischen Scheidemann (14 Uhr) und Liebknecht (16 Uhr)?',
          simplePrompt: 'Was ist der wichtigste Unterschied zwischen den beiden Reden?',
          options: [
            {
              text: 'Scheidemann will eine parlamentarische Demokratie mit Ruhe und Ordnung; Liebknecht will eine sozialistische Räterepublik ohne Kapitalismus.',
              simpleText: 'Scheidemann will Demokratie + Ruhe & Ordnung; Liebknecht will Sozialismus + Räte statt Parlament.',
              correct: true,
              feedback: 'Volle VP! Genau dieser Richtungsstreit prägte die gesamte Revolutionsphase 1918/19.',
              simpleFeedback: 'Genau richtig! Demokratie (MSPD) vs. Räterepublik (Spartakus).'
            },
            {
              text: 'Scheidemann wollte den Kaiser im Amt behalten, Liebknecht nicht.',
              simpleText: 'Scheidemann wollte den Kaiser behalten.',
              correct: false,
              feedback: 'Nein! Scheidemann erklärt selbst: „die Monarchie ist zusammengebrochen“.',
              simpleFeedback: 'Nein, Scheidemann sagt selbst, die Monarchie ist vorbei.'
            }
          ]
        },
        {
          step: 'Schritt 2 · Beweis für Räterepublik',
          type: 'highlight',
          prompt: 'Klicke auf die Textstelle, die direkt zeigt, welche Staatsform Liebknecht anstelle eines Parlaments fordert.',
          simplePrompt: 'Tippe auf die Stelle, wo Liebknecht alle Macht für die Räte fordert.',
          targetSegmentId: 'd3',
          successFeedback: 'Treffer! „Alle Gewalt in die Hände der Arbeiter- und Soldatenräte!“ ist die Kernparole der Räterepublik.',
          simpleSuccess: 'Genau! „Alle Gewalt in die Hände der Räte“ = Räterepublik.',
          hint: 'Letzter Abschnitt (Liebknecht Forts.).'
        },
        {
          step: 'Schritt 3 · Warum rief Scheidemann so schnell aus?',
          type: 'choice',
          prompt: 'Historischer Kontext: Warum rief Scheidemann die Republik spontan vom Reichstag aus (obwohl Ebert eigentlich wütend darüber war)?',
          simplePrompt: 'Warum hat Scheidemann sich so beeilt (2 Stunden vor Liebknecht)?',
          options: [
            {
              text: 'Er wollte Liebknecht zuvorkommen, damit nicht eine sozialistische Räterepublik als Erstes ausgerufen wird.',
              simpleText: 'Er wollte schneller sein als Liebknecht, um eine Räterepublik zu verhindern.',
              correct: true,
              feedback: 'Perfektes Kontextwissen! Ebert wollte die Staatsform eigentlich erst der Nationalversammlung überlassen, aber Scheidemann handelte aus Angst vor Liebknecht sofort.',
              simpleFeedback: 'Richtig! Scheidemann wollte Liebknecht unbedingt zuvorkommen.'
            },
            {
              text: 'Weil der Kaiser ihm einen schriftlichen Befehl dazu gegeben hatte.',
              simpleText: 'Weil der Kaiser es befohlen hat.',
              correct: false,
              feedback: 'Wilhelm II. war bereits abgedankt und floh ins Exil in die Niederlande.',
              simpleFeedback: 'Nein, der Kaiser hatte abgedankt und floh in die Niederlande.'
            }
          ]
        }
      ]
    }
  ],

  /* ============================================================
     2. ERÖRTERUNGS-WAAGE (2 Original-Klausuren + 2 Prognosen!)
     ============================================================ */
  eroerterungen: [
    {
      id: 'rev_1848',
      examId: 'j1_1',
      isPrognosis: false,
      vp: 13,
      shortTab: 'J1.1 · 1848/49 gescheitert? (13 VP)',
      question: 'Erörtern Sie, ob die Revolution 1848/49 gescheitert ist oder nicht.',
      simpleQuestion: 'War die Revolution 1848/49 ein Misserfolg (Pro) oder gab es Erfolge (Contra)?',
      sideLabels: {
        pro: 'Pro (Gescheitert)',
        contra: 'Contra (Teilerfolge)',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'e1',
          text: 'Die Gegenrevolution siegte; radikale Demokraten wurden verfolgt, verhaftet oder vertrieben.',
          simpleText: 'Die Fürsten siegten mit dem Militär. Demokraten wurden verhaftet oder vertrieben.',
          category: 'pro',
          explanation: 'Kurzfristig setzten sich die alten fürstlichen Mächte militärisch durch.',
          simpleExplanation: 'Kurzfristig gewannen die Fürsten wieder die Macht.'
        },
        {
          id: 'e2',
          text: 'Bauernbefreiung: Die Bauern wurden endgültig von Grundherrschaft und Feudallasten befreit.',
          simpleText: 'Bauernbefreiung: Bauern waren endlich frei von den alten Feudalpflichten.',
          category: 'contra',
          explanation: 'Starkes Contra-Argument! Die Abschaffung der feudalen Abhängigkeiten blieb dauerhaft bestehen.',
          simpleExplanation: 'Echter Erfolg! Die Bauernbefreiung blieb dauerhaft.'
        },
        {
          id: 'e3',
          text: 'Die Paulskirchenverfassung diente später als Vorlage für die Weimarer Verfassung (1919) und das Grundgesetz (1949).',
          simpleText: 'Die Paulskirchenverfassung wurde Vorbild für 1919 und unser Grundgesetz heute.',
          category: 'contra',
          explanation: 'Langfristiger Erfolg: Grundrechte, Gewaltenteilung und Föderalismus wirkten bis heute fort.',
          simpleExplanation: 'Langfristig riesig: Grundrechte & Gewaltenteilung gelten bis heute.'
        },
        {
          id: 'e4',
          text: 'In der Paulskirchenverfassung von 1849 hatte der Kaiser ein absolutes Veto-Recht über den Bundesrat und entschied allein.',
          simpleText: 'In der Paulskirchenverfassung 1849 hatte der Kaiser allein das Veto-Recht im Bundesrat.',
          category: 'trap',
          explanation: 'KLAUSUR-FALLE! Das war die Reichsverfassung von 1871 – 1849 hatte der Kaiser nur ein aufschiebendes Veto und lehnte die Krone ab!',
          simpleExplanation: 'FALLE! Das verwechselt 1849 (Paulskirche) mit 1871 (Kaiserreich)!'
        },
        {
          id: 'e5',
          text: 'Es entstand kein deutscher Nationalstaat (Friedrich Wilhelm IV. lehnte die Kaiserkrone ab).',
          simpleText: 'Kein geeintes Deutschland: Der preußische König lehnte die Kaiserkrone ab.',
          category: 'pro',
          explanation: 'Zentrales Ziel der Revolution („Einheit“) wurde 1849 klar verfehlt.',
          simpleExplanation: 'Das Hauptziel „Deutscher Nationalstaat“ wurde 1849 verfehlt.'
        },
        {
          id: 'e6',
          text: 'Soziale Gleichheit wurde nicht erreicht und Frauen blieben weiterhin komplett vom Wahlrecht ausgeschlossen.',
          simpleText: 'Arbeiter blieben arm und Frauen durften weiter nicht wählen.',
          category: 'pro',
          explanation: 'Wichtige Differenzierung: Sowohl Arbeiter/Bauern als auch Frauen gingen politisch leer aus.',
          simpleExplanation: 'Wichtig als Beispiel: Arbeiter und Frauen gingen leer aus.'
        },
        {
          id: 'e7',
          text: 'Erste politische Parteien, Vereine und eine politische Öffentlichkeit entstanden dauerhaft.',
          simpleText: 'Erste politische Parteien und Zeitungen entstanden und blieben erhalten.',
          category: 'contra',
          explanation: 'Die Politisierung der Gesellschaft ließ sich nach 1848/49 nicht mehr rückgängig machen.',
          simpleExplanation: 'Menschen begannen dauerhaft, sich politisch zu organisieren.'
        }
      ],
      fazitQuiz: {
        prompt: 'Wähle das beste begründete Fazit (ohne Punktabzug wegen „ug – ungenau“!):',
        simplePrompt: 'Welches Fazit holt volle Punkte (ohne „ungenau“-Abzug)?',
        options: [
          {
            text: 'Abschließend kann man sagen, dass die Revolution gescheitert ist, weil manche Bevölkerungsgruppen mit den Ergebnissen nicht zufrieden waren.',
            simpleText: 'Sie ist gescheitert, weil manche Gruppen unzufrieden waren.',
            correct: false,
            feedback: 'Lehrer-Kritik: „ug – Welche Bevölkerungsgruppen? Konkrete Beispiele nennen!“ Außerdem fehlt die langfristige Perspektive.',
            simpleFeedback: 'Zu ungenau! Immer konkret nennen, WER unzufrieden war (Arbeiter, Frauen, Demokraten).'
          },
          {
            text: 'Aus zeitgenössischer Sicht scheiterte die Revolution 1848/49 weitgehend, da weder ein Nationalstaat entstand noch die Forderungen von Arbeitern, radikalen Demokraten und Frauen erfüllt wurden. Langfristig war sie jedoch ein wichtiger Wegbereiter, weil Bauernbefreiung sowie Grundrechts- und Verfassungsideen (Paulskirche) bis ins Grundgesetz fortwirken.',
            simpleText: 'Kurzfristig gescheitert (kein Nationalstaat; Arbeiter, Demokraten & Frauen gingen leer aus). Langfristig wichtig (Bauernbefreiung & Grundrechte wirken bis ins Grundgesetz).',
            correct: true,
            feedback: '13/13 VP Niveau! Differenzierung nach kurzfristig vs. langfristig, konkrete Gruppen & Beispiele genannt.',
            simpleFeedback: 'Perfekt! Kurzfristig vs. langfristig getrennt + konkrete Gruppen genannt.'
          }
        ]
      }
    },
    {
      id: 'ind_soziale_frage',
      examId: 'j1_1',
      isPrognosis: true,
      vp: 10,
      shortTab: 'Prognose J1.1 · Industrialisierung Fluch/Segen?',
      question: 'Klausur-Prognose: Erörtern Sie, ob die Industrialisierung für die Bevölkerung eher Fortschritt oder Elend bedeutete.',
      simpleQuestion: 'Prognose J1.1: War die Industrialisierung eher Fortschritt (Pro) oder Elend (Contra)?',
      sideLabels: {
        pro: 'Pro (Fortschritt)',
        contra: 'Contra (Elend)',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'i1',
          text: 'Massenproduktion, Eisenbahn und neue Technik machten Güter langfristig billiger und erhöhten Mobilität und Lebensstandard.',
          simpleText: 'Fabriken und Eisenbahn machten Waren langfristig günstiger und Reisen viel schneller.',
          category: 'pro',
          explanation: 'Langfristiger wirtschaftlicher Fortschritt und Überwindung klassischer Hungerkrisen.',
          simpleExplanation: 'Langfristig stieg der Wohlstand durch Technik und Handel.'
        },
        {
          id: 'i2',
          text: 'Pauperismus & Soziale Frage: 14–16 Stunden Arbeitstage, Hungerlöhne, Kinderarbeit und elende Mietskasernen.',
          simpleText: 'Elend („Soziale Frage“): 14–16 Stunden Arbeit, Hungerlöhne, Kinderarbeit, enge Wohnungen.',
          category: 'contra',
          explanation: 'Zentrale Schattenseite der Frühindustrialisierung – unbedingt die Fachbegriffe „Soziale Frage“ & „Pauperismus“ nennen!',
          simpleExplanation: 'Kernproblem der Anfangszeit: „Soziale Frage“ und „Pauperismus“.'
        },
        {
          id: 'i3',
          text: 'Es gab zunächst keine Kranken-, Unfall- oder Rentenversicherung – Krankheit bedeutete sofortige Armut.',
          simpleText: 'Keine Versicherungen: Wer krank wurde, verlor sofort Job und Geld.',
          category: 'contra',
          explanation: 'Fehlende soziale Absicherung (erst ab den 1880er Jahren führte Bismarck Sozialgesetze ein).',
          simpleExplanation: 'Sozialversicherungen kamen erst viel später (Bismarck, 1880er).'
        },
        {
          id: 'i4',
          text: 'Schon in den 1830er Jahren bekamen alle Fabrikarbeiter bezahlten Urlaub und eine 40-Stunden-Woche.',
          simpleText: 'Ab 1830 hatten Fabrikarbeiter schon 40-Stunden-Woche und bezahlten Urlaub.',
          category: 'trap',
          explanation: 'FALSCH! Der 8-Stunden-Tag kam erst nach der Novemberrevolution 1918.',
          simpleExplanation: 'Falle! Der 8-Stunden-Tag kam erst 1918.'
        },
        {
          id: 'i5',
          text: 'Arbeiter schlossen sich in Gewerkschaften und Arbeiterparteien zusammen und erkämpften später Sozialgesetze und Arbeitsrechte.',
          simpleText: 'Arbeiter gründeten Gewerkschaften und erkämpften langfristig bessere Rechte.',
          category: 'pro',
          explanation: 'Wichtige langfristige Folge: Entstehung der modernen Arbeiterbewegung und Sozialstaatlichkeit.',
          simpleExplanation: 'Langfristig entstanden Gewerkschaften und der Sozialstaat.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches abwägende Fazit überzeugt in einer BW-Klausur?',
        simplePrompt: 'Welches Fazit ist am besten abgewogen?',
        options: [
          {
            text: 'Kurzfristig bedeutete die Industrialisierung für viele Arbeiterfamilien extremes Elend (Kinderarbeit, Pauperismus, fehlende Absicherung). Langfristig schuf sie jedoch die Grundlagen für modernen Wohlstand, Mobilität und – durch den Druck der Arbeiterbewegung – den Sozialstaat.',
            simpleText: 'Am Anfang war es für Arbeiter brutales Elend (Kinderarbeit, Hungerlöhne). Langfristig brachte es Wohlstand, moderne Technik und später den Sozialstaat.',
            correct: true,
            feedback: 'Top-Fazit! Wieder glänzt die zeitliche Differenzierung (kurzfristig vs. langfristig).',
            simpleFeedback: 'Stark! Kurzfristig (Elend) vs. langfristig (Wohlstand) sauber getrennt.'
          },
          {
            text: 'Die Industrialisierung war ausschließlich schlecht für alle Menschen.',
            simpleText: 'Es war einfach nur schlecht für alle.',
            correct: false,
            feedback: 'Zu einseitig – ignoriert Bürgertum, technischen Fortschritt und langfristige Entwicklung.',
            simpleFeedback: 'Zu einseitig! Es gab auch große langfristige Fortschritte.'
          }
        ]
      }
    },
    {
      id: 'reichsgruendung_1871',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      vp: 12,
      shortTab: 'Lernzettel · 1871: 1848 erfüllt?',
      question: 'Lernzettel J1.1: Inwiefern erfüllte die Reichsgründung 1871 die Forderungen von 1848/49?',
      simpleQuestion: 'Lernzettel J1.1: Hat das Kaiserreich 1871 die Ziele von 1848 erfüllt (Pro) oder nicht (Contra)?',
      sideLabels: {
        pro: 'Pro (Erfüllt)',
        contra: 'Contra (Defizite)',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'r1',
          text: 'Die nationale Einheit gelang als kleindeutscher Bundesstaat unter preußischer Führung (18. Januar 1871 in Versailles).',
          simpleText: 'Deutschland wurde endlich ein geeinter Nationalstaat (18.1.1871, kleindeutsch ohne Österreich).',
          category: 'pro',
          explanation: 'Das Ziel „Einheit“ aus 1848/49 wurde verwirklicht – allerdings „von oben“ durch Bismarck und die Fürsten.',
          simpleExplanation: 'Ziel „Einheit“ geschafft – aber „von oben“ statt vom Volk.'
        },
        {
          id: 'r2',
          text: 'Der Reichstag wurde von Männern ab 25 allgemein, direkt, frei, gleich und geheim gewählt und musste Gesetzen zustimmen.',
          simpleText: 'Männer ab 25 wählten den Reichstag allgemein & gleich – und ohne Reichstag gab es keine Gesetze.',
          category: 'pro',
          explanation: 'Echte parlamentarische Mitwirkung an der Gesetzgebung und am Haushalt!',
          simpleExplanation: 'Wichtiger Fortschritt: Der Reichstag durfte bei Gesetzen mitbestimmen.'
        },
        {
          id: 'r3',
          text: 'Die Reichsverfassung von 1871 enthielt KEINEN eigenen Grundrechtskatalog (anders als die Paulskirchenverfassung 1849).',
          simpleText: 'In der Verfassung von 1871 fehlte ein eigener Grundrechtskatalog!',
          category: 'contra',
          explanation: 'Zentraler Unterschied zu 1848/49: Viele Liberale stellten 1871 „Einheit vor Freiheit“.',
          simpleExplanation: 'Großes Minus gegenüber 1849: Keine eigenen Grundrechte in der Verfassung.'
        },
        {
          id: 'r4',
          text: 'Der Kaiser ernannte den Reichskanzler und befehligte das Militär – der Reichstag konnte den Kanzler per Misstrauensvotum NICHT absetzen.',
          simpleText: 'Der Kaiser bestimmte Kanzler & Militär. Der Reichstag konnte den Kanzler nicht abwählen!',
          category: 'contra',
          explanation: 'Kernmerkmal des obrigkeitsstaatlichen Systems: Keine parlamentarische Verantwortlichkeit der Regierung.',
          simpleExplanation: 'Macht blieb oben beim Kaiser – keine echte parlamentarische Demokratie.'
        },
        {
          id: 'r5',
          text: 'Im Bundesrat konnte Preußen Verfassungsänderungen blockieren; im Preußischen Landtag galt das ungleiche Dreiklassenwahlrecht, und Frauen blieben überall ausgeschlossen.',
          simpleText: 'Preußen konnte im Bundesrat blockieren, hatte das ungleiche Dreiklassenwahlrecht und Frauen durften nirgends wählen.',
          category: 'contra',
          explanation: 'Starke preußische Dominanz und massive politische Ungleichheit.',
          simpleExplanation: 'Reiche Steuerzahler hatten in Preußen viel mehr Einfluss; Frauen gar keinen.'
        },
        {
          id: 'r6',
          text: '1871 entstand durch eine friedliche Volksabstimmung eine parlamentarische Republik mit Frauenwahlrecht.',
          simpleText: '1871 wurde per Volksabstimmung eine Republik mit Frauenwahlrecht gegründet.',
          category: 'trap',
          explanation: 'FALSCH! 1871 war eine „Revolution von oben“ (nach 3 Einigungskriegen) als Monarchie unter Wilhelm I. – Republik & Frauenwahlrecht kamen erst 1918/19!',
          simpleExplanation: 'FALLE! 1871 war ein Kaiserreich „von oben“ – Republik & Frauenwahlrecht gab es erst 1918/19!'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Urteil aus deinem Lernzettel (S. 4) fasst das Kaiserreich 1871 am präzisesten zusammen?',
        simplePrompt: 'Welches Urteil aus deinem Lernzettel trifft 1871 auf den Punkt?',
        options: [
          {
            text: 'Die Reichsgründung verwirklichte die nationale Einheit und ermöglichte über Reichstagswahlen echte Mitwirkung an Gesetzen. Weil aber der Kaiser die Regierung bestimmte und der Reichstag sie nicht absetzen konnte, blieb das Reich ein halbparlamentarischer Staat mit obrigkeitsstaatlichen Zügen.',
            simpleText: 'Einheit geschafft und der Reichstag durfte bei Gesetzen mitreden. Aber weil der Kaiser die Regierung bestimmte und der Reichstag sie nicht absetzen konnte, blieb es ein „halbparlamentarischer Staat mit obrigkeitsstaatlichen Zügen“.',
            correct: true,
            feedback: '100% Lernzettel-Treffer! Der Begriff „halbparlamentarischer Staat mit obrigkeitsstaatlichen Zügen“ ist das perfekte Oberstufen-Urteil.',
            simpleFeedback: 'Perfekt! Merk dir die Formel: „halbparlamentarischer Staat mit obrigkeitsstaatlichen Zügen“.'
          },
          {
            text: 'Das Kaiserreich 1871 erfüllte restlos alle demokratischen Freiheitsforderungen der Paulskirche.',
            simpleText: '1871 wurden alle Freiheitsziele von 1848 komplett erfüllt.',
            correct: false,
            feedback: 'Falsch: Es fehlten Grundrechtskatalog, parlamentarische Regierungskontrolle und echte Volkssouveränität.',
            simpleFeedback: 'Nein! Grundrechte und volle Macht für das Parlament fehlten.'
          }
        ]
      }
    },
    {
      id: 'weimar_parteien',
      examId: 'j1_2',
      isPrognosis: false,
      vp: 8,
      shortTab: 'J1.2 · Parteien Stützen? (8 VP)',
      question: 'Erörtern Sie, inwiefern die Parteien der Weimarer Republik als Stützen der Demokratie bezeichnet werden können.',
      simpleQuestion: 'Waren die Parteien in Weimar Stützen der Demokratie (Pro) oder eher eine Gefahr (Contra)?',
      sideLabels: {
        pro: 'Pro (Stützen)',
        contra: 'Contra (Schwächung)',
        trap: 'Falle / Einseitig'
      },
      cards: [
        {
          id: 'w1',
          text: 'Die „Weimarer Koalition“ (SPD, Zentrum, DDP) trug die Verfassung aktiv und schuf die Grundlagen der Republik.',
          simpleText: 'Die „Weimarer Koalition“ (SPD, Zentrum, DDP) baute die Demokratie auf und verteidigte sie.',
          category: 'pro',
          explanation: 'UNBEDINGT nennen! Die Lehrkraft vermerkte extra „Weimarer Koalition“ am Rand.',
          simpleExplanation: 'Pflichtbegriff! SPD + Zentrum + DDP = Weimarer Koalition.'
        },
        {
          id: 'w2',
          text: 'Durch den Parteienpluralismus konnten erstmals vielfältige gesellschaftliche Interessen demokratisch im Parlament vertreten werden.',
          simpleText: 'Viele Parteien sorgten dafür, dass alle Meinungen im Parlament vertreten waren.',
          category: 'pro',
          explanation: 'Grundfunktion von Parteien in einer parlamentarischen Demokratie.',
          simpleExplanation: 'Ohne Parteienvielfalt gibt es keinen demokratischen Streit um Lösungen.'
        },
        {
          id: 'w3',
          text: 'Im Krisenjahr 1923 (Ruhrbesetzung, Hyperinflation) bewiesen demokratische Parteien inklusive DVP (Stresemann) Handlungsfähigkeit und retteten die Republik.',
          simpleText: 'Im Krisenjahr 1923 (Hyperinflation) retteten die demokratischen Parteien + DVP (Stresemann) das Land.',
          category: 'pro',
          explanation: 'Starkes konkretes historisches Beispiel für pro-demokratische Krisenbewältigung!',
          simpleExplanation: 'Super konkretes Beispiel: Das Krisenjahr 1923 wurde gemeinsam gemeistert!'
        },
        {
          id: 'w4',
          text: 'Da es keine 5%-Hürde gab, zersplitterte das Parlament – stabile Mehrheiten und Kompromisse wurden extrem erschwert.',
          simpleText: 'Ohne 5%-Hürde gab es zu viele Splitterparteien – stabile Regierungen hielten kaum.',
          category: 'contra',
          explanation: 'Strukturelles Kernproblem: häufige Regierungswechsel schwächten das Vertrauen.',
          simpleExplanation: 'Ständige Regierungswechsel nervten die Bürger.'
        },
        {
          id: 'w5',
          text: 'Verfassungsfeindliche Parteien von links (KPD) und rechts (DNVP, NSDAP) bekämpften die Demokratie offen von innen und gewannen ab 1930 stark an Macht.',
          simpleText: 'Demokratiefeinde von links (KPD) und rechts (DNVP, NSDAP) bekämpften die Republik von innen.',
          category: 'contra',
          explanation: 'Wichtig: Nicht nur die NSDAP nennen! Immer auch KPD und DNVP einbeziehen.',
          simpleExplanation: 'Wichtig: Immer KPD, DNVP UND NSDAP nennen – nicht nur NSDAP!'
        },
        {
          id: 'w6',
          text: 'In der Weimarer Republik gab es eigentlich nur die NSDAP als problematische Partei, alle anderen waren fest demokratisch.',
          simpleText: 'Nur die NSDAP war gegen die Demokratie, alle anderen waren dafür.',
          category: 'trap',
          explanation: 'KLAUSUR-FALLE! Auch KPD (linksradikal) und DNVP (monarchistisch/rechts) lehnten die Demokratie ab.',
          simpleExplanation: 'FALLE! Auch KPD und DNVP wollten die Demokratie abschaffen.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Urteil beantwortet die Lehrer-Rückfragen („Welche Parteien? Welche Richtungen? Wie standen sie zur Demokratie?“) am besten?',
        simplePrompt: 'Welches Fazit deckt alle Parteien richtig ab?',
        options: [
          {
            text: 'Die Parteien können nur teilweise als Stützen der Demokratie bezeichnet werden: Während die Parteien der Weimarer Koalition (SPD, Zentrum, DDP) und zeitweise die DVP die Republik trugen und Krisen wie 1923 meisterten, schwächten Parteienzersplitterung sowie erstarkende Verfassungsfeinde von rechts (DNVP, NSDAP) und links (KPD) die Demokratie entscheidend.',
            simpleText: 'Nur teilweise Stützen: SPD, Zentrum und DDP (Weimarer Koalition) sowie die DVP retteten die Republik 1923. Aber Zersplitterung und Gegner von links (KPD) und rechts (DNVP, NSDAP) zerstörten sie am Ende.',
            correct: true,
            feedback: 'Perfekt! Alle politischen Lager konkret benannt, Pro & Contra sauber abgewogen.',
            simpleFeedback: 'Perfekt! Alle Lager genannt und sauber abgewogen.'
          },
          {
            text: 'Die Parteien waren insgesamt keine Stützen, weil die NSDAP im Parlament saß.',
            simpleText: 'Sie waren keine Stützen, weil die NSDAP im Parlament war.',
            correct: false,
            feedback: 'Zu pauschal! Du blendest die Leistung der Weimarer Koalition und die Rolle von KPD/DNVP aus.',
            simpleFeedback: 'Zu kurz gedacht – du vergisst die Weimarer Koalition, KPD und DNVP.'
          }
        ]
      }
    },
    {
      id: 'weimar_scheitern',
      examId: 'j1_2',
      isPrognosis: true,
      vp: 12,
      shortTab: 'Prognose J1.2 · Scheitern Weimars?',
      question: 'Klausur-Prognose: Scheiterte die Weimarer Republik vor allem an ihren Verfassungsfehlern (z. B. Art. 48) oder an fehlenden Demokraten & Krisen?',
      simpleQuestion: 'Prognose J1.2: Lag das Ende Weimars an der Verfassung (Pro) oder eher an Krisen & fehlenden Demokraten (Contra)?',
      sideLabels: {
        pro: 'Verfassungsfehler',
        contra: 'Krisen & Gesellschaft',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'ws1',
          text: 'Artikel 48 (Notverordnungen) und Artikel 25 (Reichstagsauflösung) machten den Reichspräsidenten zum „Ersatzkaiser“.',
          simpleText: 'Artikel 48 & 25 gaben dem Reichspräsidenten riesige Macht („Ersatzkaiser“).',
          category: 'pro',
          explanation: 'Wichtigster Verfassungsmangel: Ab 1930 konnte Hindenburg per Präsidialkabinett am Parlament vorbeiregieren.',
          simpleExplanation: 'Ab 1930 regierte Hindenburg mit Art. 48 einfach ohne Parlament.'
        },
        {
          id: 'ws2',
          text: 'Das reine Verhältniswahlrecht ohne Sperrklausel (keine 5%-Hürde) begünstigte extreme Parteienzersplitterung.',
          simpleText: 'Keine 5%-Hürde im Wahlrecht → zu viele kleine Parteien im Reichstag.',
          category: 'pro',
          explanation: 'Strukturfehler der Verfassung, aus dem das Grundgesetz 1949 lernte.',
          simpleExplanation: 'Genau deshalb gibt es heute im Grundgesetz die 5%-Hürde.'
        },
        {
          id: 'ws3',
          text: 'Alte Eliten in Justiz, Militär (Reichswehr) und Verwaltung lehnten die Republik ab („Republik ohne Republikaner“).',
          simpleText: 'Richter, Militär und Beamte waren oft noch kaisertreu und hassten die Republik.',
          category: 'contra',
          explanation: 'Mentales/gesellschaftliches Problem: Rechte Putschisten bekamen milde Urteile, Linke harte.',
          simpleExplanation: 'Die Republik hatte zu wenige echte Unterstützer in wichtigen Ämtern.'
        },
        {
          id: 'ws4',
          text: 'Die Weltwirtschaftskrise ab 1929 mit bis zu 6 Millionen Arbeitslosen trieb verzweifelte Wähler zu NSDAP und KPD.',
          simpleText: 'Weltwirtschaftskrise 1929: 6 Mio. Arbeitslose → viele wählten aus Verzweiflung radikal (NSDAP/KPD).',
          category: 'contra',
          explanation: 'Entscheidender äußerer Auslöser: In den „Goldenen Zwanzigern“ (1924–1929) war die NSDAP noch unter 3 %!',
          simpleExplanation: 'Ohne die Krise 1929 lag die NSDAP noch unter 3 %!'
        },
        {
          id: 'ws5',
          text: 'Die Verfassung zwang Hindenburg gesetzlich dazu, Hitler zum Reichskanzler zu ernennen.',
          simpleText: 'Die Verfassung zwang Hindenburg, Hitler zum Kanzler zu machen.',
          category: 'trap',
          explanation: 'FALSCH! Es gab keinen Zwang – es war eine bewusste politische Entscheidung Hindenburgs und konservativer Eliten (Papen) am 30.1.1933!',
          simpleExplanation: 'FALLE! Niemand zwang Hindenburg – er und Papen entschieden das bewusst.'
        }
      ],
      fazitQuiz: {
        prompt: 'Wähle das differenzierteste Historiker-Urteil zum Scheitern Weimars:',
        simplePrompt: 'Welches Fazit trifft es am besten?',
        options: [
          {
            text: 'Die Verfassung hatte zwar Schwächen (Art. 48, keine 5%-Hürde), funktionierte in stabilen Jahren (1924–1929) aber durchaus. Entscheidend war das Zusammenspiel aus Weltwirtschaftskrise (1929), mangelnder Demokratie-Akzeptanz („Republik ohne Republikaner“) und dem bewussten Missbrauch der Verfassung durch antidemokratische Eliten.',
            simpleText: 'Die Verfassung hatte Schwächen (Art. 48, keine 5%-Hürde), aber bis 1929 lief sie. Entscheidend waren die Weltwirtschaftskrise 1929, zu wenige echte Demokraten und Eliten, die die Verfassung absichtlich ausnutzten.',
            correct: true,
            feedback: '15-NP-Urteil! Du zeigst Multikausalität und beweist mit 1924–1929, dass die Verfassung allein nicht automatisch zum Ende führte.',
            simpleFeedback: 'Stark! Du zeigst: Es war die Mischung aus Krise + fehlenden Demokraten + Art. 48.'
          },
          {
            text: 'Allein Artikel 48 ist schuld am Ende der Weimarer Republik.',
            simpleText: 'Nur Artikel 48 ist schuld.',
            correct: false,
            feedback: 'Zu monokausal! Auch Ebert nutzte Art. 48 1923, um die Republik zu RETTEN – entscheidend war, WER ihn nutzte.',
            simpleFeedback: 'Zu einfach! 1923 nutzte Ebert Art. 48 sogar, um die Republik zu retten.'
          }
        ]
      }
    }
  ],

  /* ============================================================
     3. STATISTIK-LABOR (Klausur J1.1 · M1 · 7 VP)
     ============================================================ */
  statistik: {
    examId: 'j1_1',
    title: 'M1: Bevölkerungsentwicklung in England und Deutschland (1700–1850)',
    rows: [
      { year: 'um 1700', engAbs: 21.0, engPct: null, gerAbs: 5.5, gerPct: null },
      { year: 'um 1750', engAbs: 23.0, engPct: 9.5, gerAbs: 5.8, gerPct: 5.5 },
      { year: 'um 1800', engAbs: 25.0, engPct: 8.7, gerAbs: 8.5, gerPct: 46.6 },
      { year: 'um 1850', engAbs: 29.6, engPct: 18.8, gerAbs: 16.3, gerPct: 91.8 }
    ],
    structureOrder: [
      {
        id: 's1',
        label: '1. Formale Beschreibung',
        desc: 'Titel, Quelle (unbekannt), Tabelle, Zeitraum (ca. 1700–1850, 50-Jahres-Schritte), Einheiten (Mio. absolut & Zuwachs in % zum vorherigen Zeitpunkt).',
        simpleDesc: 'Was sehe ich? Titel, unbekannte Quelle, Tabelle, Zeitraum 1700–1850, Zahlen in Mio. & %.'
      },
      {
        id: 's2',
        label: '2. Gemeinsamer Trend',
        desc: 'In beiden Ländern wächst die Bevölkerung über den gesamten Zeitraum stetig an.',
        simpleDesc: 'In beiden Ländern werden es immer mehr Menschen.'
      },
      {
        id: 's3',
        label: '3. Konkreter Vergleich (Absolut vs. Relativ)',
        desc: 'England bleibt absolut deutlich größer (21,0 → 29,6 Mio.), aber Deutschland wächst relativ viel dynamischer (fast Verdreifachung 5,5 → 16,3 Mio., v. a. 1800–1850 mit +91,8 %).',
        simpleDesc: 'England hat insgesamt viel mehr Einwohner (29,6 vs. 16,3 Mio.), aber Deutschland wächst prozentual viel schneller (fast 3× so viel wie 1700).'
      },
      {
        id: 's4',
        label: '4. Abschließendes Fazit',
        desc: 'Zusammenfassung der Kernentwicklung – IMMER ganz am Ende, niemals vor dem Vergleich!',
        simpleDesc: 'Kurze Zusammenfassung – IMMER ganz am Schluss!'
      }
    ],
    quickChecks: [
      {
        question: 'Worauf beziehen sich die Prozentangaben „Zuwachs in %“ (z. B. 46,6 % um 1800 in Deutschland)?',
        simpleQuestion: 'Worauf beziehen sich die +46,6 % im Jahr 1800?',
        options: [
          {
            text: 'Auf den Ausgangswert um 1700',
            correct: false,
            feedback: 'Vorsicht! 5,8 × 1,466 ≈ 8,5 – es bezieht sich auf 1750, nicht 1700!',
            simpleFeedback: 'Nein! Es bezieht sich auf 1750 (50 Jahre davor), nicht auf 1700.'
          },
          {
            text: 'Auf den jeweils vorherigen Zeitpunkt (50 Jahre zuvor)',
            correct: true,
            feedback: 'Genau! 5,8 Mio. → 8,5 Mio. sind +2,7 Mio., also +46,6 % gegenüber 1750.',
            simpleFeedback: 'Richtig! Immer im Vergleich zur Zeile davor (50 Jahre vorher).'
          }
        ]
      },
      {
        question: 'Welche Aussage vergleicht absolute UND relative Zahlen korrekt?',
        simpleQuestion: 'Welche Aussage vergleicht Gesamt-Zahl UND Prozent-Wachstum richtig?',
        options: [
          {
            text: 'Deutschland hatte 1850 mehr Einwohner als England, weil der prozentuale Zuwachs viel höher war.',
            correct: false,
            feedback: 'Falle! Relativ wuchs Deutschland stärker (+91,8 %), absolut hatte England 1850 aber fast doppelt so viele Einwohner (29,6 vs. 16,3 Mio.).',
            simpleFeedback: 'Falle! England hatte 1850 noch fast doppelt so viele Menschen (29,6 vs. 16,3 Mio.).'
          },
          {
            text: 'Obwohl sich Deutschlands Bevölkerung von 1700 bis 1850 fast verdreifachte, lebten 1850 in England absolut noch knapp doppelt so viele Menschen.',
            correct: true,
            feedback: 'Top-Vergleich! Genau diese Trennung von absolut und relativ bringt volle VP.',
            simpleFeedback: 'Perfekt! Deutschland wuchs prozentual stärker, England blieb absolut größer.'
          }
        ]
      },
      {
        question: 'Was war die besondere Auffälligkeit in England zwischen 1750 und 1800?',
        simpleQuestion: 'Was fällt bei England von 1750 auf 1800 besonders auf?',
        options: [
          {
            text: 'Die Bevölkerung sank absolut.',
            correct: false,
            feedback: 'Nein! Sie stieg von 23,0 auf 25,0 Mio.',
            simpleFeedback: 'Nein, es wurden 2 Millionen Menschen mehr (23 → 25 Mio.).'
          },
          {
            text: 'Die Bevölkerung wuchs weiter, aber die prozentuale Zuwachsrate sank leicht von 9,5 % auf 8,7 %.',
            correct: true,
            feedback: 'Adlerauge! Solche Details (Wachstumsrate vs. Bestand) beeindrucken jede Lehrkraft.',
            simpleFeedback: 'Richtig! Mehr Menschen, aber der Prozent-Zuwachs sank kurz leicht.'
          }
        ]
      }
    ]
  },

  /* ============================================================
     4. WEIMARER PARTEIENSPEKTRUM
     ============================================================ */
  weimarParties: [
    {
      id: 'kpd',
      name: 'KPD',
      fullName: 'Kommunistische Partei Deutschlands',
      position: 'linksradikal',
      stance: 'feind',
      hint: 'Entstand aus dem Spartakusbund – wollte eine Räterepublik nach sowjetischem Vorbild.',
      simpleHint: 'Aus dem Spartakusbund. Wollte keine Demokratie, sondern eine Räterepublik.'
    },
    {
      id: 'spd',
      name: 'SPD',
      fullName: 'Sozialdemokratische Partei Deutschlands',
      position: 'mitte-links',
      stance: 'koalition',
      hint: 'Stärkste Stütze der parlamentarischen Republik – Kern der Weimarer Koalition.',
      simpleHint: 'Wichtigste Stütze der Demokratie (Weimarer Koalition).'
    },
    {
      id: 'ddp',
      name: 'DDP',
      fullName: 'Deutsche Demokratische Partei',
      position: 'mitte',
      stance: 'koalition',
      hint: 'Linksliberal, klar verfassungstreu – Teil der Weimarer Koalition.',
      simpleHint: 'Linksliberal & klar für die Demokratie (Weimarer Koalition).'
    },
    {
      id: 'zentrum',
      name: 'Zentrum',
      fullName: 'Deutsche Zentrumspartei',
      position: 'mitte',
      stance: 'koalition',
      hint: 'Katholische Volkspartei der Mitte – fast durchgängig in demokratischen Regierungen (Weimarer Koalition).',
      simpleHint: 'Katholische Partei der Mitte – fest in der Weimarer Koalition.'
    },
    {
      id: 'dvp',
      name: 'DVP',
      fullName: 'Deutsche Volkspartei',
      position: 'mitte-rechts',
      stance: 'vernunft',
      hint: 'Rechtsliberal (Gustav Stresemann) – anfangs monarchistisch, dann „Vernunftrepublikaner“.',
      simpleHint: 'Partei von Stresemann: erst skeptisch, dann „Vernunftrepublikaner“.'
    },
    {
      id: 'dnvp',
      name: 'DNVP',
      fullName: 'Deutschnationale Volkspartei',
      position: 'rechts',
      stance: 'feind',
      hint: 'Nationalkonservativ, antidemokratisch – wollte die Monarchie zurück und paktierte später mit Hitler.',
      simpleHint: 'Rechts-konservativ, gegen die Republik – wollte den Kaiser zurück.'
    },
    {
      id: 'nsdap',
      name: 'NSDAP',
      fullName: 'Nationalsozialistische Deutsche Arbeiterpartei',
      position: 'rechtsextrem',
      stance: 'feind',
      hint: 'Rechtsextrem, antisemitisch, Führerprinzip – zerstörte die Republik von innen.',
      simpleHint: 'Hitlers Partei: rechtsextrem, antisemitisch, zerstörte die Demokratie.'
    }
  ],

  /* ============================================================
     5. DATEN- & FAKTEN-SPRINT (10 Original + 16 Klausur-Prognosen = 26!)
     ============================================================ */
  sprintQuestions: [
    /* --- 10 aus echten Klausuren (J1.1 & J1.2) --- */
    {
      id: 'q1',
      examId: 'j1_1',
      isPrognosis: false,
      category: 'Echte Klausur J1.1',
      question: 'Wann lagen die Anfänge der Industrialisierung in England? (Exakte Formulierung!)',
      simpleQuestion: 'Wann begann die Industrialisierung in England?',
      options: ['1780er Jahre', 'Exakt 1780', '1830er Jahre', '1750er Jahre'],
      answer: 0,
      explanation: 'Bei „1780“ gab es −0,5 VP! Korrekt ist „1780er Jahre“ (Prozess = Jahrzehnt).',
      simpleExplanation: 'Immer „1780er Jahre“ schreiben – nicht nur „1780“!'
    },
    {
      id: 'q2',
      examId: 'j1_1',
      isPrognosis: false,
      category: 'Echte Klausur J1.1',
      question: 'Wann lagen die Anfänge der Industrialisierung in Deutschland?',
      simpleQuestion: 'Wann begann die Industrialisierung in Deutschland?',
      options: ['1780er Jahre', '1830er Jahre', '1848/49', '1871'],
      answer: 1,
      explanation: 'In Deutschland setzte die Industrialisierung rund 50 Jahre nach England ein: in den 1830er Jahren.',
      simpleExplanation: '50 Jahre nach England: in den 1830er Jahren!'
    },
    {
      id: 'q3',
      examId: 'j1_2',
      isPrognosis: false,
      category: 'Echte Klausur J1.2',
      question: 'Welcher Zeitraum steht für „Durchbruch und Scheitern der jungen parlamentarischen Demokratien in Europa“?',
      simpleQuestion: 'Welcher Zeitraum ist „Durchbruch & Scheitern junger Demokratien in Europa“?',
      options: ['1914 bis 1918', '1918 bis 1939', '1848 bis 1918', '1919 bis 1933'],
      answer: 1,
      explanation: 'Zwischenkriegszeit 1918 bis 1939 (zwischen 1. und 2. Weltkrieg).',
      simpleExplanation: '1918 bis 1939 (die Zeit zwischen den beiden Weltkriegen).'
    },
    {
      id: 'q4',
      examId: 'j1_2',
      isPrognosis: false,
      category: 'Echte Klausur J1.2',
      question: 'Wann fand der Höhepunkt der Novemberrevolution in Deutschland statt?',
      simpleQuestion: 'Wann war die Novemberrevolution (Ausrufung der Republik)?',
      options: ['20.11.1918', '9.11.1918', '11.08.1919', '27.07.1849'],
      answer: 1,
      explanation: 'Am 9. November 1918 dankte Kaiser Wilhelm II. ab und die Republik wurde doppelt ausgerufen.',
      simpleExplanation: 'Am 9.11.1918 – Kaiser weg, Republik ausgerufen!'
    },
    {
      id: 'q5',
      examId: 'j1_2',
      isPrognosis: false,
      category: 'Echte Klausur J1.2',
      question: 'Was geschah im August 1919? (Exaktes Fachverb!)',
      simpleQuestion: 'Was genau passierte im August 1919?',
      options: [
        'Inkrafttreten der Verfassung der Weimarer Republik',
        'Ausrufung der Republik durch Scheidemann',
        'Gründung der Paulskirche',
        'Beginn der Hyperinflation'
      ],
      answer: 0,
      explanation: 'Am 11. August 1919 trat die Weimarer Reichsverfassung in Kraft (beschlossen am 31. Juli).',
      simpleExplanation: 'Merkwort: „Inkrafttreten“ (nicht „Beschließen“) der Weimarer Verfassung!'
    },
    {
      id: 'q6',
      examId: 'j1_1',
      isPrognosis: false,
      category: 'Echte Klausur J1.1',
      question: 'Was meint die Quelle „Die Verbrüderung“ (1849) mit „Bourgeoisie“?',
      simpleQuestion: 'Wer ist mit „Bourgeoisie“ gemeint?',
      options: [
        'Die adligen Fürsten',
        'Das wohlhabende Besitzbürgertum (Fabrikanten, Kapitalbesitzer)',
        'Die lohnabhängigen Fabrikarbeiter',
        'Die aufständischen Bauern'
      ],
      answer: 1,
      explanation: 'Bourgeoisie = reiches Besitzbürgertum; Gegenbegriff = Proletariat (Arbeiter).',
      simpleExplanation: 'Bourgeoisie = reiches Bürgertum. Gegenteil = Proletariat (Arbeiter).'
    },
    {
      id: 'q7',
      examId: 'j1_2',
      isPrognosis: false,
      category: 'Echte Klausur J1.2',
      question: 'Welche drei Parteien bildeten die „Weimarer Koalition“?',
      simpleQuestion: 'Welche 3 Parteien sind die „Weimarer Koalition“?',
      options: ['SPD, Zentrum, DDP', 'SPD, KPD, USPD', 'DVP, DNVP, NSDAP', 'Zentrum, DVP, DNVP'],
      answer: 0,
      explanation: 'Merksatz: SPD + Zentrum + DDP = die verfassungstreue Weimarer Koalition!',
      simpleExplanation: 'Merksatz: SPD + Zentrum + DDP = Weimarer Koalition!'
    },
    {
      id: 'q8',
      examId: 'j1_2',
      isPrognosis: false,
      category: 'Echte Klausur J1.2',
      question: 'Was kennzeichnete das „Krisenjahr 1923“ in der Weimarer Republik?',
      simpleQuestion: 'Was passierte im Krisenjahr 1923?',
      options: [
        'Weltwirtschaftskrise und 6 Mio. Arbeitslose',
        'Ruhrbesetzung, Hyperinflation und Hitler-Putsch',
        'Ausbruch des Ersten Weltkriegs',
        'Paulskirchenverfassung'
      ],
      answer: 1,
      explanation: '1923 brachte Ruhrkampf, Hyperinflation und Putschversuche – die Demokratie überstand es jedoch!',
      simpleExplanation: '1923 = Ruhrbesetzung + Hyperinflation + Hitler-Putsch (und Weimar überlebte!).'
    },
    {
      id: 'q9',
      examId: 'j1_2',
      isPrognosis: false,
      category: 'Echte Klausur J1.2',
      question: 'Wofür stand die Zeitung „Die Rote Fahne“ (20.11.1918)?',
      simpleQuestion: 'Zu welcher Gruppe gehörte die Zeitung „Die Rote Fahne“?',
      options: [
        'Zentralorgan der MSPD (Friedrich Ebert)',
        'Kampfblatt des Spartakusbundes (später KPD, u. a. Rosa Luxemburg)',
        'Konservative Zeitung der Großgrundbesitzer (Junker)',
        'Arbeiterzeitung von 1848/49'
      ],
      answer: 1,
      explanation: 'Die Rote Fahne war die Zeitung des Spartakusbundes (Berlin); der „Vorwärts“ gehörte zur MSPD.',
      simpleExplanation: 'Die Rote Fahne = Spartakusbund (Rosa Luxemburg). „Vorwärts“ = MSPD.'
    },
    {
      id: 'q10',
      examId: 'j1_1',
      isPrognosis: false,
      category: 'Echte Klausur J1.1',
      question: 'Welche deutsche Verfassung entstand in der Revolution 1848/49 in Frankfurt?',
      simpleQuestion: 'Wie heißt die Verfassung von 1848/49?',
      options: ['Paulskirchenverfassung', 'Weimarer Reichsverfassung', 'Bismarcksche Reichsverfassung', 'Grundgesetz'],
      answer: 0,
      explanation: 'Die Paulskirchenverfassung (März 1849) enthielt bereits Grundrechte und Gewaltenteilung.',
      simpleExplanation: 'Paulskirchenverfassung (Frankfurt, 1849).'
    },

    /* --- 16 NEUE Klausur-Prognose-Fragen (BW Bildungsplan J1.1 & J1.2!) --- */
    {
      id: 'p1',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · Industrialisierung',
      question: 'Warum begann die Industrialisierung in England rund 50 Jahre früher als in Deutschland?',
      simpleQuestion: 'Warum war England bei der Industrialisierung 50 Jahre schneller?',
      options: [
        'Einheitlicher Wirtschaftsraum ohne Binnenzölle, reiche Kohle-/Eisenvorkommen, Kolonien & viel Kapital',
        'England hatte eine größere Landfläche als ganz Europa',
        'In Deutschland gab es bis 1900 gar keine Kohle',
        'England war bereits eine sozialistische Republik'
      ],
      answer: 0,
      explanation: 'Klassische BW-Aufgabe! Deutschland war dagegen politisch zersplittert (Flickenteppich mit Zöllen).',
      simpleExplanation: 'England war ein vereintes Land mit Kohle, Geld & Kolonien – Deutschland war in viele Kleinstaaten zersplittert.'
    },
    {
      id: 'p2',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · Industrialisierung',
      question: 'Was war der „Deutsche Zollverein“ (1834) und warum war er so wichtig?',
      simpleQuestion: 'Was brachte der Deutsche Zollverein (1834)?',
      options: [
        'Er schaffte Binnenzölle zwischen vielen deutschen Staaten ab und schuf einen gemeinsamen Markt.',
        'Er verbot den Bau von Eisenbahnen in Preußen.',
        'Er war das erste frei gewählte Parlament in Frankfurt.',
        'Er führte die Krankenversicherung für Arbeiter ein.'
      ],
      answer: 0,
      explanation: 'Der Zollverein (unter preußischer Führung, ohne Österreich) war der wirtschaftliche Motor der deutschen Industrialisierung!',
      simpleExplanation: 'Keine nervigen Zölle mehr an jeder Kleinstaat-Grenze → Handel & Fabriken boomten!'
    },
    {
      id: 'p3',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · Industrialisierung',
      question: 'Welcher Industriezweig galt in Deutschland als „Leitsektor“ (Motor) der Industrialisierung?',
      simpleQuestion: 'Was war der wichtigste Motor (Leitsektor) der deutschen Industrialisierung?',
      options: ['Eisenbahnbau & Schwerindustrie (Kohle/Stahl)', 'Textilindustrie allein', 'Tourismus', 'Computertechnik'],
      answer: 0,
      explanation: 'In England war es die Textilindustrie, in Deutschland vor allem Eisenbahnbau (ab 1835 Nürnberg–Fürth) + Kohle/Stahl!',
      simpleExplanation: 'In England: Textilien. In Deutschland: Eisenbahn + Kohle & Stahl!'
    },
    {
      id: 'p4',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · Industrialisierung',
      question: 'Was bezeichnet der historische Fachbegriff „Pauperismus“?',
      simpleQuestion: 'Was bedeutet „Pauperismus“?',
      options: [
        'Massenarmut breiter Bevölkerungsschichten im frühen 19. Jahrhundert',
        'Den Reichtum der Fabrikbesitzer',
        'Die Macht der katholischen Kirche',
        'Die Befreiung der Bauern'
      ],
      answer: 0,
      explanation: 'Pauperismus (lat. pauper = arm) beschreibt die extreme Massenarmut vor/zu Beginn der Industrialisierung.',
      simpleExplanation: 'Pauperismus = extreme Massenarmut (lat. pauper = arm).'
    },
    {
      id: 'p5',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · 1848/49',
      question: 'Was waren die zentralen „Märzforderungen“ zu Beginn der Revolution 1848?',
      simpleQuestion: 'Was forderten die Menschen im März 1848?',
      options: [
        'Presse- und Versammlungsfreiheit, Verfassung, Volksbewaffnung und ein deutsches Nationalparlament',
        'Rückkehr zum Absolutismus und Stärkung der Fürsten',
        'Einführung einer kommunistischen Räterepublik',
        'Beitritt zur Europäischen Union'
      ],
      answer: 0,
      explanation: 'Zwei große Hauptziele 1848: „Einheit“ (Nationalstaat) und „Freiheit“ (Grundrechte & Verfassung).',
      simpleExplanation: 'Kurzformel für 1848: „Einheit und Freiheit“ (Pressefreiheit, Verfassung, Parlament).'
    },
    {
      id: 'p6',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · 1848/49',
      question: 'Worin bestand der Unterschied zwischen „großdeutscher“ und „kleindeutscher“ Lösung (1848/49)?',
      simpleQuestion: 'Großdeutsch vs. Kleindeutsch – was ist der Unterschied?',
      options: [
        'Großdeutsch = mit Österreich; Kleindeutsch = ohne Österreich (unter Führung Preußens)',
        'Großdeutsch = nur Norddeutschland; Kleindeutsch = nur Süddeutschland',
        'Großdeutsch = Demokratie; Kleindeutsch = Diktatur',
        'Großdeutsch = mit Frankreich; Kleindeutsch = ohne Frankreich'
      ],
      answer: 0,
      explanation: 'Da Österreich ein Vielvölkerstaat war, entschied sich die Paulskirche schließlich für die kleindeutsche Lösung (ohne Österreich).',
      simpleExplanation: 'Großdeutsch = MIT Österreich. Kleindeutsch = OHNE Österreich (mit Preußen).'
    },
    {
      id: 'p7',
      examId: 'j1_1',
      isPrognosis: true,
      category: 'Prognose J1.1 · 1848/49',
      question: 'Wie wird die Frankfurter Nationalversammlung (1848/49) wegen der sozialen Herkunft vieler Abgeordneter oft genannt?',
      simpleQuestion: 'Welchen Spitznamen hatte das Paulskirchen-Parlament?',
      options: ['„Professorenparlament“ (viele Akademiker/Beamte, kaum Arbeiter/Bauern)', '„Arbeiterparlament“', '„Fürstenkongress“', '„Frauenparlament“'],
      answer: 0,
      explanation: 'Über 80 % waren Bildungsbürger (Juristen, Professoren, Beamte) – soziale Nöte von Arbeitern kamen oft zu kurz.',
      simpleExplanation: '„Professorenparlament“ – fast nur gebildete Bürger, kaum Arbeiter oder Bauern.'
    },
    {
      id: 'p8',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · 1918/19',
      question: 'Was vereinbarten Friedrich Ebert (MSPD) und General Groener (Oberste Heeresleitung) am 10.11.1918?',
      simpleQuestion: 'Worum ging es beim Ebert-Groener-Pakt (10.11.1918)?',
      options: [
        'Das Militär schützt die Regierung gegen linksradikale Aufstände; dafür bleiben die alten Offiziere im Amt.',
        'Deutschland erklärt Frankreich erneut den Krieg.',
        'Die Reichswehr wird sofort komplett aufgelöst.',
        'Rosa Luxemburg wird zur Reichskanzlerin ernannt.'
      ],
      answer: 0,
      explanation: 'Folgenreicher Pakt: Er sicherte kurzfristig Ordnung, ließ aber antidemokratische Militär-Eliten in der neuen Republik unangetastet!',
      simpleExplanation: 'Deal: Das alte Militär schützt Ebert vor Linksradikalen – dafür behält das Militär seine alten Chefs.'
    },
    {
      id: 'p9',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · Weimar',
      question: 'Was behauptete die rechte Propaganda-Lüge der „Dolchstoßlegende“?',
      simpleQuestion: 'Was war die „Dolchstoßlegende“?',
      options: [
        'Das deutsche Heer sei „im Felde unbesiegt“ gewesen und von Revolutionären/Demokraten in der Heimat verraten worden.',
        'Der Kaiser habe Deutschland absichtlich an England verkauft.',
        'Die USA hätten den Krieg gar nicht gewonnen.',
        'Die Industrialisierung sei schuld an der Niederlage.'
      ],
      answer: 0,
      explanation: 'Historisch widerlegt (die OHL selbst forderte im Sept. 1918 den Waffenstillstand!), aber extrem gefährlich für das Ansehen der Demokraten („Novemberverbrecher“).',
      simpleExplanation: 'Lüge der Rechten: Angeblich hätten Demokraten den Soldaten in den Rücken gestochen. In Wahrheit war der Krieg militärisch schon verloren!'
    },
    {
      id: 'p10',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · Weimar',
      question: 'Warum wurde der Versailler Vertrag (Juni 1919) von vielen Deutschen als „Schanddiktat“ abgelehnt?',
      simpleQuestion: 'Warum hassten viele Deutsche den Versailler Vertrag (1919)?',
      options: [
        'Kriegsschuld-Artikel 231, hohe Reparationen, Gebietsverluste, stark verkleinertes Heer – ohne Verhandlungen mit Deutschland',
        'Deutschland musste sich mit Österreich vereinigen',
        'Die Weimarer Verfassung wurde darin verboten',
        'Alle deutschen Fabriken wurden nach England verschifft'
      ],
      answer: 0,
      explanation: 'Rechtsextreme schoben die Schuld für Versailles fälschlich den demokratischen Politikern zu.',
      simpleExplanation: 'Alleinige Kriegsschuld (Art. 231), riesige Zahlungen, Landverluste – und Deutschland durfte nicht mitverhandeln.'
    },
    {
      id: 'p11',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · Verfassung',
      question: 'Welche gefährliche Macht gab Artikel 48 der Weimarer Reichsverfassung dem Reichspräsidenten?',
      simpleQuestion: 'Was konnte der Reichspräsident mit Artikel 48 tun?',
      options: [
        'Notverordnungen ohne Reichstag erlassen und Grundrechte vorübergehend außer Kraft setzen',
        'Sich selbst zum erblichen Kaiser krönen',
        'Alle Parteien dauerhaft verbieten',
        'Ohne Wahl die Verfassung neu schreiben'
      ],
      answer: 0,
      explanation: 'Zusammen mit Art. 25 (Reichstagsauflösung) ermöglichte Art. 48 ab 1930 das Regieren über Präsidialkabinette.',
      simpleExplanation: 'Mit Artikel 48 durfte er Gesetze (Notverordnungen) ohne Parlament machen und Grundrechte aussetzen!'
    },
    {
      id: 'p12',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · Weimar',
      question: 'Wofür stehen die Jahre 1924 bis 1929 in der Weimarer Republik?',
      simpleQuestion: 'Wie nennt man die stabilere Phase von 1924 bis 1929?',
      options: [
        'Phase der relativen Stabilisierung / „Goldene Zwanziger“ (u. a. Dawes-Plan, Locarno, Völkerbund)',
        'Zeit der Hyperinflation',
        'Zeit der Präsidialkabinette',
        'Zweiter Weltkrieg'
      ],
      answer: 0,
      explanation: 'Wichtiges Detail: Die Wirtschaft hing aber stark von kurzfristigen US-Krediten ab („getanzter Vulkan“) – 1929 platzte die Blase!',
      simpleExplanation: '„Goldene Zwanziger“ / relative Stabilität – allerdings stark abhängig von US-Krediten.'
    },
    {
      id: 'p13',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · Ende Weimars',
      question: 'Welches Ereignis im Oktober 1929 löste die finale Wirtschaftskrise der Weimarer Republik aus?',
      simpleQuestion: 'Was passierte im Oktober 1929?',
      options: [
        'Börsencrash in New York („Schwarzer Freitag“) → Weltwirtschaftskrise & Abzug der US-Kredite',
        'Die Ruhrbesetzung durch Frankreich',
        'Der Spartakusaufstand in Berlin',
        'Der Reichstagsbrand'
      ],
      answer: 0,
      explanation: 'Folge: Firmenpleiten, bis zu 6 Millionen Arbeitslose, Bruch der Großen Koalition (März 1930) und rasanter Aufstieg der NSDAP.',
      simpleExplanation: 'Börsencrash in New York → US-Kredite wurden zurückgefordert → 6 Mio. Arbeitslose in Deutschland!'
    },
    {
      id: 'p14',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · Ende Weimars',
      question: 'Was waren die „Präsidialkabinette“ ab 1930 (Brüning, Papen, Schleicher)?',
      simpleQuestion: 'Was bedeutet „Präsidialkabinett“ (ab 1930)?',
      options: [
        'Regierungen ohne eigene Parlamentsmehrheit, die sich auf Notverordnungen (Art. 48) des Reichspräsidenten Hindenburg stützten',
        'Regierungen, die direkt von der SPD und KPD gemeinsam gebildet wurden',
        'Die Übergangsregierung von 1918',
        'Die Regierung im Kaiserreich'
      ],
      answer: 0,
      explanation: 'Die Präsidialkabinette höhlten die parlamentarische Demokratie bereits vor 1933 schrittweise aus.',
      simpleExplanation: 'Regierungen ohne Mehrheit im Parlament – sie regierten nur dank Hindenburgs Artikel 48.'
    },
    {
      id: 'p15',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · 1933',
      question: 'Was geschah am 30. Januar 1933?',
      simpleQuestion: 'Was ist das Schlüsseldatum 30. Januar 1933?',
      options: [
        'Reichspräsident Hindenburg ernannte Adolf Hitler zum Reichskanzler (Machtübertragung).',
        'Die Weimarer Verfassung trat in Kraft.',
        'Der Zweite Weltkrieg begann.',
        'Die Paulskirche trat zusammen.'
      ],
      answer: 0,
      explanation: 'Fachsprachlich präziser als „Machtergreifung“ ist „Machtübertragung“, da Hitler formal legal von Hindenburg ernannt wurde!',
      simpleExplanation: 'Hindenburg ernannte Hitler zum Reichskanzler (besser: „Machtübertragung“ statt „Machtergreifung“).'
    },
    {
      id: 'p16',
      examId: 'j1_2',
      isPrognosis: true,
      category: 'Prognose J1.2 · 1933',
      question: 'Wie schaltete Hitler am 23. März 1933 das Parlament (Reichstag) endgültig aus?',
      simpleQuestion: 'Welches Gesetz vom 23.3.1933 machte Hitler zum Diktator?',
      options: [
        'Durch das „Ermächtigungsgesetz“ (Regierung durfte Gesetze ohne Reichstag und gegen die Verfassung erlassen)',
        'Durch den Deutschen Zollverein',
        'Durch die Paulskirchenverfassung',
        'Durch den Dawes-Plan'
      ],
      answer: 0,
      explanation: 'Nur die SPD stimmte im Reichstag gegen das Ermächtigungsgesetz (KPD-Abgeordnete waren bereits verhaftet oder geflohen).',
      simpleExplanation: 'Das Ermächtigungsgesetz! Nur die SPD stimmte mutig dagegen (KPD war schon verhaftet).'
    },

    /* --- 14 NEUE Fragen direkt aus deinem Lernzettel_Geschichte_J1.pdf (Klausur 1) --- */
    {
      id: 'lz1',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Moderne',
      question: 'Was ist der Unterschied zwischen „Moderne“ und „Modernisierung“?',
      simpleQuestion: 'Moderne vs. Modernisierung – was ist der Unterschied?',
      options: [
        'Moderne = Epoche neuer Herrschafts-/Arbeitsformen; Modernisierung = langfristiger Prozess dorthin',
        'Moderne = Mittelalter; Modernisierung = Digitalisierung',
        'Beide Begriffe bedeuten exakt dasselbe',
        'Moderne = nur Wirtschaft; Modernisierung = nur Kunst'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 1: Moderne = Epoche; Modernisierung = langfristiger Prozess (verläuft je nach Land unterschiedlich schnell).',
      simpleExplanation: 'Moderne = die Epoche. Modernisierung = der lange Prozess dorthin!'
    },
    {
      id: 'lz2',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Doppelrevolution',
      question: 'Welche Umbrüche bilden die „Doppelrevolution“?',
      simpleQuestion: 'Aus welchen zwei Teilen besteht die „Doppelrevolution“?',
      options: [
        'Politische Revolutionen (1776 USA, 1789 Frankreich) + Industrielle Revolution (ab 1780er England)',
        'Revolution 1848 + Novemberrevolution 1918',
        'Erster Weltkrieg + Zweiter Weltkrieg',
        'Wiener Kongress 1815 + Reichsgründung 1871'
      ],
      answer: 0,
      explanation: 'Politische Revolutionen verändern, WER herrscht & welche Rechte gelten; die Industrielle Revolution verändert, WIE produziert & gelebt wird.',
      simpleExplanation: 'Politik (USA 1776, Frankreich 1789) + Wirtschaft (Fabriken ab 1780er in England) wirken zusammen!'
    },
    {
      id: 'lz3',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Moderne',
      question: 'Wie verändert sich die Gesellschaft im Zuge der Modernisierung?',
      simpleQuestion: 'Was ändert sich in der Gesellschaft bei der Modernisierung?',
      options: [
        'Von der Ständegesellschaft (Geburt bestimmt Rang) zur bürgerlichen Klassengesellschaft (Besitz, Bildung, Leistung)',
        'Von der Demokratie zurück zur Ständegesellschaft',
        'Alle Menschen erhalten sofort das gleiche Einkommen',
        'Adel und Klerus bekommen mehr Vorrechte'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 1: Ständegesellschaft (Geburt) → Klassengesellschaft (Besitz, Bildung, Leistung). Politik: Konstitutionalisierung & Partizipation.',
      simpleExplanation: 'Früher zählte die Geburt (Stände) – jetzt zählen Besitz, Bildung und Leistung (Klassen).'
    },
    {
      id: 'lz4',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Industrialisierung',
      question: 'Welche Reihenfolge der 3 Industrialisierungsphasen & Leitbranchen stimmt?',
      simpleQuestion: 'Was sind die 3 Phasen & Leitbranchen der Industrialisierung?',
      options: [
        '1. Frühindustrialisierung (Textil) → 2. Durchbruch/„Take-off“ (Eisenbahn) → 3. Hochindustrialisierung (Elektrotechnik & Chemie)',
        '1. Chemie → 2. Textil → 3. Eisenbahn',
        '1. Eisenbahn → 2. Elektrotechnik → 3. Landwirtschaft',
        '1. Hochindustrialisierung → 2. Take-off → 3. Frühindustrialisierung'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 2: Textil (Ende 18./Anf. 19. Jh.) → Eisenbahn „Take-off“ (Anf.–Mitte 19. Jh.) → Elektrotechnik & Chemie (ab Ende 19. Jh.).',
      simpleExplanation: 'Merksatz: Textil → Eisenbahn (Take-off) → Strom & Chemie!'
    },
    {
      id: 'lz5',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Industrialisierung',
      question: 'Was meint „Strukturwandel“ bei der Industrialisierung?',
      simpleQuestion: 'Was bedeutet „Strukturwandel“?',
      options: [
        'Der primäre Sektor (Landwirtschaft) sinkt; sekundärer (Industrie) & tertiärer Sektor (Dienstleistungen) wachsen',
        'Immer mehr Menschen arbeiten wieder als Bauern auf dem Land',
        'Städte werden kleiner und Dörfer wachsen',
        'Es gibt keine Fabriken mehr'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 2: Gleichzeitig zieht Fabrikarbeit Menschen vom Land in wachsende Städte (Urbanisierung).',
      simpleExplanation: 'Weniger Landwirtschaft (primär), mehr Industrie (sekundär) & Dienstleistungen (tertiär) → Menschen ziehen in Städte (Urbanisierung).'
    },
    {
      id: 'lz6',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Adam Smith',
      question: 'Was beschreibt Adam Smiths „unsichtbare Hand“ („Der Wohlstand der Nationen“, 1776)?',
      simpleQuestion: 'Was meint Adam Smith (1776) mit der „unsichtbaren Hand“?',
      options: [
        'Wer im Wettbewerb Gewinn will, muss gute Qualität/günstige Preise bieten – so nützt Eigennutz unbeabsichtigt auch anderen',
        'Der Staat plant jeden Preis und jede Fabrik zentral',
        'Der König verteilt heimlich Geld an Fabriken',
        'Arbeiter müssen ohne Lohn arbeiten'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 2: Chancen = Eigeninitiative & Wachstum; Grenzen = Verdrängung Schwächerer → Gegenmaßnahmen: soziale Absicherung & Regeln gegen Monopole/Kartelle.',
      simpleExplanation: 'Wettbewerb sorgt für bessere & günstigere Waren. Aber Achtung: Gegen Monopole/Kartelle braucht es Regeln!'
    },
    {
      id: 'lz7',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · 1815–1848',
      question: 'Wofür standen der Wiener Kongress (1815) und die „Restauration“?',
      simpleQuestion: 'Was passierte 1815 beim Wiener Kongress?',
      options: [
        'Neuordnung Europas nach Napoleon, Wiederherstellung der Fürstenherrschaft, Heilige Allianz (RUS/ÖST/PR) & Deutscher Bund',
        'Gründung des Deutschen Kaiserreichs unter Wilhelm I.',
        'Einführung der Republik in ganz Europa',
        'Abschaffung aller Fürsten und Könige'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 3: Restauration = Fürstenherrschaft wieder festigen; Heilige Allianz schützt monarchische Ordnung.',
      simpleExplanation: '1815 = Fürsten holen ihre Macht zurück („Restauration“), gründen Heilige Allianz & Deutschen Bund.'
    },
    {
      id: 'lz8',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · 1848/49',
      question: 'Was unterschied Liberale und Demokraten in der Frankfurter Paulskirche (1848/49)?',
      simpleQuestion: 'Liberale vs. Demokraten in der Paulskirche – wer wollte was?',
      options: [
        'Liberale: konstitutionelle Monarchie + oft Zensuswahlrecht; Demokraten: Republik + gewählter Präsident + allgemeines Männerwahlrecht',
        'Liberale wollten eine Diktatur; Demokraten wollten den alten Absolutismus',
        'Beide wollten keinen Nationalstaat',
        'Demokraten wollten das Zensuswahlrecht nur für Reiche'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 3: Und Konservative wollten einen starken Erbkaiser. Zensuswahlrecht bindet Mitsprache an Besitz/Steuern!',
      simpleExplanation: 'Konservative = starker Kaiser · Liberale = Monarchie + Verfassung (oft Wahlrecht nach Geld/Steuer) · Demokraten = Republik + allgemeines Männerwahlrecht.'
    },
    {
      id: 'lz9',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · 1871',
      question: 'Über welche drei Einigungskriege und wann genau entstand das Deutsche Kaiserreich?',
      simpleQuestion: 'Welche 3 Kriege führten zur Reichsgründung 1871 (und genaues Datum)?',
      options: [
        'Dänemark (1864), Österreich (1866), Frankreich (1870/71) → Kaiserproklamation am 18. Januar 1871 in Versailles',
        'England (1848), Russland (1855), USA (1865) → 9. November 1871',
        'Nur ein Krieg gegen Frankreich 1849 → 1. Mai 1871 in Frankfurt',
        'Friedlich ohne Kriege durch Volksabstimmung am 18. Januar 1871'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 4: „Revolution von oben“ unter Bismarck – Wilhelm I. wird am 18.01.1871 im Spiegelsaal von Versailles zum Kaiser ausgerufen.',
      simpleExplanation: 'Kriege: 1864 Dänemark, 1866 Österreich, 1870/71 Frankreich → 18. Januar 1871: Wilhelm I. wird Kaiser in Versailles!'
    },
    {
      id: 'lz10',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · 1871',
      question: 'Warum konnte der Reichstag im Kaiserreich (1871) den Reichskanzler NICHT stürzen?',
      simpleQuestion: 'Warum war der Reichskanzler 1871 nicht vom Reichstag abhängig?',
      options: [
        'Der Kaiser ernannte den Reichskanzler – dieser brauchte kein Vertrauen der Reichstagsmehrheit (kein Misstrauensvotum)',
        'Es gab im Kaiserreich gar keinen Reichstag',
        'Der Reichskanzler wurde direkt vom Volk auf Lebenszeit gewählt',
        'Der Bundesrat bestand nur aus Arbeitern'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 4: Deshalb spricht man von einem „halbparlamentarischen Staat mit obrigkeitsstaatlichen Zügen“.',
      simpleExplanation: 'Nur der Kaiser ernannte und entließ den Kanzler – der Reichstag konnte ihn nicht abwählen!'
    },
    {
      id: 'lz11',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · 1871 Wahlrecht',
      question: 'Wie unterschied sich die Wahl zum Reichstag von der Wahl zum Preußischen Landtag (1871)?',
      simpleQuestion: 'Reichstag vs. Preußischer Landtag – wie wurde gewählt?',
      options: [
        'Reichstag: Männer ab 25 allgemein, direkt, frei, gleich, geheim · Preußen: Dreiklassenwahlrecht (indirekt, öffentlich, ungleich nach Steuern)',
        'In beiden durften Frauen ab 21 frei wählen',
        'Der Reichstag hatte das Dreiklassenwahlrecht, Preußen war gleich',
        'In beiden gab es gar keine Wahlen'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 4: Frauen waren in BEIDEN Fällen ausgeschlossen! Beim Reichstag benachteiligten zudem ungleiche Wahlkreisgrößen zunehmend die Städte.',
      simpleExplanation: 'Reichstag = Männer ab 25 gleich & geheim. Preußen = Dreiklassenwahlrecht (Reiche hatten viel mehr Macht). Frauen: nirgends!'
    },
    {
      id: 'lz12',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Nationalismus',
      question: 'Was versteht man unter „sezessionistischem Nationalismus“ im östlichen Europa?',
      simpleQuestion: 'Was bedeutet „sezessionistischer Nationalismus“?',
      options: [
        'Nationalitäten wollen sich aus Vielvölkerreichen abspalten (z. B. Ungarn 1848/49, Polen 1863)',
        'Viele kleine Staaten schließen sich friedlich zusammen',
        'Der Wunsch nach Abschaffung aller Grenzen',
        'Wirtschaftsliberalismus nach Adam Smith'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 5: In Deutschland wirkte Nationalismus einigend, in Vielvölkerreichen (z. B. Österreich-Ungarn, Russland) abspaltend (sezessionistisch).',
      simpleExplanation: 'Sezession = Abspaltung! Gruppen (wie Ungarn 1848/49 oder Polen 1863) wollten raus aus Vielvölkerreichen.'
    },
    {
      id: 'lz13',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · 1848 Vergleich',
      question: 'Was zeigt der europäische Vergleich nach 1848 (z. B. Frankreich 1852)?',
      simpleQuestion: 'Was lernt man aus Frankreich 1852 im Vergleich zu 1848?',
      options: [
        'Politische Modernisierung ist nicht unumkehrbar – in Frankreich folgte auf die Republik 1852 erneut ein Kaiserreich',
        'Nach 1848 wurden sofort alle Länder Europas dauerhafte Republiken',
        'In der Schweiz und den Niederlanden gab es 1848 keinerlei Verfassungen',
        'Dänemark schaffte 1848 sein Parlament ab'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 5: Dänemark & Niederlande machten Verfassungsreformen, die Schweiz erhielt eine Bundesverfassung – Frankreich fiel 1852 ins Kaiserreich zurück.',
      simpleExplanation: 'Fortschritt kann auch wieder rückgängig gemacht werden (Frankreich 1852 wieder Kaiserreich)!'
    },
    {
      id: 'lz14',
      examId: 'j1_1',
      isPrognosis: false,
      isLernzettel: true,
      category: 'Lernzettel J1.1 · Statistik-Methode',
      question: 'In Deutschland stiegen erteilte Patente 1869–1913 auf das 16,6-Fache (M 5.1). Was darf man daraus NICHT einfach schließen?',
      simpleQuestion: 'Patente stiegen auf das 16,6-Fache (M 5.1) – welche Aussage wäre voreilig?',
      options: [
        'Dass die gesamte Industrieproduktion automatisch genauso stark wuchs – Patente messen nur Erfindungstätigkeit!',
        'Dass die Erfindungstätigkeit stark gewachsen ist',
        'Dass Forschung und Technik wichtiger wurden',
        'Dass man die Einheit („erteilte Patente“) genau prüfen muss'
      ],
      answer: 0,
      explanation: 'Lernzettel S. 5: Immer prüfen, WAS genau gezählt wurde – und: ein zeitlicher Zusammenhang allein beweist noch keine Ursache!',
      simpleExplanation: 'Mehr Patente = mehr Erfindungen, aber es zeigt nicht direkt, wie stark die Fabriken gewachsen sind!'
    }
  ],

  timelineEvents: [
    { id: 't0', year: '1776', label: 'US-Unabhängigkeitserklärung & Adam Smith („Wohlstand der Nationen“)', order: 1 },
    { id: 't1', year: '1780er', label: 'Anfänge der Industrialisierung in England', order: 2 },
    { id: 't1b', year: '1789', label: 'Französische Revolution (Menschen- & Bürgerrechte)', order: 3 },
    { id: 't1c', year: '1815', label: 'Wiener Kongress (Restauration & Deutscher Bund)', order: 4 },
    { id: 't2', year: '1830er', label: 'Julirevolution (1830) & Beginn Industrialisierung in Deutschland', order: 5 },
    { id: 't3', year: '1848/49', label: 'Revolution 1848/49 & Paulskirchenverfassung', order: 6 },
    { id: 't4b', year: '18.01.1871', label: 'Reichsgründung in Versailles (Wilhelm I. wird Deutscher Kaiser)', order: 7 },
    { id: 't5', year: '9.11.1918', label: 'Novemberrevolution & Ausrufung der Republik', order: 8 },
    { id: 't7', year: '11.08.1919', label: 'Inkrafttreten der Weimarer Reichsverfassung', order: 9 },
    { id: 't8', year: '1923', label: 'Krisenjahr (Ruhrbesetzung & Hyperinflation)', order: 10 },
    { id: 't9', year: 'Okt. 1929', label: 'Weltwirtschaftskrise (Börsencrash New York)', order: 11 },
    { id: 't10', year: '30.01.1933', label: 'Ernennung Hitlers zum Reichskanzler', order: 12 }
  ],

  /* ============================================================
     6. PUNKTE-RETTER / FEHLER-RADAR (8 Original + 4 Prognosen = 12!)
     ============================================================ */
  mistakeRadar: [
    {
      id: 'm1',
      examId: 'j1_1',
      badge: 'Echte Klausur J1.1 · −0,5 VP',
      title: 'Daten-Falle: Jahr statt Jahrzehnt',
      snippet: '„1a) Anfänge der Industrialisierung in England: 1780\n1b) Anfänge der Industrialisierung in Deutschland: 1830“',
      question: 'Warum hat die Lehrkraft hier einen halben Punkt abgezogen?',
      simpleQuestion: 'Warum gab es hier −0,5 Punkte Abzug?',
      options: [
        { text: 'Die Jahreszahlen liegen 100 Jahre daneben.', correct: false },
        { text: 'Es fehlt „-er Jahre“ (1780er / 1830er Jahre), weil die Industrialisierung ein Prozess war.', correct: true },
        { text: 'England und Deutschland wurden vertauscht.', correct: false }
      ],
      takeaway: 'Bei Epochenanfängen immer das Jahrzehnt schreiben: „1780er Jahre“, „1830er Jahre“!',
      simpleTakeaway: 'Immer „1780er Jahre“ und „1830er Jahre“ schreiben – nie nur ein Jahr!'
    },
    {
      id: 'm2',
      examId: 'j1_1',
      badge: 'Echte Klausur J1.1 · −0,5 VP',
      title: 'Statistik-Falle: Fazit vor dem Vergleich',
      snippet: '„Abschließend lässt sich schon sagen, dass Deutschland stärker wächst. Im Vergleich dazu lag England 1750 bei 23 Mio. …“',
      question: 'Welcher Strukturfehler wird am Rand mit „Fazit vor Vergleich“ angestrichen?',
      simpleQuestion: 'Was ist an der Reihenfolge hier falsch?',
      options: [
        { text: 'Die Zahlen dürfen nicht gerundet werden.', correct: false },
        { text: 'Die Schlussfolgerung wird vorweggenommen, statt erst sauber zu vergleichen und am Ende ein Fazit zu ziehen.', correct: true },
        { text: 'Man darf bei Statistiken gar kein Fazit schreiben.', correct: false }
      ],
      takeaway: 'Goldene Reihenfolge: 1. Formal beschreiben → 2. Vergleichen mit Zahlen → 3. Fazit ganz am Schluss.',
      simpleTakeaway: 'Erst vergleichen, Fazit IMMER ganz ans Ende!'
    },
    {
      id: 'm3',
      examId: 'j1_1',
      badge: 'Echte Klausur J1.1 · Verwechslung',
      title: 'Verfassungs-Falle: 1849 vs. 1871',
      snippet: '„In der Paulskirchenverfassung hatten die Fürsten noch viel Macht: So hatte der Kaiser ein Veto-Recht …“',
      question: 'Welche historische Verwechslung hat die Lehrkraft am Rand notiert?',
      simpleQuestion: 'Welche zwei Verfassungen wurden hier verwechselt?',
      options: [
        { text: 'Das beschreibt das Kaiserreich (Verfassung von 1871), nicht die Paulskirchenverfassung von 1849!', correct: true },
        { text: '1849 gab es in Deutschland gar keinen König.', correct: false },
        { text: 'Die Paulskirche stand in Berlin.', correct: false }
      ],
      takeaway: 'Sauber trennen: 1849 (Paulskirche – Krone abgelehnt) vs. 1871 (Bismarck-Kaiserreich).',
      simpleTakeaway: '1849 (Paulskirche) NICHT mit 1871 (Kaiserreich) verwechseln!'
    },
    {
      id: 'm4',
      examId: 'j1_1',
      badge: 'Echte Klausur J1.1 · „ug“',
      title: 'Fazit-Falle: Schwammige Begriffe',
      snippet: '„Aus zeitgenössischer Sicht scheiterte die Revolution, da manche Bevölkerungsgruppen unzufrieden waren.“',
      question: 'Was schreibt die Lehrkraft an den Rand („ug — Welche?“)?',
      simpleQuestion: 'Warum streicht der Lehrer „manche Bevölkerungsgruppen“ an?',
      options: [
        { text: 'Viel zu ungenau – man muss konkret benennen, WER (z. B. Arbeiter, radikale Demokraten, Frauen)!', correct: true },
        { text: 'Man darf das Wort „zeitgenössisch“ nicht nutzen.', correct: false },
        { text: 'Alle waren 1849 zufrieden.', correct: false }
      ],
      takeaway: 'Nie „manche Gruppen“ oder „viele Leute“ schreiben! Immer 1–2 konkrete Gruppen nennen.',
      simpleTakeaway: 'Nie „manche Gruppen“ schreiben – immer konkret Namen nennen (Arbeiter, Frauen, Demokraten)!'
    },
    {
      id: 'm5',
      examId: 'j1_2',
      badge: 'Echte Klausur J1.2 · Daten-Detail',
      title: 'Präzisions-Falle: Beschließen vs. Inkrafttreten',
      snippet: '„1c) August 1919: Beschließen der Verfassung der Weimarer Republik.“',
      question: 'Welches Wort korrigierte die Lehrkraft über der Zeile?',
      simpleQuestion: 'Welches genaue Verb wollte die Lehrkraft für August 1919?',
      options: [
        { text: '„Inkrafttreten“ (11. August 1919; beschlossen wurde sie schon am 31. Juli 1919).', correct: true },
        { text: '„Abschaffung“ der Verfassung.', correct: false },
        { text: 'Es war August 1918.', correct: false }
      ],
      takeaway: 'August 1919 = Inkrafttreten der Weimarer Reichsverfassung (11.08.1919).',
      simpleTakeaway: 'August 1919 = INKRAFTTRETEN der Weimarer Verfassung!'
    },
    {
      id: 'm6',
      examId: 'j1_2',
      badge: 'Echte Klausur J1.2 · „ug“',
      title: 'Adressaten-Falle bei „Die Rote Fahne“',
      snippet: '„Mit diesem Artikel in ‚Die Rote Fahne‘ adressiert Rosa Luxemburg die Arbeiter.“',
      question: 'Wie will die Lehrkraft die Adressaten noch präziser benannt haben?',
      simpleQuestion: 'Warum war „die Arbeiter“ hier noch etwas zu ungenau?',
      options: [
        { text: 'An die Großgrundbesitzer (Junker).', correct: false },
        { text: 'An linksrevolutionäre Kräfte / Anhänger des Spartakusbundes (nicht pauschal alle Arbeiter).', correct: true },
        { text: 'An ausländische Diplomaten.', correct: false }
      ],
      takeaway: 'Bei Zeitungsquellen immer die politische Richtung nennen! „Die Rote Fahne“ = linksrevolutionäre Kräfte.',
      simpleTakeaway: '„Die Rote Fahne“ richtet sich an linksrevolutionäre Kräfte (Spartakusbund), nicht alle Arbeiter.'
    },
    {
      id: 'm7',
      examId: 'j1_2',
      badge: 'Echte Klausur J1.2 · −1 VP',
      title: 'Parteienspektrum-Falle: Nur die NSDAP nennen',
      snippet: '„Ein Gegenargument ist, dass manche Parteien demokratiefeindlich waren, wie zum Beispiel die NSDAP.“',
      question: 'Was fehlte der Lehrkraft für volle Punkte bei der Weimar-Erörterung?',
      simpleQuestion: 'Was fehlte hier neben der NSDAP unbedingt noch?',
      options: [
        { text: 'Nichts, die NSDAP reicht als Beispiel.', correct: false },
        { text: 'Das gesamte Spektrum: Weimarer Koalition (SPD, Zentrum, DDP), Vernunftrepublikaner (DVP) & Gegner links (KPD) und rechts (DNVP, NSDAP).', correct: true },
        { text: 'Die exakten Prozentzahlen jeder Wahl.', correct: false }
      ],
      takeaway: 'Bei Weimar-Parteien IMMER das ganze Spektrum nennen: SPD, Zentrum, DDP · DVP · KPD, DNVP, NSDAP.',
      simpleTakeaway: 'Immer alle Lager nennen: Weimarer Koalition (SPD, Zentrum, DDP), DVP, KPD, DNVP, NSDAP!'
    },
    {
      id: 'm8',
      examId: 'j1_1',
      badge: 'Echte Klausur J1.1 · „Zbg“',
      title: 'Zitat-Falle: Kontext verdreht',
      snippet: '„Im Text beschreibt der Autor die Arbeiter mit ‚beraubten, misshandelten Volke‘ (Z. 17f.), um ihr tägliches Arbeitsleid zu zeigen.“',
      question: 'Warum markierte die Lehrkraft „Der Kontext ist anders! Zbg (Zitatbezug)“?',
      simpleQuestion: 'Warum stimmt dieser Zitatbezug (Zbg) nicht?',
      options: [
        { text: 'In Z. 17f. geht es darum, dass die Bourgeoisie Angst vor den Forderungen dieses Volkes hatte und sich hinter fürstlichen Kanonen versteckte.', correct: true },
        { text: 'Man darf keine Zeilenangaben machen.', correct: false },
        { text: 'Das Wort „Volk“ steht nicht im Text.', correct: false }
      ],
      takeaway: 'Zitatbezug (Zbg) prüfen: Übernimm ein Zitat nur in der Bedeutung, die es genau in diesem Satz hat!',
      simpleTakeaway: 'Zitate nie aus dem Zusammenhang reißen – immer den ganzen Satz im Original checken!'
    },
    /* --- 4 NEUE Klausur-Prognose-Fallen --- */
    {
      id: 'm9',
      examId: 'j1_2',
      badge: 'Prognose-Falle · Fachsprache',
      title: 'NS-Propaganda-Falle: „Machtergreifung“ & „Dolchstoß“',
      snippet: '„Nach der Dolchstoßlegende ergriff Hitler am 30. Januar 1933 einfach die Macht.“',
      question: 'Worauf achten BW-Geschichtslehrkräfte bei diesen Begriffen besonders?',
      simpleQuestion: 'Warum sind diese Begriffe ohne Erklärung gefährlich?',
      options: [
        { text: '„Dolchstoßlegende“ war eine rechte Lüge (immer als Propaganda kennzeichnen!), und am 30.1.1933 war es eine „Machtübertragung“ durch Hindenburg, kein gewaltsamer Putsch.', correct: true },
        { text: 'Beide Wörter sind komplett verboten.', correct: false },
        { text: 'Hitler wurde erst 1939 Kanzler.', correct: false }
      ],
      takeaway: 'Distanz zeigen! NS- und Propaganda-Begriffe immer in Anführungszeichen setzen oder präzisieren („Machtübertragung“).',
      simpleTakeaway: 'Propaganda-Wörter immer distanziert nutzen: „sogenannte Dolchstoßlegende“, „Machtübertragung“!'
    },
    {
      id: 'm10',
      examId: 'j1_1',
      badge: 'Prognose-Falle · 1848/49',
      title: 'Verwechslung: Großdeutsch vs. Kleindeutsch',
      snippet: '„Die kleindeutsche Lösung sah vor, Österreich in den neuen deutschen Nationalstaat aufzunehmen.“',
      question: 'Was stimmt an dieser Aussage nicht?',
      simpleQuestion: 'Was wurde hier verdreht?',
      options: [
        { text: 'Es ist genau umgekehrt: Großdeutsch = MIT Österreich, Kleindeutsch = OHNE Österreich (unter Preußen).', correct: true },
        { text: 'Kleindeutsch bedeutet nur Süddeutschland.', correct: false },
        { text: 'Österreich wollte gar keinen Kaiser.', correct: false }
      ],
      takeaway: 'Eselsbrücke: Groß = größer = MIT Österreich. Klein = kleiner = OHNE Österreich.',
      simpleTakeaway: 'Eselsbrücke: GROSS = MIT Österreich. KLEIN = OHNE Österreich.'
    },
    {
      id: 'm11',
      examId: 'j1_2',
      badge: 'Prognose-Falle · Quellenanalyse',
      title: 'Indikativ-Falle: Quelle als Tatsache übernehmen',
      snippet: '„Die Nationalversammlung ist ein feiger Umweg und verrät den Sozialismus.“',
      question: 'Welcher typische Fehler bei der Quellenanalyse steckt in diesem Satz?',
      simpleQuestion: 'Was fehlt in diesem Analyse-Satz?',
      options: [
        { text: 'Es fehlt die sprachliche Distanz (Konjunktiv I / „Laut Luxemburg sei …“). So klingt es wie deine eigene Meinung!', correct: true },
        { text: 'Der Satz ist zu kurz.', correct: false },
        { text: 'Man darf das Wort „Sozialismus“ nicht benutzen.', correct: false }
      ],
      takeaway: 'In Quellenanalysen IMMER indirekte Rede (Konjunktiv I) und Redeverben nutzen: „Luxemburg behauptet, die Nationalversammlung sei …“',
      simpleTakeaway: 'Nie so schreiben, als wäre es Fakt! Immer: „Luxemburg behauptet, dass …“ / „sei …“.'
    },
    {
      id: 'm12',
      examId: 'j1_2',
      badge: 'Prognose-Falle · Weimar',
      title: 'Monokausalitäts-Falle: Nur ein Grund für 1933',
      snippet: '„Die Weimarer Republik scheiterte nur wegen der Weltwirtschaftskrise 1929.“',
      question: 'Warum reicht ein einziger Grund in der Oberstufe nicht für volle VP?',
      simpleQuestion: 'Warum verliert man bei „nur wegen …“ Punkte?',
      options: [
        { text: 'Historische Ereignisse sind multikausal: Krise 1929 + Verfassungsschwächen (Art. 48) + fehlende Demokraten + Rolle der Eliten wirkten zusammen.', correct: true },
        { text: 'Die Weltwirtschaftskrise hatte gar keinen Einfluss auf Deutschland.', correct: false },
        { text: 'Die Krise war schon 1923 vorbei.', correct: false }
      ],
      takeaway: 'Nie „nur wegen …“ schreiben! Immer mehrere Ursachen verknüpfen (Wirtschaft + Verfassung + Gesellschaft/Eliten).',
      simpleTakeaway: 'Nie „nur wegen …“! Es waren immer mehrere Gründe zusammen (Krise + Art. 48 + fehlende Demokraten).'
    },
    /* --- 3 NEUE Lernzettel-Methoden- & Fakten-Fallen --- */
    {
      id: 'm13',
      examId: 'j1_1',
      badge: 'Lernzettel S. 5 · Statistik-Falle',
      title: 'BIP-pro-Kopf-Falle: Durchschnitt ≠ Wohlstand für alle',
      snippet: '„Weil das BIP pro Kopf im 19. Jahrhundert stark stieg, lebten alle Fabrikarbeiter in Wohlstand.“',
      question: 'Welche Grenze der Statistik nennt dein Lernzettel (S. 5) ausdrücklich?',
      simpleQuestion: 'Warum stimmt dieser Schluss aus dem BIP pro Kopf nicht?',
      options: [
        { text: 'Das BIP pro Kopf misst nur den Durchschnitt je Einwohner – über die gerechte Verteilung zwischen Arm und Reich sagt es wenig aus!', correct: true },
        { text: 'Das BIP pro Kopf misst nur die Zahl der Patente.', correct: false },
        { text: 'Das BIP sank im 19. Jahrhundert auf Null.', correct: false }
      ],
      takeaway: 'Lernzettel S. 5: Gesamtes BIP = Wirtschaftsleistung; BIP pro Kopf = Durchschnitt je Einwohner (sagt NICHTS über soziale Ungleichheit!).',
      simpleTakeaway: 'BIP pro Kopf ist nur ein Durchschnitt – wenn wenige superreich sind, können Arbeiter trotzdem arm sein!'
    },
    {
      id: 'm14',
      examId: 'j1_1',
      badge: 'Lernzettel S. 5 · Statistik-Falle',
      title: 'Kausalitäts-Falle: Zeitlicher Zusammenhang ≠ Ursache',
      snippet: '„Zwischen 1880 und 1914 stieg die Zahl der Tageszeitungstitel von 863 auf 3.716, gleichzeitig stiegen die Patente auf das 16,6-Fache. Also sorgten Zeitungen direkt für die Erfindungen.“',
      question: 'Welcher Denkfehler steckt in dieser Statistik-Deutung?',
      simpleQuestion: 'Was ist an diesem Schluss aus zwei steigenden Zahlen falsch?',
      options: [
        { text: 'Ein zeitlicher Zusammenhang allein beweist noch keine Ursache! Außerdem messen Zeitungstitel, Auflagen und Patente jeweils etwas ganz anderes.', correct: true },
        { text: '1880 gab es in Deutschland noch gar keine Zeitungen.', correct: false },
        { text: 'Man darf Statistiken nie mit historischen Ursachen verbinden.', correct: false }
      ],
      takeaway: 'Lernzettel S. 5: Immer prüfen, WAS genau gezählt wurde (Titel ≠ Auflage ≠ Abos), und: zeitlicher Zusammenhang ≠ Ursache!',
      simpleTakeaway: 'Nur weil zwei Dinge gleichzeitig steigen, ist das eine nicht automatisch der Grund für das andere!'
    },
    {
      id: 'm15',
      examId: 'j1_1',
      badge: 'Lernzettel S. 4 · 1871-Falle',
      title: 'Wahlrecht-Falle im Kaiserreich 1871',
      snippet: '„Im Kaiserreich 1871 galt überall das gleiche Wahlrecht für alle Erwachsenen.“',
      question: 'Welche zwei wichtigen Einschränkungen aus deinem Lernzettel (S. 4) fehlen hier?',
      simpleQuestion: 'Was stimmt an „gleiches Wahlrecht für alle“ im Jahr 1871 nicht?',
      options: [
        { text: '1. Frauen waren komplett ausgeschlossen! 2. Im Preußischen Landtag galt das ungleiche, öffentliche Dreiklassenwahlrecht (nur im Reichstag war es für Männer ab 25 gleich/geheim).', correct: true },
        { text: 'Nur Frauen durften den Reichstag wählen.', correct: false },
        { text: 'Männer durften erst ab 60 Jahren wählen.', correct: false }
      ],
      takeaway: '1871 sauber trennen: Reichstag (Männer ab 25, gleich & geheim, aber ungleiche Wahlkreise) vs. Preußischer Landtag (Dreiklassenwahlrecht, öffentlich & ungleich) – Frauen überall ausgeschlossen!',
      simpleTakeaway: '1871: Frauen durften gar nicht wählen, und in Preußen galt das unfaire Dreiklassenwahlrecht!'
    }
  ],

  /* ============================================================
     7. SCHREIB-TIPPS & TEXTSORTEN-SPICKZETTEL
     ============================================================ */
  writingGuides: [
    {
      id: 'quellenanalyse',
      operator: 'Analysieren',
      title: 'Quellenanalyse (Textquelle)',
      definition: 'Materialien oder Sachverhalte systematisch untersuchen und auswerten (4 Arbeitsschritte in BW).',
      simpleDefinition: 'Einen historischen Text in 4 klaren Schritten auseinandernehmen.',
      vpHint: 'Oft 8–19 VP (Hauptaufgabe!)',
      steps: [
        {
          num: '1',
          name: 'Formale Beschreibung (Einleitung)',
          mustHave: [
            'Textsorte (z. B. Zeitungsartikel, Rede, Flugblatt) & unterscheiden: zeitgenössische Quelle vs. spätere historische Darstellung!',
            'Titel & Autor (inkl. Rolle/Partei, z. B. Rosa Luxemburg, Spartakusbund)',
            'Datum & Ort / Zeitung (z. B. „Die Rote Fahne“, 20.11.1918)',
            'Adressaten (genau sein! z. B. „linksrevolutionäre Kräfte“, nicht nur „Arbeiter“)',
            'Anlass & Hauptthema in einem Satz'
          ],
          simpleMustHave: [
            'Was für ein Text ist es? (Und: damals entstanden = Quelle, oder später = Darstellung?)',
            'Wer hat ihn geschrieben + welche Partei/Rolle?',
            'Wann und wo erschienen?',
            'Wer soll das lesen? (so genau wie möglich!)',
            'Worum geht es kurz gesagt?'
          ]
        },
        {
          num: '2',
          name: 'Inhaltliche Analyse (+ Sprache)',
          mustHave: [
            'Argumentation Schritt für Schritt im Konjunktiv I (indirekte Rede!) wiedergeben',
            'Aussagen mit Zeilenangaben belegen: (vgl. Z. 15–18)',
            'Sprachliche Mittel nennen + Zitat + WIRKUNG erklären',
            'Standort / Perspektive des Autors herausarbeiten (parteiisch? welches Ziel?)'
          ],
          simpleMustHave: [
            'Was behauptet der Autor? Immer mit „er behauptet / sei …“ schreiben!',
            'Zeilennummern dazu: (vgl. Z. 15–18)',
            '1–2 Sprachmittel (z. B. Ironie, Metapher) + erklären, WAS sie bewirken',
            'Auf wessen Seite steht der Autor?'
          ]
        },
        {
          num: '3',
          name: 'Historischer Kontext (Einordnung)',
          mustHave: [
            'Aufgabe prüfen! Steht dort „ohne hist. Kontext“ (wie J1.1)? Sonst Pflicht!',
            'Was passierte kurz vor dem Datum? (z. B. 9.11.1918, Übergangsregierung, Räterepublik vs. Nationalversammlung)',
            'Warum schreibt der Autor genau JETZT so?'
          ],
          simpleMustHave: [
            'Check: Ist Kontext überhaupt verlangt? (Meistens ja!)',
            'Was passierte kurz vor dem Datum? (2–3 Fakten + Jahreszahl)',
            'Warum schreibt der Autor gerade jetzt diesen Text?'
          ]
        },
        {
          num: '4',
          name: 'Resümee / Gesamtaussage',
          mustHave: [
            'Knappe Zusammenfassung in 2–3 Sätzen',
            'Leitfrage aus der Aufgabe direkt beantworten (z. B. Schuldfrage, Ziel)',
            'Perspektive / Standort des Autors kurz bündeln'
          ],
          simpleMustHave: [
            'In 2–3 Sätzen: Was will der Autor erreichen?',
            'Direkte Antwort auf die Frage aus der Aufgabenstellung'
          ]
        }
      ],
      phrases: [
        {
          label: 'Einleitung',
          text: 'Der vorliegende [Textsorte] mit dem Titel „…“, verfasst von [Autor, Rolle] am [Datum] in [Zeitung], richtet sich an [Adressaten] und thematisiert …',
          simpleText: 'Der [Artikel/Brief] „…“ von [Autor] vom [Datum] richtet sich an [Leser] und handelt von …'
        },
        {
          label: 'Argumentation',
          text: 'Zunächst stellt der Verfasser die These auf, dass … (vgl. Z. …). Dies begründet er damit, dass …',
          simpleText: 'Zuerst behauptet der Autor, dass … (vgl. Z. …). Als Grund nennt er …'
        },
        {
          label: 'Sprache & Wirkung',
          text: 'Durch die [Metapher / Ironie / rhetorische Frage] „…“ (Z. …) verstärkt der Autor …, um bei den Lesern Empörung / Handlungsdruck zu wecken.',
          simpleText: 'Mit der [Ironie / Metapher] „…“ (Z. …) macht der Autor die Gegner lächerlich und will die Leser aufrütteln.'
        },
        {
          label: 'Historischer Kontext',
          text: 'Historisch einzuordnen ist die Quelle unmittelbar nach [Ereignis + Datum], als die zentrale Streitfrage lautete, ob …',
          simpleText: 'Der Text entstand kurz nach [Ereignis + Datum]. Damals stritt man darüber, ob …'
        },
        {
          label: 'Resümee',
          text: 'Zusammenfassend verfolgt [Autor] aus [Perspektive] das Ziel, [Adressaten] davon zu überzeugen, dass …',
          simpleText: 'Kurz gesagt: [Autor] will aus Sicht von [Gruppe] erreichen, dass …'
        }
      ],
      killers: [
        'Nacherzählen statt Analysieren (immer „Der Autor behauptet / sei …“, nie als Fakt übernehmen!)',
        'Sprachmittel nur nennen ohne Wirkung („Er nutzt eine Metapher“ reicht nicht!)',
        'Adressaten zu ungenau („die Menschen“ / „die Arbeiter“)',
        'Zitate aus dem Zusammenhang reißen (Zbg-Fehler!)'
      ],
      rhetoricBox: [
        { device: 'Rhetorische Frage', example: '„Wer hat auf den Barrikaden gekämpft?“', effect: 'Lenkt den Leser auf eine offensichtliche Antwort und weckt Empörung.' },
        { device: 'Distanzierende Anführungszeichen', example: '„Volk“, „Nation“, „würdige“ Diskussion', effect: 'Zeigt: Der Autor hält diese Wörter der Gegner für verlogen.' },
        { device: 'Ironie / Sarkasmus', example: '„Nichts zu machen! Wohlan, wir fügen uns …“', effect: 'Macht die Gegner lächerlich und stellt sie als naiv dar.' },
        { device: 'Drastische Metapher', example: '„ihr Herz schlägt im Kassenschrank“', effect: 'Macht abstrakte Kritik bildhaft, emotional und einprägsam.' },
        { device: 'Klimax (Steigerung)', example: '„gestern Schwäche, heute Zweideutigkeit, morgen Verrat“', effect: 'Baut Druck auf – Leser sollen sofort handeln.' }
      ]
    },
    {
      id: 'eroerterung',
      operator: 'Erörtern',
      title: 'Erörterung (Pro / Contra + Urteil)',
      definition: 'Zu einer gegebenen These durch Abwägen von Pro- und Kontra-Argumenten ein begründetes Ergebnis formulieren.',
      simpleDefinition: 'Pro- und Contra-Gründe sammeln, vergleichen und am Ende klar urteilen.',
      vpHint: 'Oft 8–13 VP',
      steps: [
        {
          num: '1',
          name: 'Knappe Einleitung',
          mustHave: ['Problemfrage aus der Aufgabe kurz aufgreifen (1–2 Sätze)', 'Noch KEIN endgültiges Urteil vorwegnehmen'],
          simpleMustHave: ['Frage kurz in 1–2 Sätzen einleiten', 'Ergebnis noch NICHT verraten']
        },
        {
          num: '2',
          name: 'Pro-Argumente (mit Beispielen!)',
          mustHave: ['Mindestens 3 starke Argumente für die eine Seite', 'Schema: Behauptung → Begründung → konkretes Beispiel (z. B. Weimarer Koalition, 1923, Paulskirche)'],
          simpleMustHave: ['3 gute Pro-Gründe', 'Zu jedem Grund ein konkretes historisches Beispiel nennen!']
        },
        {
          num: '3',
          name: 'Contra-Argumente (Gegenseite)',
          mustHave: ['Mindestens 3 starke Gegenargumente', 'Konkrete Gruppen/Parteien/Ereignisse benennen (nie „manche Gruppen“!)'],
          simpleMustHave: ['3 gute Contra-Gründe', 'Konkrete Namen nennen (nie „manche Leute“ schreiben!)']
        },
        {
          num: '4',
          name: 'Abwägendes Fazit',
          mustHave: ['Beide Seiten gegeneinander abwägen: Was wiegt schwerer?', 'Gern differenzieren: kurzfristig/zeitgenössisch vs. langfristig/heute', 'Klare eigene Position begründen'],
          simpleMustHave: ['Kurz vergleichen: Welche Seite wiegt schwerer?', 'Trick: Kurzfristig vs. langfristig trennen!', 'Klare eigene Antwort am Ende']
        }
      ],
      phrases: [
        {
          label: 'Pro',
          text: 'Für die These, dass …, spricht zunächst, dass … Dies zeigt sich besonders am Beispiel …',
          simpleText: 'Dafür spricht erstens, dass … Ein gutes Beispiel dafür ist …'
        },
        {
          label: 'Contra',
          text: 'Dem lässt sich jedoch entgegenhalten, dass … Besonders deutlich wird dies bei …',
          simpleText: 'Dagegen spricht aber, dass … Das sieht man besonders an …'
        },
        {
          label: 'Differenzierung',
          text: 'Während aus zeitgenössischer Sicht … überwiegt, zeigt sich aus langfristiger Perspektive, dass …',
          simpleText: 'Kurzfristig gesehen stimmt …, aber langfristig zeigt sich …'
        },
        {
          label: 'Fazit',
          text: 'Wägt man beide Seiten gegeneinander ab, überwiegen letztlich die Argumente für …, da …',
          simpleText: 'Unterm Strich überwiegt für mich …, weil …'
        }
      ],
      killers: [
        'Ungenau („ug“): „manche Bevölkerungsgruppen“, „viele Parteien“ ohne Namen!',
        'Nur 1 Partei nennen (bei Weimar immer Weimarer Koalition + KPD + DNVP + NSDAP!)',
        'Verfassungen verwechseln (Paulskirche 1849 vs. Kaiserreich 1871)',
        'Kein echtes Abwägen im Fazit'
      ]
    },
    {
      id: 'statistik',
      operator: 'Vergleichen',
      title: 'Statistik beschreiben & vergleichen',
      definition: 'Gemeinsamkeiten und Unterschiede kriterienorientiert herausarbeiten – beginnend mit einer formalen Beschreibung.',
      simpleDefinition: 'Erst kurz erklären, was die Tabelle zeigt – dann Zahlen vergleichen – ganz am Ende Fazit.',
      vpHint: 'Oft 6–8 VP',
      steps: [
        {
          num: '1',
          name: 'Formale Beschreibung (immer zuerst!)',
          mustHave: ['Titel & Quelle (falls fehlend: „unbekannte Quelle“)', 'Darstellungsform (Tabelle / Diagramm)', 'Zeitraum & Zeitabstände (z. B. 1700–1850, 50-Jahres-Schritte)', 'Einheiten: absolute Zahlen (Mio.) & relative Zahlen (% zum Vorwert)'],
          simpleMustHave: ['Titel + Quelle (oder „unbekannt“)', 'Tabelle oder Diagramm?', 'Zeitraum + Abstände', 'Einheiten (Mio. und % worauf bezogen?)']
        },
        {
          num: '2',
          name: 'Gemeinsamer Trend',
          mustHave: ['Was gilt für beide Länder gemeinsam? (z. B. Bevölkerung steigt stetig)'],
          simpleMustHave: ['Was ist bei beiden Ländern gleich? (z. B. beide wachsen)']
        },
        {
          num: '3',
          name: 'Systematischer Vergleich',
          mustHave: ['Absolute Zahlen vergleichen (England viel größer)', 'Relative Zuwächse vergleichen (Deutschland wächst prozentual viel schneller)', 'Besondere Knicke/Sprünge benennen (England 1750–1800 leichter Rückgang der Rate)'],
          simpleMustHave: ['Gesamt-Zahlen (Mio.) vergleichen', 'Prozent-Wachstum vergleichen', 'Besondere Sprünge oder Knicke nennen']
        },
        {
          num: '4',
          name: 'Erklären, begrenzen & Fazit (am Schluss!)',
          mustHave: [
            'Plausible Ursachen aus dem historischen Kontext nennen – aber Achtung: Zeitlicher Zusammenhang allein beweist keine Ursache!',
            'Grenzen der Zahlen prüfen (z. B. BIP pro Kopf sagt nichts über soziale Verteilung; Patente zeigen Erfindungstätigkeit, nicht direkt Industrieproduktion; Zeitungstitel ≠ Auflagen)',
            'Kern-Ergebnis in 2 Sätzen bündeln – NIEMALS vor dem Vergleich!'
          ],
          simpleMustHave: [
            'Mögliche Gründe aus Geschichte nennen – aber: Gleichzeitig ≠ automatisch Ursache!',
            'Grenzen nennen (z. B. BIP pro Kopf = nur Durchschnitt; Patente ≠ ganze Produktion)',
            '2 Sätze Fazit – IMMER ganz am Schluss!'
          ]
        }
      ],
      phrases: [
        {
          label: 'Formal',
          text: 'Die Tabelle „…“ (ohne Quellenangabe) zeigt die Entwicklung von … zwischen … und … in 50-Jahres-Schritten in absoluten Zahlen (Mio.) sowie prozentualen Zuwächsen zum Vorwert.',
          simpleText: 'Die Tabelle „…“ (unbekannte Quelle) zeigt von … bis … sowohl Gesamt-Zahlen (Mio.) als auch Prozent-Zuwächse zur Zeile davor.'
        },
        {
          label: 'Unterschied',
          text: 'Auffällig ist, dass … relativ deutlich dynamischer wächst als …, obwohl … absolut betrachtet klar vorn bleibt.',
          simpleText: 'Deutschland wächst prozentual viel schneller, aber England hat insgesamt trotzdem fast doppelt so viele Menschen.'
        },
        {
          label: 'Kritische Grenze (Lernzettel S. 5)',
          text: 'Aussagekräftig sind die Zahlen zwar für [Erfindungstätigkeit / Durchschnitt], jedoch lässt sich daraus allein nicht ablesen, wie [Industrieproduktion / Verteilung zwischen Arm und Reich] konkret aussah.',
          simpleText: 'Die Zahlen zeigen zwar […], aber man kann daraus allein nicht direkt ablesen, wie […] war.'
        }
      ],
      killers: [
        '„Fazit vor Vergleich“: Fazit IMMER ganz ans Ende!',
        'Absolute Zahlen (Mio.) und Prozent-Wachstum verwechseln',
        'Zeitlichen Zusammenhang vorschnell als Ursache darstellen (Lernzettel S. 5!)',
        'BIP pro Kopf mit gerechter Verteilung gleichsetzen oder Zeitungstitel mit Auflagen verwechseln'
      ]
    },
    {
      id: 'daten',
      operator: 'Benennen',
      title: 'Daten & Kurzaufgaben',
      definition: 'Begriffe, Daten oder historische Ereignisse ohne weitere Erläuterung präzise angeben.',
      simpleDefinition: 'Kurz, knapp, genau – keine langen Romane!',
      vpHint: '2–3 VP (Schnelle Punkte!)',
      steps: [
        {
          num: '1',
          name: 'Prozess vs. Einzeldatum trennen',
          mustHave: ['Prozesse → Jahrzehnt („1780er Jahre“, „1830er Jahre“)', 'Einzelereignisse → genaues Datum („9.11.1918“, „30.01.1933“)', 'Phasen → Zeitraum („1918 bis 1939“)'],
          simpleMustHave: ['Industrialisierung = Jahrzehnt („1780er Jahre“)', 'Revolution = genaues Datum („9.11.1918“)', 'Zwischenkriegszeit = „1918–1939“']
        },
        {
          num: '2',
          name: 'Präzises Fachverb wählen',
          mustHave: ['August 1919 = „Inkrafttreten“ (nicht „Beschließen“) der Weimarer Verfassung', '30.01.1933 = „Ernennung / Machtübertragung“'],
          simpleMustHave: ['August 1919 = „Inkrafttreten“ der Verfassung', '30.1.1933 = „Ernennung Hitlers“']
        }
      ],
      phrases: [
        {
          label: 'Spick-Merksatz',
          text: '1780er ENG · 1830er DE · 1848/49 Paulskirche · 9.11.1918 Rev. · Aug. 1919 Inkrafttreten · 1923 Krise · 1929 Börsencrash · 30.1.1933 Hitler.',
          simpleText: '1780er ENG · 1830er DE · 1848/49 · 9.11.1918 · Aug. 1919 · 1923 · 1929 · 30.1.1933.'
        }
      ],
      killers: [
        '„1780“ statt „1780er Jahre“ (−0,5 VP!)',
        '„Beschließen“ statt „Inkrafttreten“ (August 1919)',
        'Zu viel Text bei „Benennen“ – spar dir die Zeit für die großen Aufgaben!'
      ]
    }
  ]
};
