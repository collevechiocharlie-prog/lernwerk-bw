export const SPORT_DATA = {
  subjectId: 'sport',
  handouts: [
    { id: 'h1', title: 'Was ist Sport?', detail: 'Merkmale, Fair Play, Schulsport/Abi & 5 Themenfelder' },
    { id: 'h2', title: 'Bewegung, Spiel & Sport', detail: 'disportare, enges/weites Verständnis & Abgrenzung' },
    { id: 'h3', title: 'Struktur des Sports', detail: 'Staatlich, gemeinnützig (IOC/Vereine), kommerziell, frei' },
    { id: 'h4', title: 'Spiegelbild der Gesellschaft', detail: 'Wechselwirkung, Leistungsdruck/Doping, Individualisierung, Digitalisierung' },
    { id: 'h5', title: 'Jugend & Sport', detail: 'Leistungs-/Schul-/Breitensport, Social Media, Motivation & SINUS-Studie' }
  ],

  /* ============================================================
     1. SORTIER-LABOR (4 interaktive Klassifikations-Spiele)
     ============================================================ */
  sortGames: [
    {
      id: 'begriff_vergleich',
      topic: 'grundlagen',
      shortTab: 'Sport · Spiel · Bewegung',
      tag: 'Handout 1 & 2 · Klassiker-Aufgabe',
      title: 'Sport, Spiel, Bewegung oder Alltag?',
      desc: 'Ordne jede Aktivität exakt zu – achte auf Strukturgrad, Regelbarkeit und Zweckbindung!',
      simpleDesc: 'Tippe an: Ist das Sport, Spiel, Bewegung oder nur Alltag?',
      categories: [
        { id: 'sport', label: 'Sport (eng)', color: 'prussian' },
        { id: 'spiel', label: 'Spiel', color: 'sage' },
        { id: 'bewegung', label: 'Bewegung', color: 'ochre' },
        { id: 'alltag', label: 'Alltag / Beruf', color: 'crimson' }
      ],
      cards: [
        {
          id: 'b1',
          text: '100-Meter-Sprint bei den Olympischen Spielen nach internationalem Regelwerk.',
          simpleText: '100m-Sprint bei Olympia mit festen Regeln.',
          category: 'sport',
          explanation: 'Enges Sportverständnis: leistungs-/wettkampforientiert, international festgelegtes Regelwerk und klare Bewegungstechnik.',
          simpleExplanation: 'Klarer Wettkampfsport (enges Sportverständnis)!'
        },
        {
          id: 'b2',
          text: 'Zombieball in der Halle, bei dem die Klasse die Regeln anpasst, damit alle faire Chancen haben.',
          simpleText: 'Zombieball mit selbst angepassten Regeln für mehr Fairness.',
          category: 'spiel',
          explanation: 'Typisch Spiel: freiwillig, freudvoll, ohne übergeordneten Zweck – und veränderbare Spielregeln (z. B. für Chancengleichheit)!',
          simpleExplanation: 'Spiel! Regeln sind veränderbar und der Spaß steht im Vordergrund.'
        },
        {
          id: 'b3',
          text: 'Ein entspannter Waldlauf, bei dem man den Waldboden, Geräusche und die feuchte Kühle bewusst wahrnimmt.',
          simpleText: 'Locker durch den Wald laufen und Natur & Geräusche spüren.',
          category: 'bewegung',
          explanation: 'Bewegung ist am wenigsten strukturiert, bietet den größten Freiraum und ermöglicht Sinneserfahrungen mit der Umwelt.',
          simpleExplanation: 'Bewegung! Kaum Regeln, viel Freiraum und Sinneserfahrung.'
        },
        {
          id: 'b4',
          text: 'Ein Dachdecker trägt schwere Ziegel aufs Dach, und morgens putzt er sich die Zähne.',
          simpleText: 'Ziegel aufs Dach schleppen (Beruf) oder Zähneputzen.',
          category: 'alltag',
          explanation: 'Abgrenzung (Handout „Was ist Sport?“): Zweckgebundene Alltags- und Berufsbewegungen (Körperpflege, Handwerk) zählen NICHT als Sport!',
          simpleExplanation: 'Kein Sport! Das sind zweckgebundene Alltags- oder Berufsbewegungen.'
        },
        {
          id: 'b5',
          text: 'Badminton-Turnier im Verein mit Schiedsrichter, Zählweise und festen Spielfeldmaßen.',
          simpleText: 'Badminton-Wettkampf nach offiziellen Turnierregeln.',
          category: 'sport',
          explanation: 'Olympische Wettkampfsportart mit festgelegtem Regelwerk und spezifischen Techniken (enges Sportverständnis).',
          simpleExplanation: 'Sport! Leistungs- und wettkampforientiert mit festen Regeln.'
        },
        {
          id: 'b6',
          text: 'Fang- und Straßenspiele auf dem Schulhof ohne Verein oder Schiedsrichter.',
          simpleText: 'Fangen spielen auf dem Schulhof mit Freunden.',
          category: 'spiel',
          explanation: 'Freudvolle, freiwillige Spielidee mit flexiblen Regeln, die je nach Gruppe angepasst werden können.',
          simpleExplanation: 'Spiel – freiwillig, flexibel, ohne Leistungsdruck.'
        },
        {
          id: 'b7',
          text: 'Zu Fuß oder mit dem Fahrrad eine Strecke zurücklegen oder einfach einen Stein möglichst weit werfen.',
          simpleText: 'Einfach eine Strecke laufen/radeln oder einen Stein weit werfen.',
          category: 'bewegung',
          explanation: 'Zielgerichtete körperliche Betätigung ohne festes Regelwerk – am wenigsten strukturiert.',
          simpleExplanation: 'Bewegung: zielgerichtet, aber ohne festes Regelwerk.'
        }
      ]
    },
    {
      id: 'struktur_vier',
      topic: 'grundlagen',
      shortTab: 'Struktur (4 Bereiche)',
      tag: 'Handout 3 · Struktur des Sports',
      title: 'Die 4 Organisationsbereiche des Sports',
      desc: 'Ordne jedes Angebot den 4 Bereichen in Deutschland zu: Staatlich, Gemeinnützig, Kommerziell oder Nicht organisiert.',
      simpleDesc: 'Wohin gehört das Angebot? Staat, Verein, Firma (kommerziell) oder frei?',
      categories: [
        { id: 'staat', label: 'Staatlich', color: 'prussian' },
        { id: 'gemein', label: 'Gemeinnützig', color: 'sage' },
        { id: 'kommerz', label: 'Kommerziell', color: 'crimson' },
        { id: 'frei', label: 'Nicht organisiert', color: 'ochre' }
      ],
      cards: [
        {
          id: 'st1',
          text: 'Verbindlicher Sportunterricht in der Schule und Sportkurse an einer Universität (Hochschulsport).',
          simpleText: 'Schulsport und Uni-Sport (Hochschulsport).',
          category: 'staat',
          explanation: 'Beides gehört zum staatlich organisierten Sport! Schulsport ist während der gesamten Schulzeit verbindlich.',
          simpleExplanation: 'Staatlich! Schulsport und Hochschulsport gehören zum Staat.'
        },
        {
          id: 'st2',
          text: 'Tischtennis- oder Fußballtraining im lokalen Sportverein mit ehrenamtlichem Trainer ohne Gewinnabsicht.',
          simpleText: 'Training im Sportverein mit ehrenamtlicher Leitung.',
          category: 'gemein',
          explanation: 'Gemeinnützig organisierter Sport: den Mitgliederinteressen verpflichtet, überwiegend ehrenamtlich, KEINE Gewinnorientierung.',
          simpleExplanation: 'Gemeinnützig! Vereine arbeiten ehrenamtlich und nicht für Gewinn.'
        },
        {
          id: 'st3',
          text: 'Ein Fitnessstudio mit Monatsabo, professionelle Skischulen oder eine gemietete Soccerhalle.',
          simpleText: 'Fitnessstudio, bezahlte Skischule oder Soccerhalle.',
          category: 'kommerz',
          explanation: 'Kommerzielle Sportanbieter: auf Gewinnerzielung ausgerichtet, mit ausgebildetem haupt- oder nebenberuflichem Personal.',
          simpleExplanation: 'Kommerziell! Ziel ist Gewinn – mit bezahltem Personal.'
        },
        {
          id: 'st4',
          text: 'Spontan mit Freunden auf dem Bolzplatz kicken oder allein im Park joggen gehen.',
          simpleText: 'Joggen im Park oder kicken auf dem Bolzplatz.',
          category: 'frei',
          explanation: 'Nicht organisierter Freizeitsport: spontan, flexibel, freiwillig, ohne feste Institution oder Verein.',
          simpleExplanation: 'Nicht organisiert! Komplett frei und spontan.'
        },
        {
          id: 'st5',
          text: 'Ein regionaler Handballverband, der den Ligabetrieb organisiert und Schiedsrichter ausbildet.',
          simpleText: 'Sportverband, der Ligen plant und Trainer/Schiris ausbildet.',
          category: 'gemein',
          explanation: 'Sportverbände gehören zum gemeinnützig organisierten Sport (höchste internationale Institution: das IOC).',
          simpleExplanation: 'Gemeinnützig! Verbände gehören wie Vereine zum gemeinnützigen Bereich.'
        },
        {
          id: 'st6',
          text: 'Eine Schul-AG und der Wettbewerb „Jugend trainiert für Olympia“.',
          simpleText: 'Sport-AG an der Schule & „Jugend trainiert für Olympia“.',
          category: 'staat',
          explanation: 'Aktivitäten im Rahmen der Schule zählen zum staatlich organisierten Schulsport.',
          simpleExplanation: 'Staatlich – weil es über die Schule läuft.'
        }
      ]
    },
    {
      id: 'motivation_check',
      topic: 'gesellschaft',
      shortTab: 'Intrinsisch vs. Extrinsisch',
      tag: 'Handout 5 · Jugend & Sport',
      title: 'Motivation von Jugendlichen: Innen oder Außen?',
      desc: 'Unterscheide sauber zwischen intrinsischer Motivation (Antrieb von innen) und extrinsischer Motivation (Antrieb von außen).',
      simpleDesc: 'Kommt der Antrieb von INNEN (Spaß/Gefühl) oder von AUSSEN (Belohnung/Status)?',
      categories: [
        { id: 'intrinsisch', label: 'Intrinsisch (von innen)', color: 'sage' },
        { id: 'extrinsisch', label: 'Extrinsisch (von außen)', color: 'prussian' }
      ],
      cards: [
        {
          id: 'mo1',
          text: 'Pure Freude und Spaß an der Bewegung selbst – man verliert dabei völlig das Zeitgefühl.',
          simpleText: 'Man macht Sport einfach, weil die Bewegung selbst mega Spaß macht.',
          category: 'intrinsisch',
          explanation: 'Klassisch intrinsisch: Der Antrieb liegt in der Tätigkeit selbst (Freude & Spaß an Bewegung).',
          simpleExplanation: 'Intrinsisch! Der Spaß kommt direkt von innen.'
        },
        {
          id: 'mo2',
          text: 'Man trainiert hart, um einen Pokal, Geldprämien oder Lob von Trainer und Eltern zu bekommen.',
          simpleText: 'Man trainiert für Pokale, gute Noten oder Lob von anderen.',
          category: 'extrinsisch',
          explanation: 'Extrinsisch: Der Antrieb kommt durch äußere Belohnung und Anerkennung.',
          simpleExplanation: 'Extrinsisch! Belohnung & Anerkennung kommen von außen.'
        },
        {
          id: 'mo3',
          text: 'Das eigene Erleben von merkbaren persönlichen Fortschritten (z. B. endlich einen neuen Trick schaffen).',
          simpleText: 'Man freut sich über den eigenen Fortschritt (z. B. neuer Trick klappt!).',
          category: 'intrinsisch',
          explanation: 'Laut Handout „Jugend und Sport“ gehört das Erleben merkbarer Fortschritte zur intrinsischen Motivation!',
          simpleExplanation: 'Intrinsisch! Eigenen Fortschritt zu spüren motiviert von innen.'
        },
        {
          id: 'mo4',
          text: 'Man geht ins Fitnessstudio, vor allem für sozialen Status, Likes oder um dazuzugehören.',
          simpleText: 'Man trainiert für Status, Likes oder um in der Gruppe dazuzugehören.',
          category: 'extrinsisch',
          explanation: 'Soziale Zugehörigkeit und Status sind äußere Faktoren → extrinsische Motivation.',
          simpleExplanation: 'Extrinsisch! Status und Anerkennung durch andere kommen von außen.'
        }
      ]
    },
    {
      id: 'themenfelder',
      topic: 'grundlagen',
      shortTab: '5 Themenfelder',
      tag: 'Handout 1 · Sportwissenschaft',
      title: 'Die 5 Themenfelder der Sportwissenschaft',
      desc: 'In welches sportwissenschaftliche Themenfeld gehört welche Klausurfrage?',
      simpleDesc: 'Ordne jedes Beispiel dem richtigen Sport-Themenfeld zu!',
      categories: [
        { id: 'leben', label: 'Sport & Leben', color: 'ochre' },
        { id: 'bewegung', label: 'Bewegungs-wiss.', color: 'prussian' },
        { id: 'bio', label: 'Sportbiologie', color: 'crimson' },
        { id: 'training', label: 'Trainings-wiss.', color: 'sage' },
        { id: 'soz', label: 'Soz./Psych./Ökon.', color: 'prussian' }
      ],
      cards: [
        {
          id: 'tf1',
          text: 'Wie funktionieren Herz-Kreislauf-System, Atmung, Muskulatur und wie vermeidet man Sportverletzungen?',
          simpleText: 'Herz-Kreislauf, Atmung, Muskeln & Verletzungen vermeiden.',
          category: 'bio',
          explanation: 'Sportbiologie untersucht Körperbau, Organe (Herz, Lunge, Skelett, Muskeln) und Verletzungsprophylaxe.',
          simpleExplanation: 'Sportbiologie – alles rund um den menschlichen Körper!'
        },
        {
          id: 'tf2',
          text: 'Analyse von Bewegungsabläufen und Techniken (z. B. Handballsprungwurf), Messverfahren & Bewegungslernen.',
          simpleText: 'Technik-Analyse (z. B. Handballwurf) & Bewegungslernen.',
          category: 'bewegung',
          explanation: 'Bewegungswissenschaft beschäftigt sich mit Technik, Bewegungsabläufen, Messverfahren und dem Lernen neuer Bewegungen.',
          simpleExplanation: 'Bewegungswissenschaft – wie eine Technik genau abläuft.'
        },
        {
          id: 'tf3',
          text: 'Trainingsplanung, Belastungsmerkmale und gezielte Verbesserung von Ausdauer, Kraft, Schnelligkeit & Koordination.',
          simpleText: 'Trainingsplan für Ausdauer, Kraft, Schnelligkeit & Koordination.',
          category: 'training',
          explanation: 'Trainingswissenschaft erforscht Trainingswirkungen, Planung, Belastungsnormative und gesunden Lebensstil.',
          simpleExplanation: 'Trainingswissenschaft – wie man richtig plant und trainiert.'
        },
        {
          id: 'tf4',
          text: 'Wechselwirkungen in Mannschaften, Emotionen/Motive und Vermarktung von Großveranstaltungen (z. B. Fußball-WM).',
          simpleText: 'Teamdynamik, Emotionen & Vermarktung der Fußball-WM.',
          category: 'soz',
          explanation: 'Soziale, psychologische und ökonomische Grundlagen verbinden Teampsychologie, Motive und Sport-Wirtschaft.',
          simpleExplanation: 'Soziale, psychologische & ökonomische Grundlagen (Team + Psyche + Geld).'
        },
        {
          id: 'tf5',
          text: 'Sportverhalten von Jugendlichen sowie das Verhältnis von Bewegung, Spiel, Sport und Gesellschaft.',
          simpleText: 'Wie Jugendliche Sport treiben & Bewegung/Spiel/Sport im Alltag.',
          category: 'leben',
          explanation: 'Sport als Teil unseres Lebens – genau euer aktuelles Oberthema in Sport Theorie Teil 1!',
          simpleExplanation: 'Sport als Teil unseres Lebens – genau euer Thema in Teil 1!'
        }
      ]
    }
  ],

  /* ============================================================
     2. ERÖRTERUNGS-ARENA (2 Klausur-Erörterungen zu Teil 1!)
     ============================================================ */
  eroerterungen: [
    {
      id: 'digital_jugendsport',
      topic: 'gesellschaft',
      vp: 12,
      shortTab: 'Digitalisierung & Social Media',
      question: 'Erörtern Sie Chancen und Risiken von Digitalisierung, Wearables und Social Media für den Jugendsport.',
      simpleQuestion: 'Sind Fitness-Apps, Smartwatches & Social-Media-Workouts gut (Pro) oder riskant (Contra) für Jugendliche?',
      sideLabels: {
        pro: 'Pro (Chancen)',
        contra: 'Contra (Risiken)',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'dj1',
          text: 'Trainingsvideos auf Social Media demonstrieren Übungen anschaulich und sind zeit- und ortsunabhängig überall abrufbar.',
          simpleText: 'Social-Media-Videos zeigen Übungen gut und man kann sie überall & jederzeit machen.',
          category: 'pro',
          explanation: 'Wichtiger Vorteil laut Handout „Jugend und Sport“ – besonders flexibel im Alltag (z. B. auch während Corona gewachsen).',
          simpleExplanation: 'Großer Vorteil: flexibel, kostenlos, überall abrufbar.'
        },
        {
          id: 'dj2',
          text: 'Livestreams ermöglichen direktes Feedback von Trainern und Kommunikation mit anderen Teilnehmern.',
          simpleText: 'Bei Livestreams können Trainer direkt Feedback geben und man tauscht sich aus.',
          category: 'pro',
          explanation: 'Wichtig zu trennen! Livestreams bieten Feedback – normale Social-Media-Videos dagegen NICHT.',
          simpleExplanation: 'Super Unterscheidung für die Klausur: Livestream = mit Feedback!'
        },
        {
          id: 'dj3',
          text: 'Wearables (Smartwatches) und Fitness-Apps erfassen Herzfrequenz, Schrittzahl und Fortschritte und können intrinsisch motivieren.',
          simpleText: 'Smartwatches & Apps zeigen Schritte, Puls & Fortschritte – das motiviert!',
          category: 'pro',
          explanation: 'Handout „Spiegelbild“ + „Jugend“: Merkbare Fortschritte stärken die Motivation.',
          simpleExplanation: 'Eigene Fortschritte sichtbar machen motiviert stark.'
        },
        {
          id: 'dj4',
          text: 'Bei aufgezeichneten Social-Media-Trainingsvideos gibt es KEIN Trainer-Feedback – falsche Technik und Verletzungen bleiben unbemerkt.',
          simpleText: 'Bei normalen YouTube/TikTok-Workouts korrigiert dich kein Trainer → Verletzungsgefahr!',
          category: 'contra',
          explanation: 'Zentraler Nachteil aus dem Handout „Jugend und Sport“!',
          simpleExplanation: 'Wichtigster Nachteil: Niemand korrigiert Fehler bei der Ausführung.'
        },
        {
          id: 'dj5',
          text: 'Ständiges Tracking, Schönheitsideale und Vergleiche in Medien verstärken Leistungsdruck, Fixierung aufs Aussehen und ggf. Griff zu leistungssteigernden Mitteln.',
          simpleText: 'Dauer-Vergleiche auf Social Media machen Stress, Druck aufs Aussehen & Risiko für Energydrinks/Doping.',
          category: 'contra',
          explanation: 'Verknüpft perfekt die Handouts „Spiegelbild der Gesellschaft“ und „Jugend und Sport“!',
          simpleExplanation: 'Starkes Contra: Leistungsdruck & Fixierung auf das äußere Erscheinungsbild.'
        },
        {
          id: 'dj6',
          text: 'Digitale Fitness-Angebote haben traditionelle Sportvereine heute komplett ersetzt und abgeschafft.',
          simpleText: 'Wegen Social Media gibt es heute fast keine Sportvereine mehr.',
          category: 'trap',
          explanation: 'FALSCH! Laut Handout haben traditionelle Sportvereine „auch heute große Bedeutung“ (feste Struktur, Gleichaltrige, Gemeinschaft).',
          simpleExplanation: 'Falle! Vereine haben auch heute noch eine sehr große Bedeutung.'
        }
      ],
      fazitQuiz: {
        prompt: 'Wähle das beste abwägende Fazit für eine Sport-Theorie-Klausur:',
        simplePrompt: 'Welches Fazit holt volle Punkte?',
        options: [
          {
            text: 'Digitale Angebote und Wearables sind eine flexible Ergänzung, ersetzen aber wegen fehlender Trainer-Korrekturen in Videos und steigendem Leistungsdruck weder qualifizierte Trainer noch die Vereinsgemeinschaft.',
            simpleText: 'Apps und Videos sind eine flexible Ergänzung, ersetzen aber wegen fehlender Korrekturen und möglichem Leistungsdruck weder echte Trainer noch den Verein.',
            correct: true,
            feedback: 'Top-Urteil! Du wägst sauber ab, trennst Livestreams von Videos und verknüpfst Motivation mit Vereinsstruktur.',
            simpleFeedback: 'Perfekt abgewogen! Vorteile + Nachteile + klares Urteil.'
          },
          {
            text: 'Da digitale Trainingsvideos auf Social Media heute fast immer direktes Live-Feedback durch Profis bieten und deutlich günstiger sind, haben sie traditionelle Sportvereine für Jugendliche inzwischen weitgehend überflüssig gemacht.',
            simpleText: 'Weil Social-Media-Trainingsvideos heute immer direktes Profi-Feedback geben und günstiger sind, brauchen Jugendliche eigentlich keine Sportvereine mehr.',
            correct: false,
            feedback: 'Zwei Fehler: Normale Social-Media-Videos bieten KEIN Trainer-Feedback (nur Livestreams!), und Vereine haben weiter große Bedeutung.',
            simpleFeedback: 'Falsch! Normale Videos geben kein Trainer-Feedback, und Vereine bleiben wichtig.'
          },
          {
            text: 'Social-Media-Workouts und Smartwatches erzeugen ausschließlich schädlichen Leistungsdruck und Verletzungen, weshalb Jugendliche digitale Angebote komplett meiden und nur noch starren Vereinssport betreiben sollten.',
            simpleText: 'Apps, Smartwatches und Videos machen nur Stress und Verletzungen – deshalb sollten Jugendliche sie komplett meiden und nur noch im Verein trainieren.',
            correct: false,
            feedback: 'Viel zu einseitig – ignoriert Flexibilität, visuelle Demonstration, Livestreams und sichtbare Fortschritte.',
            simpleFeedback: 'Zu einseitig! Es gibt auch echte Vorteile (z. B. Flexibilität & Livestreams).'
          }
        ]
      }
    },
    {
      id: 'spiegelbild_gesellschaft',
      topic: 'gesellschaft',
      vp: 12,
      shortTab: 'Sport & Gesellschaft (Chancen/Risiken)',
      question: 'Erörtern Sie anhand der Trends Individualisierung, Leistungsstreben und Wechselwirkung, inwiefern der moderne Sport ein Spiegelbild der Gesellschaft ist.',
      simpleQuestion: 'Zeigt der Sport heute eher positive Seiten der Gesellschaft (Pro) oder problematische Trends (Contra)?',
      sideLabels: {
        pro: 'Chancen / Positiv',
        contra: 'Risiken / Problematisch',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'sg1',
          text: 'Im Sport erlernte Kompetenzen (Teamfähigkeit, zielgerichtete Kommunikation) sowie Respekt und Fair Play wirken positiv in Alltag und Beruf hinein.',
          simpleText: 'Teamfähigkeit, Kommunikation, Respekt & Fair Play aus dem Sport helfen auch in Schule & Beruf.',
          category: 'pro',
          explanation: 'Wichtiger Teil der Wechselwirkung: Sport spiegelt nicht nur Gesellschaft, sondern prägt sie auch positiv zurück!',
          simpleExplanation: 'Sport gibt wichtige Werte direkt an Alltag und Beruf weiter.'
        },
        {
          id: 'sg2',
          text: 'Individualisierung ermöglicht flexible, selbstbestimmte Sportformen (Joggen, Radfahren, Fitnessstudio) mit Fokus auf Gesundheit und Stressabbau.',
          simpleText: 'Man muss nicht mehr starr in einen Verein – flexibler Sport hilft für Gesundheit & Stressabbau.',
          category: 'pro',
          explanation: 'Nicht jeder möchte Wettkampf – individuelle Sportformen eröffnen mehr Menschen Zugang zu Bewegung.',
          simpleExplanation: 'Flexibilität macht es leichter, fit zu bleiben und Stress abzubauen.'
        },
        {
          id: 'sg3',
          text: 'Hoher Leistungs- und Erfolgsdruck (durch Trainer, Medien, Sponsoren, Zuschauer) erhöht das Risiko, zu Kaffee, Energydrinks oder sogar Doping zu greifen.',
          simpleText: 'Dauer-Erfolgsdruck (Trainer, Medien, Sponsoren) führt öfter zu Energydrinks oder sogar Doping.',
          category: 'contra',
          explanation: 'Zentrale Schattenseite aus dem Handout „Spiegelbild der Gesellschaft“!',
          simpleExplanation: 'Riesiges Risiko: Wenn nur noch Leistung zählt, steigt die Doping-Gefahr.'
        },
        {
          id: 'sg4',
          text: 'Durch starke Individualisierung und Fokus aufs äußere Erscheinungsbild können Gemeinschaftsgefühl im Verein und reiner Spaß an Bewegung verloren gehen.',
          simpleText: 'Wenn alle allein für ihr Aussehen trainieren, leidet manchmal das Gemeinschaftsgefühl im Verein.',
          category: 'contra',
          explanation: 'Ambivalenz der Individualisierung: mehr Freiheit, aber oft weniger soziales Miteinander und mehr Körperdruck.',
          simpleExplanation: 'Allein trainieren gibt Freiheit, aber weniger Team-Gemeinschaft.'
        },
        {
          id: 'sg5',
          text: 'Der Sport ist eine völlig isolierte Welt ohne jeden Einfluss auf oder durch die Gesellschaft.',
          simpleText: 'Sport hat gar nichts mit der restlichen Gesellschaft zu tun.',
          category: 'trap',
          explanation: 'FALSCH! Sport und Gesellschaft stehen in ständiger Wechselwirkung (gesellschaftliche Trends spiegeln sich im Sport und umgekehrt).',
          simpleExplanation: 'Falle! Sport und Gesellschaft beeinflussen sich gegenseitig (Wechselwirkung).'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Fazit bringt die Wechselwirkung von Sport und Gesellschaft am besten auf den Punkt?',
        simplePrompt: 'Welches Fazit fasst „Sport als Spiegelbild“ am besten zusammen?',
        options: [
          {
            text: 'Sport spiegelt Chancen (Gesundheit, Flexibilität, Fair Play, Teamfähigkeit für den Beruf) ebenso wie Risiken der Leistungsgesellschaft (Erfolgsdruck, Aussehensdruck, Doping) – Werte wie Fair Play müssen daher bewusst geschützt werden.',
            simpleText: 'Sport zeigt gute Trends (Gesundheit, Flexibilität, Teamfähigkeit, Fair Play) und Risiken (Erfolgsdruck, Aussehensdruck, Doping). Deshalb muss man Fair Play und Spaß aktiv schützen.',
            correct: true,
            feedback: 'Klasse! Du verbindest alle Punkte des Handouts (Wechselwirkung, Leistungsstreben, Individualisierung, Digitalisierung).',
            simpleFeedback: 'Stark! Beide Seiten drin + klares Urteil.'
          },
          {
            text: 'Da die Gesellschaft ausschließlich auf wirtschaftlichen Wettbewerb ausgerichtet ist, hat der moderne Sport seine ursprünglichen Werte wie Respekt, Gesundheit und Teamfähigkeit vollständig verloren und dreht sich nur noch um Doping und Sponsoren.',
            simpleText: 'Weil es in unserer Gesellschaft nur noch um Wettbewerb geht, hat der Sport Werte wie Respekt, Gesundheit und Teamfähigkeit komplett verloren und dreht sich nur noch um Geld und Doping.',
            correct: false,
            feedback: 'Zu einseitig – ignoriert Breitensport, Gesundheit, Fair Play und die positive Rückwirkung auf Alltag & Beruf.',
            simpleFeedback: 'Zu einseitig! Gesundheit, Spaß und Fair Play spielen weiter eine große Rolle.'
          },
          {
            text: 'Der Sport entwickelt sich weitgehend unabhängig von gesellschaftlichen Trends wie Individualisierung oder Digitalisierung, weil feste Sportregeln und Vereine ihn vollständig vor äußeren Einflüssen abschirmen.',
            simpleText: 'Der Sport entwickelt sich fast unabhängig von Trends wie Individualisierung oder Digitalisierung, weil feste Regeln ihn komplett vor äußeren Einflüssen schützen.',
            correct: false,
            feedback: 'Falsch! Sport und Gesellschaft stehen in ständiger Wechselwirkung – Trends zeigen sich direkt im Sport.',
            simpleFeedback: 'Falsch! Sport und Gesellschaft beeinflussen sich gegenseitig.'
          }
        ]
      }
    }
  ],

  /* ============================================================
     3. FEHLER-RADAR (8 typische Sport-Theorie-Klausurfallen)
     ============================================================ */
  mistakeRadar: [
    {
      id: 'sm1',
      topic: 'grundlagen',
      badge: 'Begriffs-Falle · Was ist Sport?',
      title: 'Alltags- & Berufsbewegung als Sport bezeichnet',
      snippet: '„Weil ein Handwerker den ganzen Tag schwer körperlich arbeitet und schwitzt, treibt er automatisch Sport.“',
      question: 'Warum gibt es für diese Aussage Punktabzug?',
      simpleQuestion: 'Warum zählt harte Arbeit im Beruf NICHT als Sport?',
      options: [
        { text: 'Sport grenzt sich von zweckgebundenen Alltags- und Berufsbewegungen ab.', correct: true },
        { text: 'Sport setzt zwingend eine Mitgliedschaft in einem gemeinnützigen Verein sowie ein offizielles Regelwerk voraus.', correct: false },
        { text: 'Körperliche Belastungen gelten erst ab einer messbaren Herzfrequenzsteigerung in einer Sporthalle als Sport.', correct: false }
      ],
      takeaway: 'Merksatz: Körperliche Anstrengung allein ≠ Sport! Sport ist freiwillig/eigenzwecklich und grenzt sich von Alltags- & Berufsarbeit ab.',
      simpleTakeaway: 'Anstrengung allein ist kein Sport – Arbeit (Handwerk) und Alltag (Zähneputzen) zählen nicht dazu!'
    },
    {
      id: 'sm2',
      topic: 'grundlagen',
      badge: 'Definitions-Falle · Eng vs. Weit',
      title: 'Enges & weites Sportverständnis verwechselt',
      snippet: '„Parkour, Streetball und Ultimate Frisbee gehören zum engen Sportverständnis, weil sie sehr anstrengend sind.“',
      question: 'Was stimmt an dieser Zuordnung nicht?',
      simpleQuestion: 'Warum gehören Parkour & Streetball NICHT zum engen Sportverständnis?',
      options: [
        { text: 'Eng meint olympische Wettkampfsportarten mit festen Regeln; Parkour & Streetball zählen zum weiten Verständnis.', correct: true },
        { text: 'Parkour und Streetball zählen ausschließlich zur unstrukturierten Bewegung und werden selbst vom weiten Sportverständnis ausgeschlossen.', correct: false },
        { text: 'Das enge Sportverständnis umfasst alle modernen Trendsportarten, während das weite nur historische Sportarten aus der Antike meint.', correct: false }
      ],
      takeaway: 'Weites Sportverständnis = Enges Sportverständnis (Olympia/Wettkampf) + weitere Bewegungs- und Spielformen (Parkour, Frisbee, Streetball).',
      simpleTakeaway: 'Eng = Olympia & feste Wettkampfregeln. Weit = alles zusammen (inkl. Parkour, Streetball, Spiel & Bewegung)!'
    },
    {
      id: 'sm3',
      topic: 'grundlagen',
      badge: 'Struktur-Falle · Verein vs. Studio',
      title: 'Sportverein als kommerziellen Anbieter eingeordnet',
      snippet: '„Weil man im Sportverein Mitgliedsbeitrag zahlt, gehört der Verein zu den kommerziellen Sportanbietern.“',
      question: 'Welcher entscheidende Unterschied aus dem Handout „Struktur des Sports“ wurde übersehen?',
      simpleQuestion: 'Warum ist ein Sportverein trotz Beitrag NICHT kommerziell?',
      options: [
        { text: 'Vereine sind gemeinnützig: ohne Gewinnorientierung und überwiegend ehrenamtlich geleitet.', correct: true },
        { text: 'Sportvereine werden vollständig vom Staat finanziert und gehören deshalb zusammen mit dem Schulsport zum staatlichen Bereich.', correct: false },
        { text: 'Kommerzielle Anbieter verlangen grundsätzlich keine Mitgliedsbeiträge, sondern finanzieren sich ausschließlich über Spenden und Ehrenamt.', correct: false }
      ],
      takeaway: 'Kriterium für kommerziell = Gewinnorientierung + bezahltes Personal (Fitnessstudio, Skischule). Verein = gemeinnützig + Ehrenamt!',
      simpleTakeaway: 'Verein = gemeinnützig (kein Gewinn, Ehrenamt). Fitnessstudio = kommerziell (will Gewinn machen)!'
    },
    {
      id: 'sm4',
      topic: 'grundlagen',
      badge: 'Vergleichs-Falle · Spiel vs. Sport',
      title: 'Spielregeln als „starr und unveränderlich“ beschrieben',
      snippet: '„Sowohl im Sport als auch im Spiel gelten immer unveränderliche, international festgelegte Regeln.“',
      question: 'Wo liegt der Fehler im Vergleich zwischen Sport und Spiel?',
      simpleQuestion: 'Was ist bei Regeln im Spiel anders als im Sport?',
      options: [
        { text: 'Im Spiel sind Regeln veränderbar (z. B. für Chancengleichheit), im Sport sind sie fest vorgegeben.', correct: true },
        { text: 'Spiele besitzen grundsätzlich keinerlei Spielidee oder Regeln, während Bewegung durch sehr strenge Wettkampfregeln strukturiert ist.', correct: false },
        { text: 'Im Sport dürfen Spieler die Regeln während des Wettkampfs beliebig ändern, im Spiel sind sie durch das IOC streng festgelegt.', correct: false }
      ],
      takeaway: 'Struktur-Skala merken: Sport (am stärksten strukturiert, feste Regeln) → Spiel (veränderbare Regeln) → Bewegung (am wenigsten strukturiert, größter Freiraum).',
      simpleTakeaway: 'Sport = feste Regeln. Spiel = man darf Regeln ändern (für Fairness/Spaß). Bewegung = fast keine Regeln!'
    },
    {
      id: 'sm5',
      topic: 'gesellschaft',
      badge: 'Digital-Falle · Jugend & Sport',
      title: 'Social-Media-Videos mit Livestreams gleichgesetzt',
      snippet: '„Ein großer Vorteil von Trainingsvideos auf Instagram und TikTok ist das direkte Feedback des Trainers.“',
      question: 'Was verwechselt diese Aussage aus dem Handout „Jugend und Sport“?',
      simpleQuestion: 'Wo gibt es direktes Trainer-Feedback – und wo NICHT?',
      options: [
        { text: 'Direktes Feedback bieten Livestreams; bei Social-Media-Videos fehlt genau dieses Trainer-Feedback.', correct: true },
        { text: 'Social-Media-Videos können nur zu festen Trainingszeiten im Verein genutzt werden und bieten keine visuelle Demonstration von Übungen.', correct: false },
        { text: 'Livestreams ermöglichen keinerlei Kommunikation mit anderen Teilnehmern, sondern dienen ausschließlich dem späteren Nachschauen.', correct: false }
      ],
      takeaway: 'Sauber trennen: Livestreams = direktes Feedback & Austausch · Social-Media-Videos = überall abrufbar & gute Demo, ABER kein Trainer-Feedback!',
      simpleTakeaway: 'Livestream = Trainer-Feedback möglich. Normales Video = KEIN Trainer-Feedback!'
    },
    {
      id: 'sm6',
      topic: 'gesellschaft',
      badge: 'Motivations-Falle · Innen vs. Außen',
      title: 'Merkbaren Fortschritt als „extrinsisch“ eingeordnet',
      snippet: '„Wenn eine Jugendliche motiviert ist, weil sie eigene Fortschritte spürt, ist das extrinsische Motivation.“',
      question: 'Warum ist das falsch?',
      simpleQuestion: 'Ist „eigene Fortschritte spüren“ intrinsisch oder extrinsisch?',
      options: [
        { text: 'Merkbare eigene Fortschritte sind intrinsisch (Antrieb von innen); extrinsisch sind Belohnung & Status.', correct: true },
        { text: 'Das Erleben eigener Fortschritte zählt weder zur intrinsischen noch zur extrinsischen Motivation, sondern nur zum Schulsport.', correct: false },
        { text: 'Intrinsische Motivation entsteht ausschließlich durch soziale Zugehörigkeit, Pokale und öffentliche Anerkennung von Trainern.', correct: false }
      ],
      takeaway: 'Intrinsisch (innen) = Spaß/Freude + merkbare Fortschritte. Extrinsisch (außen) = Belohnung, Anerkennung, sozialer Status.',
      simpleTakeaway: 'Spaß & eigener Fortschritt = INTRINSISCH (von innen). Lob, Pokale & Status = EXTRINSISCH (von außen)!'
    },
    {
      id: 'sm7',
      topic: 'gesellschaft',
      badge: 'Studien-Falle · SINUS-Jugendstudie 2020',
      title: 'Statistische Durchschnittswerte als starres Klischee gedeutet',
      snippet: '„Die SINUS-Studie beweist, dass alle Jungen nur Fußball spielen und Mädchen niemals draußen Sport machen.“',
      question: 'Welcher wichtige Hinweis steht direkt unter der Grafik im Handout „Jugend und Sport“?',
      simpleQuestion: 'Was darf man bei der SINUS-Jugendstudie 2020 NICHT vergessen?',
      options: [
        { text: 'Es sind statistische Durchschnittswerte – außerdem teilen sich beide Geschlechter wichtige Sport-Orte.', correct: true },
        { text: 'Die Schriftgröße der Begriffe hat keinerlei Bedeutung für die Wichtigkeit, weshalb man keine Tendenzen ablesen kann.', correct: false },
        { text: 'Die Studie hat ausschließlich jugendliche Leistungssportler in olympischen Vereinen befragt und keinen Freizeitsport erfasst.', correct: false }
      ],
      takeaway: 'Bei Studien-Auswertungen immer schreiben: „Im statistischen Durchschnitt zeigt sich die Tendenz …“ – und die großen Gemeinsamkeiten beider Geschlechter zuerst nennen!',
      simpleTakeaway: 'Immer sagen „im Durchschnitt“ – niemals „alle Jungs / alle Mädchen“! Und viele Top-Orte teilen sich beide.'
    },
    {
      id: 'sm8',
      topic: 'grundlagen',
      badge: 'Struktur-Falle · Höchste Institution',
      title: 'Hochschulsport & IOC falsch zugeordnet',
      snippet: '„Hochschulsport an Universitäten ist kommerziell, und das IOC ist ein deutscher Sportverein.“',
      question: 'Wie lautet die korrekte Zuordnung aus dem Handout „Struktur des Sports“?',
      simpleQuestion: 'Wohin gehören Hochschulsport und IOC richtig?',
      options: [
        { text: 'Hochschulsport ist staatlich organisiert; das IOC ist die höchste internationale Institution (Olympia).', correct: true },
        { text: 'Hochschulsport zählt zum nicht organisierten Freizeitsport, und das IOC ist der nationale Dachverband für deutsche Fitnessstudios.', correct: false },
        { text: 'Hochschulsport gehört zu den gemeinnützigen Vereinen, während das IOC ausschließlich den verbindlichen Schulsport in Deutschland regelt.', correct: false }
      ],
      takeaway: 'Staatlich = Schulsport + Hochschulsport. Wettkampfsport-Pyramide: Verein → regionale/nationale Verbände → IOC (Olympische Spiele).',
      simpleTakeaway: 'Uni-Sport = staatlich! IOC = höchste internationale Organisation (Olympia).'
    }
  ],

  /* ============================================================
     4. THEORIE-SPRINT (22 mögliche Klausurfragen – ausgewogene Länge!)
     ============================================================ */
  sprintQuestions: [
    {
      id: 'sq1',
      topic: 'grundlagen',
      category: 'Was ist Sport?',
      question: 'Auf welches lateinische Wort geht „Sport“ (über das Englische) zurück – und was bedeutet es?',
      simpleQuestion: 'Woher kommt das Wort „Sport“ und was bedeutet es?',
      options: [
        '„disportare“ – sich zerstreuen / vergnügen',
        '„sportare“ – körperliche Lasten tragen',
        '„competere“ – im Wettkampf siegen wollen',
        '„exertare“ – den Körper gezielt abhärten'
      ],
      answer: 0,
      explanation: '„Sport“ stammt aus dem Englischen ← lat. „disportare“ (sich zerstreuen/vergnügen) und verbreitete sich im 19. Jh. im Deutschen.',
      simpleExplanation: 'Lat. „disportare“ = sich zerstreuen / vergnügen!'
    },
    {
      id: 'sq2',
      topic: 'grundlagen',
      category: 'Herkunft',
      question: 'Wo und wann entstand der moderne, leistungsorientierte Sport („höher, schneller, weiter“)?',
      simpleQuestion: 'Wo und wann entstand der moderne Leistungssport?',
      options: [
        'Im 19. Jahrhundert in England',
        'Im 18. Jahrhundert in Frankreich',
        'Im 17. Jahrhundert in Deutschland',
        'Im 20. Jahrhundert in den USA'
      ],
      answer: 0,
      explanation: 'Im 19. Jh. in England (z. B. Fußball, Boxen, Olympische Spiele) mit international gültigem Regelwerk.',
      simpleExplanation: '19. Jahrhundert in England (Fußball, Boxen, feste Regeln)!'
    },
    {
      id: 'sq3',
      topic: 'grundlagen',
      category: 'Was ist Sport?',
      question: 'Was kennzeichnet den Sport als Abiturfach ab der Einführungsphase?',
      simpleQuestion: 'Was ist typisch für Sport als Abiturfach?',
      options: [
        'Praxis-Theorie-Verbund aus praktischen Fertigkeiten und Sportwissenschaft',
        'Reine Praxisprüfung in zwei Mannschafts- und einer Individualsportart',
        'Ausschließlich theoretische Klausuren zu Trainings- und Bewegungslehre',
        'Verbindliche Mitgliedschaft in einem olympischen Landesleistungszentrum'
      ],
      answer: 0,
      explanation: 'Handout „Was ist Sport?“: Praktische UND theoretische Prüfung im Praxis-Theorie-Verbund.',
      simpleExplanation: 'Praxis-Theorie-Verbund: Praxis + Sportwissenschaft zusammen!'
    },
    {
      id: 'sq4',
      topic: 'grundlagen',
      category: 'Was ist Sport?',
      question: 'Was gehört laut Handout zentral zu „Wettkampf und Fair Play“?',
      simpleQuestion: 'Was bedeutet „Fair Play“ im Sport?',
      options: [
        'Regelbefolgung, Anerkennung und Respekt gegenüber anderen',
        'Verzicht auf jede Art von Leistungsvergleich und Wertung',
        'Flexibles Anpassen aller Wettkampfregeln während des Spiels',
        'Konsequente Leistungssteigerung mit erlaubten Alltagsmitteln'
      ],
      answer: 0,
      explanation: 'Einzel- oder Mannschaftswettkämpfe nach festgelegten Regeln + Regelbefolgung, Anerkennung und Respekt.',
      simpleExplanation: 'Regeln einhalten, andere anerkennen und respektvoll bleiben!'
    },
    {
      id: 'sq5',
      topic: 'grundlagen',
      category: 'Bewegung, Spiel, Sport',
      question: 'Welche Aussage zum engen und weiten Sportverständnis ist richtig?',
      simpleQuestion: 'Wie hängen enges und weites Sportverständnis zusammen?',
      options: [
        'Das weite Verständnis schließt das enge ein und umfasst zudem Spiel, Bewegung und Trendsport.',
        'Das enge Verständnis schließt das weite ein und ergänzt es um olympische Regelwerke und Verbände.',
        'Das weite Verständnis gilt nur für unorganisierten Freizeitsport und schließt Olympia-Sportarten aus.',
        'Beide Begriffe beschreiben eine weltweit einheitliche, verbindliche Definition des Sports.'
      ],
      answer: 0,
      explanation: 'Merksatz: Es gibt KEINE einheitliche Definition. Weit = Eng (Olympia/Wettkampf) + Spiel, Bewegung & Trendsport!',
      simpleExplanation: 'Das weite Verständnis enthält das enge + alles Drumherum (Spiel, Bewegung, Parkour …).'
    },
    {
      id: 'sq6',
      topic: 'grundlagen',
      category: 'Bewegung, Spiel, Sport',
      question: 'Welche Form körperlicher Betätigung ist am WENIGSTEN strukturiert und bietet den größten Freiraum?',
      simpleQuestion: 'Was hat die wenigsten Regeln und den größten Freiraum?',
      options: [
        'Bewegung',
        'Spiel',
        'Breitensport',
        'Sport (eng)'
      ],
      answer: 0,
      explanation: 'Bewegung ist am wenigsten strukturiert (z. B. Waldlauf als Sinneserfahrung); Sport ist am stärksten strukturiert.',
      simpleExplanation: 'Bewegung = am wenigsten Regeln, größter Freiraum!'
    },
    {
      id: 'sq7',
      topic: 'grundlagen',
      category: 'Bewegung, Spiel, Sport',
      question: 'Wozu dienten körperliche Übungen bereits in der Antike?',
      simpleQuestion: 'Warum machten Menschen schon in der Antike körperliche Übungen?',
      options: [
        'Gesundheit, Kriegshandwerk, Selbstverteidigung und Wettkampf',
        'Individualisierung, Stressabbau, Fitnessstudios und Vereinsleben',
        'Verbindlicher Schulsport, Hochschulsport und Breitensport',
        'Vermarktung von Großveranstaltungen und Sponsorenwerbung'
      ],
      answer: 0,
      explanation: 'Handout „Bewegung, Spiel und Sport“: Gesundheit, Kriegshandwerk, Selbstverteidigung und Wettkampf.',
      simpleExplanation: 'Gesundheit, Kampf/Selbstverteidigung und Wettkampf!'
    },
    {
      id: 'sq8',
      topic: 'grundlagen',
      category: 'Sportwissenschaft',
      question: 'Welches Themenfeld der Sportwissenschaft untersucht Ausdauer, Kraft, Schnelligkeit, Koordination & Belastungsmerkmale?',
      simpleQuestion: 'Welches Themenfeld behandelt Ausdauer, Kraft, Schnelligkeit & Trainingsplanung?',
      options: [
        'Trainingswissenschaft',
        'Sportbiologie',
        'Bewegungswissenschaft',
        'Sport als Teil unseres Lebens'
      ],
      answer: 0,
      explanation: 'Trainingswissenschaft = Trainingswirkungen, Planung, Belastungsmerkmale, konditionelle & koordinative Fähigkeiten.',
      simpleExplanation: 'Trainingswissenschaft!'
    },
    {
      id: 'sq9',
      topic: 'grundlagen',
      category: 'Struktur des Sports',
      question: 'Aus welchen 4 Bereichen besteht die Struktur des Sports in Deutschland?',
      simpleQuestion: 'Welche 4 Bereiche hat der Sport in Deutschland?',
      options: [
        'Staatlich, gemeinnützig, kommerziell + nicht organisierter Sport',
        'Schulsport, Leistungssport, Breitensport + Spitzensport',
        'Vereine, Verbände, das IOC + olympische Wettkämpfe',
        'Bewegung, Spiel, Trendsport + professioneller Vereinssport'
      ],
      answer: 0,
      explanation: '3× Organisiert (Staat, Gemeinnützig, Kommerziell) + 1× Nicht organisiert (Freizeitsport).',
      simpleExplanation: '3× organisiert (Staat, Verein, Kommerz) + 1× nicht organisiert (Freizeit)!'
    },
    {
      id: 'sq10',
      topic: 'grundlagen',
      category: 'Struktur des Sports',
      question: 'Welche Aufgaben übernehmen regionale und nationale Sportverbände?',
      simpleQuestion: 'Was sind die Aufgaben von Sportverbänden?',
      options: [
        'Ligabetrieb/Wettkämpfe sowie Trainer- und Schiedsrichterausbildung',
        'Verbindlicher Sportunterricht an Schulen sowie Hochschulsportkurse',
        'Betrieb gewinnorientierter Fitnessstudios und professioneller Skischulen',
        'Entwicklung von Wearables, Smartwatches und digitalen Fitness-Apps'
      ],
      answer: 0,
      explanation: 'Verbände organisieren Wettkämpfe nach Interesse/Leistungsvermögen, den Ligabetrieb sowie Trainer- & Schiri-Ausbildung.',
      simpleExplanation: 'Ligen & Wettkämpfe organisieren + Trainer und Schiedsrichter ausbilden!'
    },
    {
      id: 'sq11',
      topic: 'grundlagen',
      category: 'Struktur des Sports',
      question: 'Was unterscheidet kommerzielle Anbieter (z. B. Fitnessstudio) am klarsten von Sportvereinen?',
      simpleQuestion: 'Hauptunterschied zwischen Fitnessstudio und Sportverein?',
      options: [
        'Gewinnorientierung und bezahltes Personal statt Gemeinnützigkeit & Ehrenamt',
        'Verbindliche Teilnahme für alle Jugendlichen statt freiwilliger Mitgliedschaft',
        'Organisation nationaler Ligen und Schiedsrichter statt individueller Kurse',
        'Verzicht auf qualifiziertes Personal zugunsten rein ehrenamtlicher Leitung'
      ],
      answer: 0,
      explanation: 'Vereine = gemeinnützig, ehrenamtlich, keine Gewinnorientierung. Kommerzielle Anbieter = Gewinnerzielung + ausgebildetes Personal.',
      simpleExplanation: 'Fitnessstudio = will Gewinn + bezahlte Mitarbeiter. Verein = kein Gewinn + Ehrenamt!'
    },
    {
      id: 'sq12',
      topic: 'gesellschaft',
      category: 'Spiegelbild der Gesellschaft',
      question: 'Was bedeutet die „Wechselwirkung zwischen Sport und Gesellschaft“?',
      simpleQuestion: 'Was heißt „Wechselwirkung“ zwischen Sport und Gesellschaft?',
      options: [
        'Gesellschaftliche Trends zeigen sich im Sport, und Werte aus dem Sport wirken in Alltag & Beruf zurück.',
        'Ausschließlich gesellschaftliche Trends verändern den Sport, während der Sport den Alltag kaum beeinflusst.',
        'Im Sport erworbene Kompetenzen bleiben streng auf Wettkämpfe begrenzt und lassen sich nicht übertragen.',
        'Gesellschaft und Sport entwickeln sich getrennt, solange staatliche Verbände die Regeln vorgeben.'
      ],
      answer: 0,
      explanation: 'Es wirkt in BEIDE Richtungen! Trends → Sport UND Kompetenzen/Werte aus dem Sport → Alltag & Beruf.',
      simpleExplanation: 'Beide beeinflussen sich gegenseitig: Gesellschaft prägt Sport, Sport prägt Alltag & Beruf!'
    },
    {
      id: 'sq13',
      topic: 'gesellschaft',
      category: 'Spiegelbild der Gesellschaft',
      question: 'Welche Gefahr entsteht durch permanenten Leistungs- und Erfolgsdruck (Trainer, Medien, Sponsoren, Zuschauer)?',
      simpleQuestion: 'Wozu kann zu hoher Leistungsdruck im Sport führen?',
      options: [
        'Steigendes Risiko für leistungssteigernde Mittel (von Kaffee/Energydrinks bis Doping)',
        'Vollständige Rückkehr aller Jugendlichen zu unverbindlichen Straßenspielen',
        'Abschaffung von Herzfrequenzmessung und digitaler Leistungserfassung im Training',
        'Sinkende Bedeutung von Medien, Sponsoren und Zuschauern bei Großveranstaltungen'
      ],
      answer: 0,
      explanation: 'Handout „Spiegelbild“: Erfolgsdruck erzeugt ein Kontinuum riskanten Verhaltens von Alltagsmitteln (Kaffee, Energydrinks) bis Doping.',
      simpleExplanation: 'Mehr Druck → höheres Risiko für Hilfsmittel (Kaffee, Energydrinks bis Doping)!'
    },
    {
      id: 'sq14',
      topic: 'gesellschaft',
      category: 'Spiegelbild der Gesellschaft',
      question: 'Welche neuen Ziele rücken durch den Trend zur „Individualisierung“ im Sport in den Vordergrund?',
      simpleQuestion: 'Was ist bei „Individualisierung“ im Sport wichtiger als reiner Wettkampf?',
      options: [
        'Gesundheit, Stressabbau und äußeres Erscheinungsbild',
        'Feste Vereinszeiten, Ligabetrieb und Meisterschaftstitel',
        'Ehrenamtliche Vereinsleitung und Schiedsrichterausbildung',
        'Internationale olympische Normen und Rekordjagd'
      ],
      answer: 0,
      explanation: 'Statt starrem Verein/Wettkampf gewinnen flexible Aktivitäten (Joggen, Radfahren, Fitnessstudio) für Gesundheit, Stressabbau & Aussehen an Bedeutung.',
      simpleExplanation: 'Flexibel trainieren für Gesundheit, Stressabbau und das eigene Aussehen!'
    },
    {
      id: 'sq15',
      topic: 'gesellschaft',
      category: 'Spiegelbild der Gesellschaft',
      question: 'Wie zeigt sich „Digitalisierung“ konkret im heutigen Training?',
      simpleQuestion: 'Woran erkennt man Digitalisierung im Sport?',
      options: [
        'Wearables (Smartwatches für Puls/Schritte) und Fitness-Apps',
        'Ehrenamtliche Vereinsvorstände und feste Hallenzeiten',
        'Ausbau von Bolzplätzen und öffentlichen Skateparks',
        'Verzicht auf Trainingsplanung zugunsten reiner Sinneserfahrung'
      ],
      answer: 0,
      explanation: 'Technologisierung des Trainings durch Wearables, Smartwatches und spezialisierte Fitness-Apps.',
      simpleExplanation: 'Smartwatches (Puls, Schritte), Wearables und Fitness-Apps!'
    },
    {
      id: 'sq16',
      topic: 'gesellschaft',
      category: 'Jugend & Sport',
      question: 'Wodurch unterscheidet sich Breitensport vom Leistungssport?',
      simpleQuestion: 'Breitensport vs. Leistungssport – was ist der Unterschied?',
      options: [
        'Breitensport: Gesundheit, Spaß & Gemeinschaft (mit/ohne Wettkampf); Leistungssport: maximale Leistung & Profi-Förderung',
        'Breitensport: ausschließlich nicht organisiert ohne Vereine; Leistungssport: ausschließlich im Schulsport angesiedelt',
        'Breitensport: streng wettkampfungebunden ohne jede Regel; Leistungssport: immer gewinnorientiert in Fitnessstudios',
        'Breitensport: nur für Kinder bis zur 10. Klasse gedacht; Leistungssport: nur für Erwachsene ab 18 Jahren erlaubt'
      ],
      answer: 0,
      explanation: 'Handout „Jugend und Sport“: Breitensport hat 2 Varianten (wettkampfgebunden und -ungebunden); Leistungssport zielt auf maximale Leistung (Landes-/Bundes-/Olympiaebene).',
      simpleExplanation: 'Breitensport = Spaß, Fitness, Gesundheit & Gemeinschaft. Leistungssport = maximale Leistung & Profi-Förderung.'
    },
    {
      id: 'sq17',
      topic: 'gesellschaft',
      category: 'Jugend & Sport',
      question: 'Welche Ziele verfolgt der verbindliche Schulsport (mind. 1.–10. Klasse)?',
      simpleQuestion: 'Warum gibt es verbindlichen Schulsport?',
      options: [
        'Motorische, gesundheitliche & soziale Entwicklung sowie Alltagsmotivation',
        'Gezielte Selektion einzelner Talente für internationale Olympia-Kader',
        'Wirtschaftliche Einnahmen durch kommerzielle Sportkurse am Nachmittag',
        'Vollständiger Ersatz für Vereine und nicht organisierten Freizeitsport'
      ],
      answer: 0,
      explanation: 'Schulsport fördert Persönlichkeit, Sportkultur, motorische/gesundheitliche/soziale Entwicklung und Alltagsmotivation.',
      simpleExplanation: 'Körper, Gesundheit, Sozialverhalten & Lust auf Bewegung im Alltag fördern!'
    },
    {
      id: 'sq18',
      topic: 'gesellschaft',
      category: 'Jugend & Sport',
      question: 'Wodurch erhielten digitale Sportangebote bei Jugendlichen einen besonders starken Schub?',
      simpleQuestion: 'Was hat digitale Sportangebote in den letzten Jahren stark gepusht?',
      options: [
        'Speziell durch die Corona-Pandemie',
        'Durch die Abschaffung des Schulsports',
        'Durch ein gesetzliches Vereinsverbot',
        'Durch die Gründung des IOC im 19. Jh.'
      ],
      answer: 0,
      explanation: 'Handout „Jugend und Sport“: Starke Zunahme digitaler Sportangebote (Livestreams, Trainingsvideos), speziell durch Corona.',
      simpleExplanation: 'Besonders durch die Corona-Zeit!'
    },
    {
      id: 'sq19',
      topic: 'gesellschaft',
      category: 'Jugend & Sport',
      question: 'Was ist der zentrale Vorteil und Nachteil von Social-Media-Trainingsvideos (z. B. YouTube/TikTok)?',
      simpleQuestion: 'Vorteil & Nachteil von Social-Media-Trainingsvideos?',
      options: [
        'Vorteil: visuelle Demo & überall nutzbar · Nachteil: kein Trainer-Feedback',
        'Vorteil: direktes Trainer-Feedback · Nachteil: nur zu festen Zeiten nutzbar',
        'Vorteil: persönliche Korrektur live · Nachteil: keine visuelle Demonstration',
        'Vorteil: feste Vereinsstruktur · Nachteil: nur in Sporthallen abrufbar'
      ],
      answer: 0,
      explanation: 'Im Gegensatz zu Livestreams fehlt bei aufgezeichneten Videos die direkte Korrektur durch einen Trainer.',
      simpleExplanation: 'Plus: gute Vorführung, überall nutzbar. Minus: kein Trainer korrigiert dich!'
    },
    {
      id: 'sq20',
      topic: 'gesellschaft',
      category: 'Motivation',
      question: 'Welche zwei Beispiele gehören zur INTRINSISCHEN Motivation von Jugendlichen?',
      simpleQuestion: 'Was sind die 2 Beispiele für intrinsische Motivation (von innen)?',
      options: [
        'Freude & Spaß an Bewegung + Erleben merkbarer Fortschritte',
        'Belohnung & Anerkennung + soziale Zugehörigkeit & Status',
        'Pokale & Medaillen + öffentliches Lob durch Trainer & Eltern',
        'Gute Sportnoten + Druck durch Sponsoren und soziale Medien'
      ],
      answer: 0,
      explanation: 'Intrinsisch = Antrieb von innen (Spaß/Freude + merkbare Fortschritte).',
      simpleExplanation: 'Spaß an der Bewegung + eigene Fortschritte spüren!'
    },
    {
      id: 'sq21',
      topic: 'gesellschaft',
      category: 'SINUS-Jugendstudie 2020',
      question: 'Welche Bewegungsorte sind laut SINUS-Jugendstudie 2020 für Jungen UND Mädchen gleichermaßen am wichtigsten?',
      simpleQuestion: 'Wo bewegen sich laut SINUS-Studie 2020 Jungen UND Mädchen am häufigsten?',
      options: [
        'Sporthalle/Sportplatz, Natur, Schwimmbad, Fitnessstudio & Nachbarschaft',
        'Skatepark, Skipiste, Kampfsportstudio sowie professionelle Soccerhallen',
        'Reitplatz, Tanzstudio, eigenes Zimmer sowie kommerzielle Skischulen',
        'Ausschließlich schulische AGs und olympische Leistungszentren im Verein'
      ],
      answer: 0,
      explanation: 'In der Mitte der Studie (Jungen & Mädchen) stehen Outdoor- & Indoor-Orte wie Sporthalle/Sportplatz, Natur, Schwimmbad und Fitnessstudio.',
      simpleExplanation: 'Sporthalle/Sportplatz, Natur, Schwimmbad, Fitnessstudio & Nachbarschaft!'
    },
    {
      id: 'sq22',
      topic: 'gesellschaft',
      category: 'Wandel des Jugendsports',
      question: 'Welcher langfristige Trend zeigt sich im Fazit zum Jugendsport über die letzten Jahrzehnte?',
      simpleQuestion: 'Was wird im Jugendsport seit Jahrzehnten immer wichtiger?',
      options: [
        'Nicht organisierter Sport und digitale Bewegungsangebote gewinnen an Bedeutung.',
        'Jugendliche nutzen fast ausschließlich noch starre Wettkampfangebote im Verein.',
        'Staatlicher Schulsport und Breitensport verlieren vollständig ihre Gesundheitseffekte.',
        'Extrinsische Motivation durch Status hat intrinsische Freude komplett abgelöst.'
      ],
      answer: 0,
      explanation: 'Fazit „Jugend und Sport“: Vereine bleiben wichtig, aber nicht organisierter Sport und digitale Angebote wachsen stetig.',
      simpleExplanation: 'Freier (nicht organisierter) Sport & digitale Angebote werden immer wichtiger!'
    }
  ],

  /* ============================================================
     5. SCHREIB-TIPPS & OPERATOREN-GUIDE FÜR SPORT THEORIE
     ============================================================ */
  writingGuides: [
    {
      id: 'definieren',
      operator: 'Definieren & Abgrenzen',
      title: 'Begriffe sauber klären (z. B. Sport vs. Spiel vs. Bewegung)',
      definition: 'Einen Fachbegriff präzise bestimmen und anhand klarer Kriterien von verwandten Begriffen abgrenzen.',
      simpleDefinition: 'Kurz erklären, was ein Begriff bedeutet – und worin der Unterschied zum Nachbarbegriff liegt.',
      vpHint: 'Typische Einstiegsaufgabe (4–8 VP)',
      steps: [
        {
          num: '1',
          name: 'Kern-Definition + Herkunft nennen',
          mustHave: [
            'Bei „Sport“ direkt betonen: Es gibt KEINE einheitliche Definition!',
            'Wort-Herkunft (lat. disportare = sich zerstreuen/vergnügen) & 19. Jh. England kurz einbauen, wenn passend',
            'Enges (Olympia, feste Regeln, Leistung) vs. weites Sportverständnis (inkl. Spiel, Bewegung, Parkour) unterscheiden'
          ],
          simpleMustHave: [
            'Sagen: Es gibt keine einzige feste Definition von Sport!',
            'Enges (Olympia/Wettkampf) vs. weites Verständnis (inkl. Parkour, Spiel, Bewegung) trennen'
          ]
        },
        {
          num: '2',
          name: 'Nach Kriterien abgrenzen (Struktur, Regeln, Zweck)',
          mustHave: [
            'Sport: leistungs-/wettkampforientiert, festgelegtes Regelwerk, bestimmte Techniken',
            'Spiel: freiwillig, freudvoll, ohne übergeordneten Zweck, VERÄNDERBARE Regeln (z. B. Zombieball)',
            'Bewegung: am wenigsten strukturiert, größter Freiraum, Sinneserfahrung (z. B. Waldlauf)',
            'Alltags-/Berufsbewegung (Körperpflege, Handwerk) klar ausschließen!'
          ],
          simpleMustHave: [
            'Sport = feste Regeln + Leistung',
            'Spiel = Spaß + Regeln änderbar (z. B. Zombieball)',
            'Bewegung = kaum Regeln + viel Freiraum (z. B. Waldlauf)',
            'Alltag/Beruf (Handwerk, Zähneputzen) = KEIN Sport!'
          ]
        }
      ],
      phrases: [
        {
          label: 'Einstieg Sportbegriff',
          text: 'Da es keine einheitliche Definition von Sport gibt, unterscheidet man zwischen einem engen (olympisch-regelorientierten) und einem weiten Sportverständnis, das auch Spiel, Bewegung und Trendsportarten wie Parkour einschließt.',
          simpleText: 'Es gibt keine feste Definition von Sport. Man unterscheidet enges (Olympia, feste Regeln) und weites Verständnis (inkl. Spiel, Bewegung, Parkour).'
        },
        {
          label: 'Abgrenzung',
          text: 'Während der Sport durch festgelegte Regelwerke und Leistungsorientierung stark strukturiert ist, zeichnet sich das Spiel durch veränderbare Regeln (z. B. für Chancengleichheit) aus; Bewegung bietet den größten Freiraum.',
          simpleText: 'Sport hat feste Regeln. Im Spiel kann man Regeln ändern (für Fairness). Bewegung hat die wenigsten Regeln und am meisten Freiraum.'
        }
      ],
      killers: [
        'Berufs- oder Alltagsbewegungen (z. B. Handwerker) als Sport bezeichnen!',
        'Behaupten, Spielregeln seien starr und unveränderlich',
        'Konkrete Beispiele vergessen (immer 1 Beispiel je Begriff nennen: z. B. Badminton / Zombieball / Waldlauf!)'
      ]
    },
    {
      id: 'strukturieren',
      operator: 'Einordnen & Strukturieren',
      title: 'Struktur des Sports & Organisationen erklären',
      definition: 'Sportangebote systematisch den 4 Bereichen zuordnen und anhand von Organisation, Personal und Zielsetzung unterscheiden.',
      simpleDefinition: 'Klar zeigen, in welchen der 4 Bereiche ein Angebot gehört – und warum.',
      vpHint: 'Oft 6–10 VP',
      steps: [
        {
          num: '1',
          name: 'Hauptteilung nennen (Organisiert vs. Nicht organisiert)',
          mustHave: [
            'Organisierter Sport (3 Bereiche): Staatlich, Gemeinnützig, Kommerziell',
            'Nicht organisierter Sport (1 Bereich): Freizeitsport (spontan, flexibel, ohne Anbieter)'
          ],
          simpleMustHave: [
            'Erst teilen in: Organisiert (Staat, Verein, Kommerz) vs. Nicht organisiert (Freizeit)'
          ]
        },
        {
          num: '2',
          name: 'Kriterien sauber gegenüberstellen',
          mustHave: [
            'Staatlich: verbindlich (Schulsport) + Hochschulsport an Unis',
            'Gemeinnützig: Vereine & Verbände, überwiegend ehrenamtlich, KEINE Gewinnorientierung; Verbände (Liga, Trainer/Schiris) + IOC an der Spitze',
            'Kommerziell: Gewinnorientierung, ausgebildetes haupt-/nebenberufliches Personal (Fitnessstudio, Skischule, Soccerhalle)',
            'Nicht organisiert: Joggen im Park, Bolzplatz – Eigenständigkeit, keine festen Zeiten/Regeln'
          ],
          simpleMustHave: [
            'Staat = Pflicht (Schule) & Uni',
            'Verein/Verband = Ehrenamt, kein Gewinn (Spitze: IOC)',
            'Kommerz = Gewinn + bezahltes Personal (Studio)',
            'Frei = spontan & flexibel (Park, Bolzplatz)'
          ]
        }
      ],
      phrases: [
        {
          label: 'Unterscheidung Verein vs. Studio',
          text: 'Während gemeinnützige Sportvereine den Interessen ihrer Mitglieder verpflichtet sind und überwiegend ehrenamtlich ohne Gewinnabsicht arbeiten, verfolgen kommerzielle Anbieter wie Fitnessstudios mit bezahltem Personal wirtschaftliche Gewinnziele.',
          simpleText: 'Vereine arbeiten ehrenamtlich und ohne Gewinn für ihre Mitglieder. Fitnessstudios sind kommerziell – sie wollen Gewinn machen und haben bezahltes Personal.'
        }
      ],
      killers: [
        'Hochschulsport vergessen oder als kommerziell einordnen (er ist STAATLICH!)',
        'Verein wegen Mitgliedsbeiträgen als kommerziell bezeichnen',
        'Aufgaben der Verbände (Ligabetrieb, Trainer-/Schiedsrichterausbildung) und IOC vergessen'
      ]
    },
    {
      id: 'eroertern_sport',
      operator: 'Erörtern / Diskutieren',
      title: 'Trends im Sport abwägen (Gesellschaft, Jugend, Digitalisierung)',
      definition: 'Chancen und Risiken gesellschaftlicher Entwicklungen im Sport mit konkreten Beispielen abwägen und ein begründetes Urteil fällen.',
      simpleDefinition: 'Gute Seiten (Chancen) und Risiken vergleichen – mit Beispielen aus den Handouts – und am Ende klar urteilen.',
      vpHint: 'Hauptaufgabe (10–14 VP)',
      steps: [
        {
          num: '1',
          name: 'Trend benennen & einordnen',
          mustHave: [
            'Schlüsselbegriffe aus den Handouts nutzen: Wechselwirkung, Leistungsstreben, Individualisierung, Digitalisierung, intrinsische/extrinsische Motivation'
          ],
          simpleMustHave: [
            'Fachwörter einbauen: Wechselwirkung, Individualisierung, Digitalisierung, intrinsisch/extrinsisch!'
          ]
        },
        {
          num: '2',
          name: 'Chancen (Pro) mit konkreten Beispielen',
          mustHave: [
            'Werte & Kompetenzen für Beruf/Alltag (Teamfähigkeit, Kommunikation, Respekt, Fair Play)',
            'Flexibilität, Gesundheit & Stressabbau durch individuelle/digitale Angebote',
            'Sichtbare Fortschritte (Wearables/Apps) & direktes Feedback in Livestreams'
          ],
          simpleMustHave: [
            'Teamfähigkeit & Fair Play für den Alltag',
            'Flexibel für Gesundheit & Stressabbau',
            'Apps zeigen Fortschritte; Livestreams geben Feedback'
          ]
        },
        {
          num: '3',
          name: 'Risiken (Contra) mit konkreten Beispielen',
          mustHave: [
            'Erfolgsdruck (Trainer, Medien, Sponsoren, Zuschauer) → Griff zu Kaffee, Energydrinks bis hin zu Doping',
            'Kein Trainer-Feedback bei Social-Media-Videos (Verletzungsrisiko)',
            'Fixierung aufs äußere Erscheinungsbild & Verlust von Gemeinschaft im Verein'
          ],
          simpleMustHave: [
            'Zu viel Druck → Energydrinks oder sogar Doping',
            'Bei Social-Media-Videos fehlt Trainer-Feedback',
            'Druck aufs Aussehen & weniger Vereinsgemeinschaft'
          ]
        },
        {
          num: '4',
          name: 'Abwägendes Urteil',
          mustHave: ['Beide Seiten gegeneinander abwägen und konkretes Fazit ziehen (z. B. sinnvolle Kombination statt Entweder-oder).'],
          simpleMustHave: ['Kurz abwägen und klares eigenes Fazit ziehen!']
        }
      ],
      phrases: [
        {
          label: 'Wechselwirkung',
          text: 'Der Sport fungiert als Spiegelbild der Gesellschaft: Einerseits zeigen sich Trends wie Individualisierung und Leistungsdruck direkt im Sport, andererseits wirken Werte wie Fair Play und Teamfähigkeit in Alltag und Beruf zurück.',
          simpleText: 'Sport spiegelt die Gesellschaft wider (z. B. Leistungsdruck & Individualisierung), gibt aber auch Werte wie Teamfähigkeit und Fair Play zurück.'
        },
        {
          label: 'Abwägung Digitalisierung',
          text: 'Während Trainingsvideos auf Social Media zwar flexibel und anschaulich sind, bergen sie ohne Trainer-Feedback das Risiko falscher Ausführung – anders als interaktive Livestreams oder Vereine.',
          simpleText: 'Social-Media-Videos sind super flexibel, aber ohne Trainer-Feedback riskant – Livestreams oder Vereine bieten echte Korrektur.'
        }
      ],
      killers: [
        'Behaupten, Sportvereine hätten heute keine Bedeutung mehr (falsch laut Handout!)',
        'Livestreams (mit Feedback) und Social-Media-Videos (ohne Feedback) in einen Topf werfen',
        'Fachbegriffe wie intrinsisch/extrinsisch oder Individualisierung weglassen'
      ]
    },
    {
      id: 'studien',
      operator: 'Auswerten (Grafik/Studie)',
      title: 'Jugendstudien auswerten (z. B. SINUS-Jugendstudie 2020)',
      definition: 'Empirische Daten systematisch beschreiben, Gemeinsamkeiten & Unterschiede herausarbeiten und methodisch vorsichtig deuten.',
      simpleDefinition: 'Erst erklären, was die Grafik zeigt – dann Gemeinsamkeiten & Unterschiede – und immer „im Durchschnitt“ schreiben!',
      vpHint: 'Oft 6–8 VP',
      steps: [
        {
          num: '1',
          name: 'Formalia & Lesart klären',
          mustHave: [
            'Quelle, Jahr & Thema nennen (z. B. SINUS-Jugendstudie 2020, bpb / Deutsche Sportjugend)',
            'Darstellungsprinzip nennen (z. B. „Je größer der Begriff, desto wichtiger“)',
            'Wichtigen Hinweis nennen: Es handelt sich um statistische DURCHSCHNITTSWERTE!'
          ],
          simpleMustHave: [
            'Quelle + Jahr nennen (SINUS-Jugendstudie 2020)',
            'Erklären: Größere Schrift = wichtiger',
            'Wichtig: Es sind Durchschnittswerte!'
          ]
        },
        {
          num: '2',
          name: 'Erst Gemeinsamkeiten, dann Unterschiede',
          mustHave: [
            'Große Überschneidung bei Jungen & Mädchen: Freunde treffen, draußen sein/Sport, Sporthalle/Sportplatz, Natur, Schwimmbad, Fitnessstudio',
            'Durchschnittliche Unterschiede sachlich beschreiben: Jungen eher Wettbewerb/Action (Fußball, Kampfsport, Skatepark), Mädchen eher Entspannung/Kreativität (Tanzen, Reitplatz, eigenes Zimmer)'
          ],
          simpleMustHave: [
            'Zuerst Gemeinsamkeiten nennen (Freunde, Sport, Halle, Natur, Fitnessstudio)',
            'Dann Tendenzen bei Jungs (Action/Fußball) und Mädchen (Tanzen/Kreativität) sachlich vergleichen'
          ]
        }
      ],
      phrases: [
        {
          label: 'Vorsichtiges Deuten',
          text: 'Da die SINUS-Jugendstudie 2020 statistische Durchschnittswerte abbildet, lassen sich zwar geschlechtsspezifische Tendenzen erkennen, jedoch zeigen die großen Überschneidungen bei Sport- und Freizeitorten, dass individuelle Interessen wichtiger sind als starre Klischees.',
          simpleText: 'Die Studie zeigt nur Durchschnittswerte. Es gibt zwar Unterschiede im Schnitt, aber sehr viele Sport-Orte sind für Jungen und Mädchen gleich wichtig.'
        }
      ],
      killers: [
        'Verallgemeinern („Alle Jungen spielen Fußball, Mädchen machen keinen Sport“ → sofort Punktabzug!)',
        'Die Mitte der Grafik (Gemeinsamkeiten beider Geschlechter!) übersehen',
        'Nicht erwähnen, dass größere Begriffe höhere Wichtigkeit bedeuten'
      ]
    }
  ]
};
