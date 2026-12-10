export const SPORT_DATA = {
  subjectId: 'sport',
  handouts: [
    { id: 'h1', part: 'teil1', partLabel: 'Teil 1', title: 'Was ist Sport?', detail: 'Merkmale, Fair Play, Schulsport/Abi & 5 Themenfelder' },
    { id: 'h2', part: 'teil1', partLabel: 'Teil 1', title: 'Bewegung, Spiel & Sport', detail: 'disportare, enges/weites Verständnis & Abgrenzung' },
    { id: 'h3', part: 'teil1', partLabel: 'Teil 1', title: 'Struktur des Sports', detail: 'Staatlich, gemeinnützig (IOC/Vereine), kommerziell, frei' },
    { id: 'h4', part: 'teil1', partLabel: 'Teil 1', title: 'Spiegelbild der Gesellschaft', detail: 'Wechselwirkung, Leistungsdruck/Doping, Individualisierung, Digitalisierung' },
    { id: 'h5', part: 'teil1', partLabel: 'Teil 1', title: 'Jugend & Sport', detail: 'Leistungs-/Schul-/Breitensport, Social Media, Motivation & SINUS-Studie' },
    { id: 'h6', part: 'teil2', partLabel: 'Teil 2', title: 'Aktiver & passiver Bewegungsapparat', detail: 'Antagonismus, Skelett (>200 Knochen), Gelenkaufbau, Menisken, Schleimbeutel & Feinbau' },
    { id: 'h7', part: 'teil2', partLabel: 'Teil 2', title: 'Arbeitsweisen, Kontraktion & Faszien', detail: 'Isometrisch, konzentrisch, exzentrisch, DVZ (Sprungwurf), Kollagen/Elastin & Faszienrolle' },
    { id: 'h8', part: 'teil2', partLabel: 'Teil 2', title: 'Atmung & Herz-Kreislaufsystem', detail: 'Diffusion, Bauch-/Brustatmung, Systole/Diastole, Lungen-/Körperkreislauf, HF & Kühlung' },
    { id: 'h9', part: 'teil2', partLabel: 'Teil 2', title: 'Sportverletzungen', detail: '50/25/25 %-Verteilung, Kontusion, Distorsion, Luxation, Fraktur & Distension/Ruptur' },
    { id: 'h10', part: 'teil2', partLabel: 'Teil 2', title: 'Prävention & Kopfbälle beim Fußball', detail: '48,0 % eigenes Verhalten, Gleichgewicht/Aufwärmen, Verantwortung & UEFA/DFB-Regeln' }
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
        },
        {
          id: 'b8',
          text: 'Ein Schwimmwettkampf über 200 m Lagen bei den Deutschen Meisterschaften mit elektronischer Zeitnahme.',
          simpleText: '200 m Schwimmen bei den Deutschen Meisterschaften mit Zeitmessung.',
          category: 'sport',
          explanation: 'Enges Sportverständnis: strenges internationales Regelwerk, standardisierte Bahn, Leistungsvergleich und spezifische Schwimmtechniken.',
          simpleExplanation: 'Sport! Feste Wettkampfregeln, klare Technik und Leistungsvergleich.'
        },
        {
          id: 'b9',
          text: 'Brennball im Sportunterricht, bei dem zwei Bälle gleichzeitig ins Spiel gebracht werden, damit niemand lange warten muss.',
          simpleText: 'Brennball mit zwei Bällen, damit alle öfter dran sind.',
          category: 'spiel',
          explanation: 'Typisch Spiel: Die Gruppe verändert bewusst die Regeln, um Spielfluss, Spaß und Chancengleichheit zu erhöhen.',
          simpleExplanation: 'Spiel! Regeln werden für mehr Spaß und Fairness angepasst.'
        },
        {
          id: 'b10',
          text: 'Als Paketbote täglich fünf Stockwerke ohne Aufzug hochlaufen und schwere Kartons ausliefern.',
          simpleText: 'Als Paketbote schwere Pakete in den 5. Stock tragen.',
          category: 'alltag',
          explanation: 'Zwar körperlich anstrengend, aber eine zweckgebundene Berufsbewegung – kein freiwilliger, eigenzwecklicher Sport.',
          simpleExplanation: 'Kein Sport! Anstrengend, aber reine Berufsarbeit.'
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
        },
        {
          id: 'st7',
          text: 'Ein kommerziell betriebenes Trampolin- oder Kletterzentrum, bei dem man Eintritt pro Stunde zahlt.',
          simpleText: 'Trampolinhalle oder Kletterhalle mit Stunden-Ticket.',
          category: 'kommerz',
          explanation: 'Kommerzieller Anbieter: wirtschaftliche Gewinnerzielung und bezahltes Personal.',
          simpleExplanation: 'Kommerziell! Betreiber wollen Gewinn machen.'
        },
        {
          id: 'st8',
          text: 'Das Internationale Olympische Komitee (IOC) als oberste Organisation der Olympischen Spiele.',
          simpleText: 'Das IOC (organisiert die Olympischen Spiele).',
          category: 'gemein',
          explanation: 'Das IOC bildet die höchste internationale Institution an der Spitze der gemeinnützigen Sportverbände.',
          simpleExplanation: 'Gemeinnützig! Das IOC steht ganz oben über den Sportverbänden.'
        },
        {
          id: 'st9',
          text: 'Eine Gruppe Jugendlicher trifft sich ohne Anmeldung regelmäßig auf dem öffentlichen Skatepark.',
          simpleText: 'Ohne Anmeldung mit Freunden im öffentlichen Skatepark fahren.',
          category: 'frei',
          explanation: 'Nicht organisierter Freizeitsport: keine Mitgliedschaft, keine festen Zeiten, selbstorganisiert.',
          simpleExplanation: 'Nicht organisiert! Komplett frei und ohne Verein.'
        },
        {
          id: 'st10',
          text: 'Ein privater Personal Trainer, der gegen Stundenhonorar individuelles Krafttraining anbietet.',
          simpleText: 'Bezahlter Personal Trainer für Einzeltraining.',
          category: 'kommerz',
          explanation: 'Kommerzielle Dienstleistung: ausgebildetes Personal arbeitet gewinnorientiert gegen Bezahlung.',
          simpleExplanation: 'Kommerziell! Bezahlte Dienstleistung mit Gewinnabsicht.'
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
        },
        {
          id: 'mo5',
          text: 'Man geht abends allein joggen, um den Kopf freizubekommen und das gute Körpergefühl danach zu genießen.',
          simpleText: 'Joggen für den freien Kopf und das gute Gefühl danach.',
          category: 'intrinsisch',
          explanation: 'Intrinsisch: Die Bewegung selbst und das eigene Wohlbefinden stehen im Mittelpunkt – ohne äußere Belohnung.',
          simpleExplanation: 'Intrinsisch! Du läufst für dein eigenes gutes Gefühl.'
        },
        {
          id: 'mo6',
          text: 'Man strengt sich im Cooper-Test besonders an, um im Zeugnis unbedingt 14 Punkte zu bekommen.',
          simpleText: 'Im Cooper-Test alles geben, damit die Sportnote super wird.',
          category: 'extrinsisch',
          explanation: 'Eine gute Schulnote ist ein klassischer äußerer Anreiz → extrinsische Motivation.',
          simpleExplanation: 'Extrinsisch! Die Note ist eine Belohnung von außen.'
        },
        {
          id: 'mo7',
          text: 'Man tüftelt beim Basketball-Freiwurf so lange an der eigenen Technik, bis man spürt, dass der Wurf sicherer sitzt.',
          simpleText: 'Freiwürfe üben, weil man spürt, wie man immer besser trifft.',
          category: 'intrinsisch',
          explanation: 'Das eigene Erleben von Können und persönlichem Fortschritt gehört zur intrinsischen Motivation.',
          simpleExplanation: 'Intrinsisch! Den eigenen Fortschritt zu merken treibt von innen an.'
        },
        {
          id: 'mo8',
          text: 'Man nimmt an einem Stadtlauf teil, weil der Verein ein Finisher-Shirt und eine Medaille für alle vergibt.',
          simpleText: 'Beim Stadtlauf mitmachen wegen der Medaille und dem Finisher-Shirt.',
          category: 'extrinsisch',
          explanation: 'Materielle Belohnungen (Medaille, Shirt) sind äußere Anreize → extrinsische Motivation.',
          simpleExplanation: 'Extrinsisch! Medaille und Shirt sind Belohnungen von außen.'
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
        },
        {
          id: 'tf6',
          text: 'Wie passen sich Knochen, Sehnen, Bänder und das Immunsystem langfristig an regelmäßiges Training an?',
          simpleText: 'Wie reagieren Knochen, Sehnen und Immunsystem auf Sport?',
          category: 'bio',
          explanation: 'Sportbiologie: Anatomische und physiologische Anpassungen des Bewegungsapparats und der Organe.',
          simpleExplanation: 'Sportbiologie – alles über Körperbau, Knochen, Sehnen und Organe.'
        },
        {
          id: 'tf7',
          text: 'Wie gestaltet man Regeneration, Pausenzeiten und Belastungssteigerung für einen Halbmarathon?',
          simpleText: 'Wie plant man Pausen und Steigerung für einen Halbmarathon?',
          category: 'training',
          explanation: 'Trainingswissenschaft: Steuerung von Belastung, Erholung und Trainingsprinzipien.',
          simpleExplanation: 'Trainingswissenschaft – richtige Planung von Belastung und Pause.'
        },
        {
          id: 'tf8',
          text: 'Warum treten manche Jugendliche aus Sportvereinen aus und wie beeinflussen Sponsoren die Bundesliga?',
          simpleText: 'Warum verlassen Jugendliche Vereine & wie wirken Sponsoren?',
          category: 'soz',
          explanation: 'Soziale, psychologische und ökonomische Grundlagen: Vereinsbindung, Motive und Sportökonomie.',
          simpleExplanation: 'Soz./Psych./Ökon. – Gesellschaft, Motive und Geld im Sport.'
        },
        {
          id: 'tf9',
          text: 'Warum fällt manchen Lernenden das Erlernen eines Kraul-Armzugs leichter, wenn sie mit Video-Feedback üben?',
          simpleText: 'Wie lernt man den Kraul-Armzug am besten mit Video-Feedback?',
          category: 'bewegung',
          explanation: 'Bewegungswissenschaft: Motorisches Lernen, Bewegungssteuerung und Informationsaufnahme.',
          simpleExplanation: 'Bewegungswissenschaft – wie man neue Techniken lernt und steuert.'
        }
      ]
    },
    {
      id: 'breiten_leistung_schule',
      topic: 'gesellschaft',
      shortTab: 'Leistungs- · Breiten- · Schulsport',
      tag: 'Handout 5 · Jugend & Sport',
      title: 'Leistungssport, Breitensport oder Schulsport?',
      desc: 'Ordne jedes Beispiel dem passenden Bereich aus Handout 5 zu – achte auch auf die zwei Varianten des Breitensports!',
      simpleDesc: 'Ist das Leistungssport, Breitensport (mit/ohne Wettkampf) oder Schulsport?',
      categories: [
        { id: 'leistung', label: 'Leistungssport', color: 'crimson' },
        { id: 'breiten_wk', label: 'Breitensport (Wettkampf)', color: 'prussian' },
        { id: 'breiten_frei', label: 'Breitensport (ohne WK)', color: 'sage' },
        { id: 'schule', label: 'Schulsport', color: 'ochre' }
      ],
      cards: [
        {
          id: 'bls1',
          text: 'Training im Landeskader mit fünf Einheiten pro Woche, Leistungsdiagnostik und Ziel Deutsche Meisterschaften.',
          simpleText: 'Landeskader-Training 5× pro Woche für Deutsche Meisterschaften.',
          category: 'leistung',
          explanation: 'Leistungssport: systematisch auf maximale Leistung und Spitzenwettkämpfe (Landes-/Bundes-/Olympiaebene) ausgerichtet.',
          simpleExplanation: 'Leistungssport! Maximale Leistung und Profi-/Kaderförderung.'
        },
        {
          id: 'bls2',
          text: 'Bezirksliga-Handball am Wochenende im Heimatverein, bei dem Spaß, Teamgeist und Fair Play im Vordergrund stehen.',
          simpleText: 'Handball in der Bezirksliga am Wochenende mit Freunden im Verein.',
          category: 'breiten_wk',
          explanation: 'Wettkampfgebundener Breitensport: man spielt zwar in einer Liga mit Regeln und Tabelle, aber als Hobby ohne Profi-Anspruch.',
          simpleExplanation: 'Breitensport mit Wettkampf! Liga-Spiele als Hobby im Verein.'
        },
        {
          id: 'bls3',
          text: 'Zweimal pro Woche locker im Park laufen oder eine offene Yoga-Gruppe besuchen, ganz ohne Tabellen oder Zeiten.',
          simpleText: 'Locker joggen oder Yoga ohne Wettkampf und ohne Zeitmessung.',
          category: 'breiten_frei',
          explanation: 'Wettkampfungebundener Breitensport: Gesundheit, Fitness, Stressabbau und Freude an Bewegung ohne Leistungsvergleich.',
          simpleExplanation: 'Breitensport ohne Wettkampf! Fokus auf Spaß, Fitness & Gesundheit.'
        },
        {
          id: 'bls4',
          text: 'Verbindlicher Sportunterricht in Klasse 8 mit Schwerpunkt auf motorischer, sozialer und gesundheitlicher Entwicklung.',
          simpleText: 'Pflicht-Sportunterricht in der 8. Klasse.',
          category: 'schule',
          explanation: 'Schulsport ist für alle Kinder und Jugendlichen (mind. 1.–10. Klasse) verbindlich und fördert die ganzheitliche Entwicklung.',
          simpleExplanation: 'Schulsport! Verbindlich für alle Schülerinnen und Schüler.'
        },
        {
          id: 'bls5',
          text: 'Olympiastützpunkt-Athletin bereitet sich professionell mit Bundesstützpunkt-Trainerteam auf die Weltmeisterschaft vor.',
          simpleText: 'Profi-Athletin trainiert am Olympiastützpunkt für die WM.',
          category: 'leistung',
          explanation: 'Spitzen- bzw. Leistungssport mit höchster Leistungsausrichtung und professioneller Kaderstruktur.',
          simpleExplanation: 'Leistungssport! Spitzensport auf WM- und Olympia-Niveau.'
        },
        {
          id: 'bls6',
          text: 'Freizeit-Volleyballturnier beim Sommerfest des Vereins mit gemischten Teams und lockerer Punktewertung.',
          simpleText: 'Spaß-Volleyballturnier beim Vereinsfest.',
          category: 'breiten_wk',
          explanation: 'Wettkampfgebundener Breitensport: Vergleich und Turnierform, aber klar freizeit- und gemeinschaftsorientiert.',
          simpleExplanation: 'Breitensport mit Wettkampf! Turnier zum Spaß und für die Gemeinschaft.'
        },
        {
          id: 'bls7',
          text: 'Mountainbike-Ausfahrt mit der Nachbarschaftsgruppe am Sonntagmorgen ohne Zeitnahme.',
          simpleText: 'Gemütliche Mountainbike-Tour am Sonntag ohne Zeitdruck.',
          category: 'breiten_frei',
          explanation: 'Wettkampfungebundener Breitensport: Naturerlebnis, Gesundheit und Geselligkeit stehen im Fokus.',
          simpleExplanation: 'Breitensport ohne Wettkampf! Natur, Bewegung und Gemeinschaft.'
        },
        {
          id: 'bls8',
          text: 'Bundesjugendspiele und Sport-Praxis-Theorie-Kurs in der Kursstufe des Gymnasiums.',
          simpleText: 'Bundesjugendspiele und Sportkurs in der Oberstufe.',
          category: 'schule',
          explanation: 'Beides findet im staatlichen Rahmen der Schule statt und gehört zum Schulsport (inkl. Abiturfach in der Oberstufe).',
          simpleExplanation: 'Schulsport! Läuft über die Schule.'
        }
      ]
    },
    {
      id: 'sinus_orte',
      topic: 'gesellschaft',
      shortTab: 'SINUS-Studie 2020',
      tag: 'Handout 5 · Jugendstudie',
      title: 'SINUS-Jugendstudie 2020: Jungen, Mädchen oder Beide?',
      desc: 'Ordne die Freizeit- und Bewegungsorte der Studie richtig zu – achte besonders auf die große gemeinsame Mitte!',
      simpleDesc: 'Wo sind laut SINUS-Studie 2020 eher Jungen, eher Mädchen oder BEIDE gleich oft aktiv?',
      categories: [
        { id: 'beide', label: 'Beide (Gemeinsam)', color: 'sage' },
        { id: 'jungen', label: 'Tendenz Jungen', color: 'prussian' },
        { id: 'maedchen', label: 'Tendenz Mädchen', color: 'ochre' }
      ],
      cards: [
        {
          id: 'si1',
          text: 'Sporthalle und Sportplatz sowie „draußen sein und Sport machen“.',
          simpleText: 'Sporthalle, Sportplatz & draußen Sport machen.',
          category: 'beide',
          explanation: 'Zentrale Überschneidung in der Mitte der SINUS-Grafik: für Jungen und Mädchen gleichermaßen sehr wichtig!',
          simpleExplanation: 'Beide! Halle, Sportplatz & draußen sein mögen Jungs und Mädchen gleich.'
        },
        {
          id: 'si2',
          text: 'Natur, Schwimmbad, Fitnessstudio und Nachbarschaft.',
          simpleText: 'Natur, Schwimmbad, Fitnessstudio & Nachbarschaft.',
          category: 'beide',
          explanation: 'Alle vier Orte liegen in der gemeinsamen Mitte – wichtig für den Klausurtipp: Gemeinsamkeiten zuerst nennen!',
          simpleExplanation: 'Beide! Diese Orte teilen sich Jungen und Mädchen.'
        },
        {
          id: 'si3',
          text: 'Freunde treffen als zentrales Freizeitmotiv rund um Bewegung.',
          simpleText: 'Freunde treffen.',
          category: 'beide',
          explanation: 'Einer der größten gemeinsamen Begriffe in der Mitte für beide Geschlechter.',
          simpleExplanation: 'Beide! Freunde treffen ist für alle am wichtigsten.'
        },
        {
          id: 'si4',
          text: 'Fußballplatz, Kampfsportstudio und Skatepark (eher Wettbewerb & Action).',
          simpleText: 'Fußball, Kampfsportstudio & Skatepark.',
          category: 'jungen',
          explanation: 'Statistische Tendenz bei Jungen im Durchschnitt (Achtung: niemals als starres Klischee verallgemeinern!).',
          simpleExplanation: 'Tendenz Jungen (im Durchschnitt mehr Wettbewerb/Action).'
        },
        {
          id: 'si5',
          text: 'Tanzstudio, Reitplatz und das eigene Zimmer (eher Kreativität & Entspannung).',
          simpleText: 'Tanzstudio, Reitplatz & eigenes Zimmer.',
          category: 'maedchen',
          explanation: 'Statistische Tendenz bei Mädchen im Durchschnitt laut SINUS-Jugendstudie 2020.',
          simpleExplanation: 'Tendenz Mädchen (im Durchschnitt mehr Tanzen/Reiten/Entspannung).'
        },
        {
          id: 'si6',
          text: 'Skipiste / Wintersport-Action als stärker männlich geprägte Tendenz in der Grafik.',
          simpleText: 'Skipiste (Action-Tendenz).',
          category: 'jungen',
          explanation: 'In der SINUS-Auswertung taucht die Skipiste eher auf der Seite der Jungen-Tendenzen auf (Durchschnittswert!).',
          simpleExplanation: 'Tendenz Jungen (im statistischen Schnitt).'
        },
        {
          id: 'si7',
          text: 'Ruhige Rückzugs- und Kreativräume zu Hause als Gegenpol zum Sportplatz.',
          simpleText: 'Eigenes Zimmer für ruhige/kreative Freizeit.',
          category: 'maedchen',
          explanation: 'Bei Mädchen im statistischen Durchschnitt stärker gewichtet als bei Jungen.',
          simpleExplanation: 'Tendenz Mädchen (im Durchschnitt).'
        }
      ]
    },
    {
      id: 'digital_formen',
      topic: 'gesellschaft',
      shortTab: 'Digital: Video · Live · App',
      tag: 'Handout 4 & 5 · Digitalisierung',
      title: 'Livestream, Social-Media-Video oder Wearable/App?',
      desc: 'Unterscheide die drei digitalen Trainingsformen präzise nach Feedback, Flexibilität und Risiko!',
      simpleDesc: 'Wozu passt das Merkmal: Livestream, Social-Media-Video oder Smartwatch/App?',
      categories: [
        { id: 'live', label: 'Livestream', color: 'sage' },
        { id: 'video', label: 'Social-Media-Video', color: 'prussian' },
        { id: 'app', label: 'Wearable / Fitness-App', color: 'ochre' }
      ],
      cards: [
        {
          id: 'df1',
          text: 'Direktes Feedback durch eine Trainerin oder einen Trainer während der Übungsausführung.',
          simpleText: 'Trainer gibt dir direkt während des Trainings Feedback.',
          category: 'live',
          explanation: 'Entscheidender Vorteil von Livestreams gegenüber aufgezeichneten Social-Media-Videos!',
          simpleExplanation: 'Livestream! Nur hier kann der Trainer live korrigieren.'
        },
        {
          id: 'df2',
          text: 'Übungen werden anschaulich demonstriert, aber falsche Technik wird NICHT korrigiert (Verletzungsgefahr).',
          simpleText: 'Gute Video-Demo, aber niemand korrigiert falsche Technik.',
          category: 'video',
          explanation: 'Typisch für Social-Media-Trainingsvideos (z. B. YouTube/TikTok): visuelle Demo, aber kein Trainer-Feedback.',
          simpleExplanation: 'Social-Media-Video! Gute Demo, aber leider keine Korrektur.'
        },
        {
          id: 'df3',
          text: 'Misst automatisch Herzfrequenz, zurückgelegte Schritte und Trainingsfortschritte am Handgelenk.',
          simpleText: 'Misst Puls, Schritte und Fortschritt am Handgelenk.',
          category: 'app',
          explanation: 'Wearables (Smartwatches) & Fitness-Apps erfassen Trainingsdaten und machen persönliche Fortschritte sichtbar.',
          simpleExplanation: 'Wearable / Fitness-App!'
        },
        {
          id: 'df4',
          text: 'Man trainiert in Echtzeit gemeinsam mit anderen Teilnehmern und kann direkt kommunizieren.',
          simpleText: 'Live mit anderen zusammen trainieren und sich austauschen.',
          category: 'live',
          explanation: 'Livestreams ermöglichen soziale Kommunikation mit Trainer und Gruppe trotz räumlicher Trennung.',
          simpleExplanation: 'Livestream! Echte Interaktion in Echtzeit.'
        },
        {
          id: 'df5',
          text: 'Jederzeit und überall abrufbar – völlig unabhängig von festen Kurszeiten (24/7 auf Abruf).',
          simpleText: 'Rund um die Uhr überall abrufbar, ohne feste Uhrzeit.',
          category: 'video',
          explanation: 'Größter Vorteil aufgezeichneter Trainingsvideos: maximale zeitliche und örtliche Unabhängigkeit.',
          simpleExplanation: 'Social-Media-Video! Jederzeit auf Abruf verfügbar.'
        },
        {
          id: 'df6',
          text: 'Stärkt einerseits durch sichtbare Fortschritte die Motivation, kann aber durch Dauer-Tracking Stress erzeugen.',
          simpleText: 'Motiviert durch Fortschritte, kann aber durch Dauer-Tracking stressen.',
          category: 'app',
          explanation: 'Ambivalenz von Wearables & Apps (Handout 4 & 5): Motivation durch Fortschritt vs. Kontroll- und Leistungsdruck.',
          simpleExplanation: 'Wearable / Fitness-App! Fortschritt motiviert, Tracking kann aber auch Druck machen.'
        }
      ]
    },
    {
      id: 'ba_aktiv_passiv',
      part: 'teil2',
      topic: 'anatomie',
      shortTab: 'Aktiver vs. Passiver BA',
      tag: 'Teil 2 · Handout 6 · Bewegungsapparat',
      title: 'Aktiver vs. Passiver Bewegungsapparat',
      desc: 'Ordne alle Strukturen sauber dem aktiven (eigenständig bewegend) oder passiven Bewegungsapparat (Stützapparat) zu.',
      simpleDesc: 'Bewegt es sich selbst (Aktiv) oder stützt & schützt es (Passiv)?',
      categories: [
        { id: 'aktiv', label: 'Aktiver BA', color: 'prussian' },
        { id: 'passiv', label: 'Passiver BA (Stützapparat)', color: 'ochre' }
      ],
      cards: [
        {
          id: 'ba1',
          text: 'Skelettmuskulatur (rund 400 Muskeln, etwa 40–65 % der Körpermasse).',
          simpleText: 'Alle ca. 400 Muskeln am Skelett (40–65 % vom Körpergewicht).',
          category: 'aktiv',
          explanation: 'Die Skelettmuskulatur führt durch Kontraktion (Verkürzung) eigenständige Bewegungen aus → aktiver Bewegungsapparat.',
          simpleExplanation: 'Aktiver BA! Muskeln ziehen sich selbst zusammen und bewegen uns.'
        },
        {
          id: 'ba2',
          text: 'Sehnen: feste, kaum dehnbare Bindegewebsstränge, die Kraft vom Muskel auf Knochen übertragen.',
          simpleText: 'Sehnen verbinden Muskel und Knochen und übertragen die Kraft.',
          category: 'aktiv',
          explanation: 'Sehnen gehören als Hilfs- und Anhangsorgane der Muskulatur direkt zum aktiven Bewegungsapparat.',
          simpleExplanation: 'Aktiver BA! Sehnen gehören als Helfer direkt zum Muskel.'
        },
        {
          id: 'ba3',
          text: 'Schleimbeutel: flüssigkeitsgefüllte Bindegewebssäckchen als Puffer an Sehnenansätzen.',
          simpleText: 'Schleimbeutel polstern zwischen Knochen und Sehnen.',
          category: 'aktiv',
          explanation: 'Schleimbeutel (mit Sehnenscheiden und Faszien) zählen zu den Hilfsorganen des aktiven Bewegungsapparats.',
          simpleExplanation: 'Aktiver BA! Schleimbeutel schützen die Sehnen vor Reibung.'
        },
        {
          id: 'ba4',
          text: 'Bindegewebshüllen (Faszien) und Sehnenscheiden rund um Muskelfaserbündel.',
          simpleText: 'Faszien und Sehnenscheiden umhüllen Muskeln und Sehnen.',
          category: 'aktiv',
          explanation: 'Bindegewebshüllen (Faszien) und Sehnenscheiden gehören als muskuläre Anhangsorgane zum aktiven BA.',
          simpleExplanation: 'Aktiver BA! Faszien und Sehnenscheiden helfen den Muskeln und Sehnen.'
        },
        {
          id: 'ba5',
          text: 'Skelett mit über 200 Knochen (10–15 % der Körpermasse) zum Schutz innerer Organe.',
          simpleText: 'Über 200 Knochen (10–15 % vom Gewicht) schützen innere Organe.',
          category: 'passiv',
          explanation: 'Knochen können sich nicht eigenständig bewegen → passiver Bewegungsapparat (Stützapparat).',
          simpleExplanation: 'Passiver BA! Knochen stützen uns, bewegen sich aber nicht allein.'
        },
        {
          id: 'ba6',
          text: 'Gelenkknorpel: glatte, gefäßlose Schicht auf den Gelenkflächen zur Reibungsminimierung.',
          simpleText: 'Gelenkknorpel macht die Gelenkflächen glatt.',
          category: 'passiv',
          explanation: 'Gelenke und Knorpel bilden zusammen mit Knochen und Bändern den passiven Stützapparat.',
          simpleExplanation: 'Passiver BA! Knorpel und Gelenke stützen die Bewegung.'
        },
        {
          id: 'ba7',
          text: 'Gelenkbänder zur Stabilisierung des Gelenks, Führung der Bewegung und Begrenzung des Radius.',
          simpleText: 'Bänder halten das Gelenk stabil und führen die Bewegung.',
          category: 'passiv',
          explanation: 'Gelenkbänder gehören zum passiven Bewegungsapparat (im Gegensatz zu Sehnen beim aktiven BA!).',
          simpleExplanation: 'Passiver BA! Bänder stabilisieren Gelenke (Sehnen = aktiv!).'
        },
        {
          id: 'ba8',
          text: 'Menisken (scheiben-/ringförmige Knorpelscheiben) und Bandscheiben als Stoßdämpfer.',
          simpleText: 'Menisken und Bandscheiben federn Stöße im Gelenk und Rücken ab.',
          category: 'passiv',
          explanation: 'Knorpelscheiben wie Menisken und Bandscheiben gehören zum passiven Bewegungsapparat.',
          simpleExplanation: 'Passiver BA! Knorpelscheiben dämpfen Stöße passiv ab.'
        }
      ]
    },
    {
      id: 'kontraktionsformen',
      part: 'teil2',
      topic: 'anatomie',
      shortTab: 'Kontraktionsformen',
      tag: 'Teil 2 · Handout 7 · Muskeln & DVZ',
      title: 'Isometrisch, Konzentrisch oder Exzentrisch?',
      desc: 'Erkenne die Muskelarbeitsweise anhand von Spannung, Längenänderung und konkreten Sport-Beispielen.',
      simpleDesc: 'Hält der Muskel (Isometrisch), zieht er hoch (Konzentrisch) oder bremst er ab (Exzentrisch)?',
      categories: [
        { id: 'isometrisch', label: 'Isometrisch (statisch)', color: 'ochre' },
        { id: 'konzentrisch', label: 'Konzentrisch (überwindend)', color: 'prussian' },
        { id: 'exzentrisch', label: 'Exzentrisch (nachgebend)', color: 'sage' }
      ],
      cards: [
        {
          id: 'kf1',
          text: 'Eine schwere Kugel ruhig und auf derselben Höhe vor dem Körper halten.',
          simpleText: 'Eine Kugel komplett still auf einer Höhe halten.',
          category: 'isometrisch',
          explanation: 'Isometrisch (statisch): Der Muskel entwickelt Spannung, seine Länge bleibt annähernd gleich, der Gelenkwinkel verändert sich nicht sichtbar.',
          simpleExplanation: 'Isometrisch! Spannung ist da, aber der Muskel wird weder kürzer noch länger.'
        },
        {
          id: 'kf2',
          text: 'Im Unterarmstütz (Plank) oder beim Wandsitz die Rumpf- bzw. Beinposition stabil halten.',
          simpleText: 'Plank oder Wandsitz ruhig halten ohne Wackeln.',
          category: 'isometrisch',
          explanation: 'Transfer-Beispiel für statische Haltearbeit: hohe Muskelspannung bei unverändertem Gelenkwinkel.',
          simpleExplanation: 'Isometrisch! Halten ohne sichtbare Bewegung im Gelenk.'
        },
        {
          id: 'kf3',
          text: 'Die Kugel durch aktives Beugen des Ellenbogens nach oben anheben.',
          simpleText: 'Den Arm beugen und die Kugel nach oben heben.',
          category: 'konzentrisch',
          explanation: 'Konzentrisch (dynamisch-überwindend): Der Muskel verkürzt sich, Ansatz und Ursprung nähern sich an und überwinden den Widerstand.',
          simpleExplanation: 'Konzentrisch! Der Muskel verkürzt sich und hebt das Gewicht.'
        },
        {
          id: 'kf4',
          text: 'Absprungphase beim Basketball-Sprungwurf: Der Quadrizeps verkürzt sich beim Strecken des Knies.',
          simpleText: 'Basketball-Sprungwurf: Beim Absprung streckt sich das Knie kraftvoll.',
          category: 'konzentrisch',
          explanation: 'Im Dehnungs-Verkürzungs-Zyklus (DVZ) ist der Absprung die konzentrische Phase, um den Körper nach oben zu beschleunigen.',
          simpleExplanation: 'Konzentrisch! Beim Absprung zieht sich der Oberschenkelmuskel kräftig zusammen.'
        },
        {
          id: 'kf5',
          text: 'Hochziehen an der Klimmzugstange bis das Kinn über der Stange ist.',
          simpleText: 'Sich beim Klimmzug aktiv nach oben zur Stange ziehen.',
          category: 'konzentrisch',
          explanation: 'Überwindende Arbeit: Die Muskelkraft ist größer als das Körpergewicht, der Muskel verkürzt sich.',
          simpleExplanation: 'Konzentrisch! Man überwindet das eigene Gewicht nach oben.'
        },
        {
          id: 'kf6',
          text: 'Die Kugel mit dem gebeugten Arm langsam und kontrolliert wieder absenken.',
          simpleText: 'Die Kugel ganz langsam und kontrolliert nach unten lassen.',
          category: 'exzentrisch',
          explanation: 'Exzentrisch (dynamisch-nachgebend): Der Muskel bleibt aktiv, wird aber länger und bremst die Bewegung kontrolliert ab.',
          simpleExplanation: 'Exzentrisch! Der Muskel bremst das Gewicht aktiv ab und wird länger.'
        },
        {
          id: 'kf7',
          text: 'Ausholen vor dem Basketballsprung: Beim Beugen von Knie und Hüfte dehnt sich der aktive Quadrizeps.',
          simpleText: 'Basketball-Sprungwurf: Beim In-die-Knie-Gehen spannt und dehnt sich der Oberschenkel.',
          category: 'exzentrisch',
          explanation: 'Erste Phase des DVZ beim Sprungwurf: Die Oberschenkelvorderseite wird unter Spannung länger (überwiegend exzentrisch).',
          simpleExplanation: 'Exzentrisch! Beim Ausholen wird der angespannte Muskel abgebremst und gedehnt.'
        },
        {
          id: 'kf8',
          text: 'Kontrolliertes Abfedern bei der Landung nach einem hohen Sprung.',
          simpleText: 'Nach einem Sprung weich in den Knien landen und abfedern.',
          category: 'exzentrisch',
          explanation: 'Typische abbremsende Arbeit: Die Beinstrecker arbeiten aktiv nachgebend, um die Landekraft sicher aufzufangen.',
          simpleExplanation: 'Exzentrisch! Muskeln federn die Landung aktiv ab und werden dabei länger.'
        }
      ]
    },
    {
      id: 'kreislauf_atmung',
      part: 'teil2',
      topic: 'kreislauf',
      shortTab: 'Atmung & Kreislauf',
      tag: 'Teil 2 · Handout 8 · Atem- & Herzsystem',
      title: 'Atemmechanik & doppelter Blutkreislauf',
      desc: 'Ordne die Vorgänge sauber Bauchatmung, Brustatmung, Lungenkreislauf und Körperkreislauf zu.',
      simpleDesc: 'Gehört das zur Bauchatmung, Brustatmung, zum Lungen- oder Körperkreislauf?',
      categories: [
        { id: 'bauch', label: 'Bauchatmung', color: 'sage' },
        { id: 'brust', label: 'Brustatmung', color: 'ochre' },
        { id: 'lunge', label: 'Lungenkreislauf', color: 'prussian' },
        { id: 'koerper', label: 'Körperkreislauf', color: 'crimson' }
      ],
      cards: [
        {
          id: 'ka1',
          text: 'Beim Einatmen zieht sich das Zwerchfell zusammen, senkt und flacht sich ab → Lunge dehnt sich aus.',
          simpleText: 'Einatmen: Das Zwerchfell zieht sich zusammen und geht nach unten.',
          category: 'bauch',
          explanation: 'Bauchatmung (Einatmen): Durch das Absenken des Zwerchfells vergrößert sich der Brustraum nach unten.',
          simpleExplanation: 'Bauchatmung! Zwerchfell = der Muskel für die Bauchatmung.'
        },
        {
          id: 'ka2',
          text: 'Beim Ausatmen entspannt sich das Zwerchfell und wölbt sich wieder kuppelförmig nach oben.',
          simpleText: 'Ausatmen: Das Zwerchfell entspannt sich und wölbt sich nach oben.',
          category: 'bauch',
          explanation: 'Bauchatmung (Ausatmen): Der Brustraum verkleinert sich und die Luft strömt aus.',
          simpleExplanation: 'Bauchatmung! Wenn sich das Zwerchfell entspannt, atmen wir aus.'
        },
        {
          id: 'ka3',
          text: 'Die Zwischenrippenmuskeln kontrahieren und heben die Rippen an → Luft strömt in die Lunge.',
          simpleText: 'Einatmen: Muskeln zwischen den Rippen heben den Brustkorb an.',
          category: 'brust',
          explanation: 'Brustatmung (Einatmen): Das Anheben der Rippen erweitert den Brustraum.',
          simpleExplanation: 'Brustatmung! Die Zwischenrippenmuskeln heben die Rippen.'
        },
        {
          id: 'ka4',
          text: 'Die Zwischenrippenmuskeln entspannen sich, die Rippen senken sich ab und Luft strömt aus.',
          simpleText: 'Ausatmen: Rippen sinken wieder ab, weil die Zwischenrippenmuskeln lockern.',
          category: 'brust',
          explanation: 'Brustatmung (Ausatmen): Durch das Absenken der Rippen wird der Brustraum kleiner.',
          simpleExplanation: 'Brustatmung! Rippen senken sich → Ausatmen.'
        },
        {
          id: 'ka5',
          text: 'Sauerstoffarmes Blut gelangt aus der rechten Herzhälfte über die Lungenarterie zur Lunge.',
          simpleText: 'Blut ohne viel O₂ fließt von rechts über die Lungenarterie zur Lunge.',
          category: 'lunge',
          explanation: 'Start des Lungenkreislaufs! Wichtig: Auch wenn sie LungenARTERIE heißt (führt vom Herzen weg), transportiert sie O₂-armes Blut.',
          simpleExplanation: 'Lungenkreislauf! Rechts raus über die Lungenarterie zur Lunge.'
        },
        {
          id: 'ka6',
          text: 'Das Blut gibt in der Lunge CO₂ ab, nimmt O₂ auf und fließt über Lungenvenen zur linken Herzhälfte zurück.',
          simpleText: 'Blut holt in der Lunge frischen O₂ und fließt über Lungenvenen nach links.',
          category: 'lunge',
          explanation: 'Rückweg im Lungenkreislauf: Lungenvenen transportieren sauerstoffreiches Blut zum Herzen hin (linke Hälfte).',
          simpleExplanation: 'Lungenkreislauf! Mit frischem Sauerstoff zurück zur linken Herzhälfte.'
        },
        {
          id: 'ka7',
          text: 'Sauerstoffreiches Blut wird aus der linken Herzhälfte in den Körper gepumpt und versorgt Muskeln mit O₂.',
          simpleText: 'Frisches Blut mit viel O₂ wird von links zu allen Muskeln gepumpt.',
          category: 'koerper',
          explanation: 'Start des Körperkreislaufs: Die linke Herzhälfte versorgt alle Organe und arbeitende Muskulatur mit Sauerstoff & Nährstoffen.',
          simpleExplanation: 'Körperkreislauf! Links raus zu den Muskeln mit Sauerstoff.'
        },
        {
          id: 'ka8',
          text: 'Das Blut nimmt in den Zellen CO₂ sowie Abfallstoffe auf und kehrt über Körpervenen zur rechten Herzhälfte zurück.',
          simpleText: 'Blut sammelt CO₂ ein und fließt über Venen zur rechten Herzhälfte zurück.',
          category: 'koerper',
          explanation: 'Rückweg des Körperkreislaufs zur rechten Herzhälfte, bevor der Lungenkreislauf erneut beginnt.',
          simpleExplanation: 'Körperkreislauf! Verbrauchtes Blut mit CO₂ kommt rechts wieder an.'
        }
      ]
    },
    {
      id: 'verletzungen_check',
      part: 'teil2',
      topic: 'verletzungen',
      shortTab: 'Sportverletzungen',
      tag: 'Teil 2 · Handout 9 · Falldiagnostik',
      title: 'Die 5 akuten Sportverletzungen erkennen',
      desc: 'Ordne typische Verletzungsmuster und Sportunfälle den exakten Fachbegriffen zu.',
      simpleDesc: 'Welche Sportverletzung passt zu diesem Unfall und diesen Symptomen?',
      categories: [
        { id: 'kontusion', label: 'Prellung (Kontusion)', color: 'ochre' },
        { id: 'distorsion', label: 'Verstauchung (Distorsion)', color: 'prussian' },
        { id: 'luxation', label: 'Verrenkung (Luxation)', color: 'crimson' },
        { id: 'fraktur', label: 'Knochenbruch (Fraktur)', color: 'crimson' },
        { id: 'distension', label: 'Zerrung/Riss (Distension/Ruptur)', color: 'sage' }
      ],
      cards: [
        {
          id: 'sv1',
          text: 'Ein harter Schuss trifft direkt das Schienbein: Gewebe wird gegen Knochen gedrückt, Blut tritt zwischen Knochen und Knochenhaut.',
          simpleText: 'Ball knallt hart ans Schienbein: Es schwillt an und wird blau unter der Haut.',
          category: 'kontusion',
          explanation: 'Kontusion (Prellung): Direkte Gewalteinwirkung drückt Gewebe gegen den Knochen; kleine Blutgefäße reißen → Bluterguss.',
          simpleExplanation: 'Prellung (Kontusion)! Schlag gegen Knochen → Bluterguss und Schwellung.'
        },
        {
          id: 'sv2',
          text: 'Beim Zweikampf trifft ein Knie den Oberschenkel („Pferdekuss“): schmerzhafte Schwellung und Blaufärbung durch Gefäßrisse.',
          simpleText: 'Gegner-Knie in den Oberschenkel (Pferdekuss): blauer Fleck und Schmerz.',
          category: 'kontusion',
          explanation: 'Klassische Muskelprellung (Kontusion) durch stumpfe direkte Gewalteinwirkung ohne Gelenkschaden.',
          simpleExplanation: 'Prellung (Kontusion)! Stumpfer Schlag auf Muskel → Bluterguss.'
        },
        {
          id: 'sv3',
          text: 'Nach dem Rebound umgeknickt: Gelenkflächen wurden übermäßig auseinandergezogen, der Gelenkkopf sprang heraus und sofort wieder zurück.',
          simpleText: 'Fuß umgeknickt: Gelenkkopf sprang kurz raus und wieder rein, Bänder überdehnt.',
          category: 'distorsion',
          explanation: 'Distorsion (Verstauchung): Der Kapselbandapparat wird überdehnt, der Gelenkkopf springt aber wieder in die Pfanne zurück.',
          simpleExplanation: 'Verstauchung (Distorsion)! Gelenk springt raus und selbst wieder zurück.'
        },
        {
          id: 'sv4',
          text: 'Sturz auf die Schulter beim Handball: Der Gelenkkopf wird dauerhaft aus der Pfanne gedrückt, keine Verbindung mehr, deutliche Fehlstellung.',
          simpleText: 'Schulter „ausgekugelt“: Knochen sind getrennt, Gelenk steht schief und bewegt sich nicht.',
          category: 'luxation',
          explanation: 'Luxation (Verrenkung): Zwischen den Knochenenden besteht keine Verbindung mehr; Gelenkbeweglichkeit ist nicht mehr gegeben.',
          simpleExplanation: 'Verrenkung (Luxation)! Gelenkkopf bleibt draußen und Gelenk ist blockiert.'
        },
        {
          id: 'sv5',
          text: 'Schwerer Skisturz: Belastung überschreitet Knochenfestigkeit, unnatürliche Stellung, tastbare Abweichung & Reibegeräusche bei intakter Haut.',
          simpleText: 'Nach schwerem Sturz steht der Knochen schief und reibt – Haut bleibt aber ganz.',
          category: 'fraktur',
          explanation: 'Geschlossener Knochenbruch (Fraktur): Unnatürliche Knochenstellung und Reibegeräusche, während die Haut unverletzt bleibt.',
          simpleExplanation: 'Knochenbruch (Fraktur, geschlossen)! Haut ganz, Knochen gebrochen.'
        },
        {
          id: 'sv6',
          text: 'Schwerer Radsturz: Gebrochene Knochenenden verletzen und durchstoßen die Haut nach außen.',
          simpleText: 'Schwerer Sturz: Gebrochener Knochen durchstößt die Haut.',
          category: 'fraktur',
          explanation: 'Offener Knochenbruch (Fraktur): Die Festigkeit und Elastizität des Knochens werden überschritten; Enden durchstoßen die Haut.',
          simpleExplanation: 'Offener Knochenbruch (Fraktur)! Knochenende verletzt die Haut.'
        },
        {
          id: 'sv7',
          text: 'Abrupter, ruckartiger Antritt im 100m-Sprint führt zu Überdehnung und feinsten Einrissen in den Muskelfaserstrukturen.',
          simpleText: 'Ruckartiger Sprint-Start: Plötzlich sticht es im Muskel durch feine Faserrisse.',
          category: 'distension',
          explanation: 'Distension/Ruptur (Zerrung/Riss): Abrupte kurze Überdehnung verursacht feinste Einrisse, Schwellung und gestörte Muskelfunktion.',
          simpleExplanation: 'Zerrung oder Riss (Distension/Ruptur)! Durch ruckartige Überdehnung.'
        },
        {
          id: 'sv8',
          text: 'Plötzlicher Richtungswechsel ohne Aufwärmen: Starke Schmerzen, Bewegungseinschränkung und gestörte Muskelfunktion durch Fasereinrisse.',
          simpleText: 'Ohne Aufwärmen voll losgerannt: starke Schmerzen und Muskel arbeitet nicht richtig.',
          category: 'distension',
          explanation: 'Schwere Zerrung / Riss der Faserstrukturen mit deutlicher Bewegungseinschränkung und Funktionsstörung.',
          simpleExplanation: 'Schwere Zerrung/Riss (Distension/Ruptur)! Faserstrukturen sind eingerissen.'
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
        },
        {
          id: 'dj7',
          text: 'Niedrigschwellige Online-Workouts erleichtern Jugendlichen den Einstieg – besonders wenn im Alltag wenig Zeit für feste Vereinszeiten bleibt.',
          simpleText: 'Online-Workouts sind super praktisch, wenn man wegen Schule oder Bus keine Zeit für feste Vereinszeiten hat.',
          category: 'pro',
          explanation: 'Starker Vorteil für die Vereinbarkeit von Schule, Freizeit und Bewegung (Handout „Jugend und Sport“).',
          simpleExplanation: 'Vorteil: Man kann genau dann trainieren, wenn man Zeit hat.'
        },
        {
          id: 'dj8',
          text: 'Bei reinen Video-Workouts fehlt oft das soziale Miteinander mit Gleichaltrigen vor Ort, das langfristig an den Sport bindet.',
          simpleText: 'Allein vor dem Handy fehlt die echte Gruppe mit Gleichaltrigen, die einen langfristig motiviert.',
          category: 'contra',
          explanation: 'Im Vergleich zum Verein fehlt bei vielen digitalen Solo-Angeboten die feste soziale Bindung vor Ort.',
          simpleExplanation: 'Nachteil: Allein vor dem Bildschirm fehlt oft das Team-Gefühl.'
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
        },
        {
          id: 'sg6',
          text: 'Sport bietet einen wichtigen Raum für Integration, Inklusion und gegenseitigen Respekt über soziale Herkunft hinweg.',
          simpleText: 'Im Sport lernen Menschen aus verschiedenen Gruppen Respekt und Zusammenhalt.',
          category: 'pro',
          explanation: 'Werte wie Anerkennung, Regelbefolgung und Fair Play stärken den gesellschaftlichen Zusammenhalt.',
          simpleExplanation: 'Positiv! Sport verbindet unterschiedliche Menschen durch Fair Play und Respekt.'
        },
        {
          id: 'sg7',
          text: 'Kommerzialisierung und mediale Vermarktung können dazu führen, dass wirtschaftliche Interessen über Gesundheit der Athleten gestellt werden.',
          simpleText: 'Wenn es nur um Geld, Sponsoren und TV-Quoten geht, leidet manchmal die Gesundheit der Sportler.',
          category: 'contra',
          explanation: 'Schattenseite von Sponsoren- und Mediendruck im modernen Spitzensport (Handout „Spiegelbild der Gesellschaft“).',
          simpleExplanation: 'Risiko: Zu viel Geld- und Mediendruck gefährdet die Gesundheit.'
        },
        {
          id: 'sg8',
          text: 'Individualisierung bedeutet im Sport, dass ausschließlich Mannschaftssportarten wie Fußball oder Handball zukunftsfähig sind.',
          simpleText: 'Individualisierung heißt, dass künftig nur noch Teamsportarten im Verein überleben.',
          category: 'trap',
          explanation: 'FALSCH! Individualisierung meint genau das Gegenteil: selbstbestimmte Einzel- und Freizeitaktivitäten (Joggen, Fitnessstudio, Radfahren) nehmen zu.',
          simpleExplanation: 'Falle! Individualisierung heißt, dass viele lieber flexibel und für sich selbst trainieren.'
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
    },
    {
      id: 'verein_vs_kommerziell_frei',
      topic: 'grundlagen',
      vp: 12,
      shortTab: 'Verein vs. Studio & Frei',
      question: 'Erörtern Sie die Stärken und Grenzen von gemeinnützigen Sportvereinen im Vergleich zu kommerziellen Fitnessstudios und nicht organisiertem Freizeitsport für Jugendliche.',
      simpleQuestion: 'Was spricht für den Sportverein (Pro Verein) – und was spricht für Fitnessstudio oder freien Sport (Studio / Frei)?',
      sideLabels: {
        pro: 'Stärken Verein',
        contra: 'Stärken Studio / Frei',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'vk1',
          text: 'Sportvereine arbeiten gemeinnützig ohne Gewinnabsicht, weshalb Beiträge meist deutlich günstiger sind als kommerzielle Monatsabos.',
          simpleText: 'Vereine wollen keinen Gewinn machen – deshalb sind die Beiträge meist viel günstiger als im Fitnessstudio.',
          category: 'pro',
          explanation: 'Kernmerkmal aus Handout „Struktur des Sports“: Gemeinnützigkeit + Ehrenamt halten die Kosten niedrig.',
          simpleExplanation: 'Großer Vereins-Vorteil: gemeinnützig, ehrenamtlich und günstig!'
        },
        {
          id: 'vk2',
          text: 'Feste Trainingsgruppen mit Gleichaltrigen fördern langfristige soziale Bindung, Teamgeist und Verlässlichkeit.',
          simpleText: 'Im Verein trainiert man fest mit Gleichaltrigen – das schafft Freundschaften und Teamgeist.',
          category: 'pro',
          explanation: 'Handout „Jugend und Sport“: Vereine bieten feste Struktur, soziale Gemeinschaft und Gleichaltrige.',
          simpleExplanation: 'Vereins-Stärke: feste Gruppe, Freunde und Gemeinschaft.'
        },
        {
          id: 'vk3',
          text: 'Über Sportverbände ermöglichen Vereine den Zugang zu offiziellem Ligabetrieb, Meisterschaften und qualifizierter Trainerausbildung.',
          simpleText: 'Nur über Vereine & Verbände kommt man in offizielle Ligen und zu Meisterschaften.',
          category: 'pro',
          explanation: 'Wettkampfsport-Pyramide: Verein → Verbände → bis hin zu Olympischen Spielen (IOC).',
          simpleExplanation: 'Wer richtige Ligen und Wettkämpfe will, braucht den Verein.'
        },
        {
          id: 'vk4',
          text: 'Kommerzielle Fitnessstudios und nicht organisierter Sport bieten maximale zeitliche Flexibilität ohne feste Trainingszeiten.',
          simpleText: 'Im Fitnessstudio oder beim Joggen im Park trainiert man genau dann, wann man selbst Zeit hat.',
          category: 'contra',
          explanation: 'Passt perfekt zum Trend der Individualisierung (Schule, Nachmittagsunterricht, Nebenjob).',
          simpleExplanation: 'Vorteil von Studio & freiem Sport: super flexibel, keine festen Zeiten.'
        },
        {
          id: 'vk5',
          text: 'Fitnessstudios verfügen oft über moderne Geräteparks und hauptberuflich bezahltes Fachpersonal für individuelles Kraft- oder Gesundheitstraining.',
          simpleText: 'Studios haben viele moderne Geräte und bezahlte Trainer für individuelle Pläne.',
          category: 'contra',
          explanation: 'Merkmal kommerzieller Anbieter (Handout 3): ausgebildetes haupt-/nebenberufliches Personal und spezialisierte Ausstattung.',
          simpleExplanation: 'Studio-Plus: moderne Geräte und bezahltes Fachpersonal.'
        },
        {
          id: 'vk6',
          text: 'Nicht organisierter Freizeitsport (Joggen, Bolzplatz, Skatepark) ist kostenlos, spontan und völlig frei von Vereinsregeln oder Verträgen.',
          simpleText: 'Joggen oder Bolzplatz kostet gar nichts und man braucht weder Verein noch Vertrag.',
          category: 'contra',
          explanation: 'Niedrigste Einstiegshürde und größter Freiraum (Handout 3 & 5).',
          simpleExplanation: 'Freier Sport kostet nichts und hat null Verpflichtungen.'
        },
        {
          id: 'vk7',
          text: 'Sportvereine zählen in Deutschland zum kommerziellen Sektor, weil sie Mitgliedsbeiträge erheben.',
          simpleText: 'Sportvereine sind kommerzielle Anbieter, weil man dort einen Mitgliedsbeitrag zahlt.',
          category: 'trap',
          explanation: 'FALSCH! Vereine sind gemeinnützig (keine Gewinnorientierung, überwiegend Ehrenamt) – Beiträge decken nur Kosten.',
          simpleExplanation: 'Falle! Vereine sind gemeinnützig, NICHT kommerziell.'
        },
        {
          id: 'vk8',
          text: 'Der nicht organisierte Freizeitsport wird direkt vom Staat und vom IOC organisiert.',
          simpleText: 'Joggen im Park und Bolzplatz werden vom Staat und dem IOC organisiert.',
          category: 'trap',
          explanation: 'FALSCH! Staatlich sind Schul- und Hochschulsport; das IOC steht an der Spitze der gemeinnützigen Verbände.',
          simpleExplanation: 'Falle! Freizeitsport ist genau deshalb „nicht organisiert“.'
        }
      ],
      fazitQuiz: {
        prompt: 'Wähle das beste abwägende Fazit zum Vergleich von Verein, Studio und freiem Sport:',
        simplePrompt: 'Welches Fazit trifft den Vergleich am besten?',
        options: [
          {
            text: 'Sportvereine bleiben wegen Gemeinschaft, günstigen Beiträgen und Ligabetrieb unverzichtbar, während Studios und freier Sport die nötige Flexibilität im Jugendalltag ergänzen – ideal ist oft eine Kombination.',
            simpleText: 'Vereine sind top für Gemeinschaft, günstige Kosten und Ligen; Studios und freier Sport sind super flexibel. Am besten ergänzen sich beide!',
            correct: true,
            feedback: 'Perfekt! Du zeigst die Stärken aller Bereiche aus Handout 3 & 5 und fällst ein ausgewogenes Urteil.',
            simpleFeedback: 'Klasse abgewogen! Beide Seiten klar benannt und sinnvoll kombiniert.'
          },
          {
            text: 'Da Jugendliche heute kaum noch Zeit haben, werden gemeinnützige Vereine vollständig von kommerziellen Fitnessstudios verdrängt, die ebenfalls gemeinnützig und ehrenamtlich arbeiten.',
            simpleText: 'Weil Jugendliche wenig Zeit haben, verdrängen Fitnessstudios die Vereine komplett – und Studios arbeiten ja auch ehrenamtlich.',
            correct: false,
            feedback: 'Zwei Fehler: Vereine haben weiter große Bedeutung, und Studios sind gewinnorientiert (nicht ehrenamtlich/gemeinnützig)!',
            simpleFeedback: 'Falsch! Studios arbeiten für Gewinn, und Vereine bleiben wichtig.'
          },
          {
            text: 'Nur im Sportverein ist echte körperliche Anstrengung möglich; Joggen im Park oder Training im Fitnessstudio zählen wegen fehlender Wettkampfregeln gar nicht zum Sport.',
            simpleText: 'Nur im Verein macht man echten Sport; Joggen oder Fitnessstudio sind kein Sport.',
            correct: false,
            feedback: 'Falsch! Im weiten Sportverständnis gehören Freizeit-, Fitness- und Gesundheitssport selbstverständlich dazu.',
            simpleFeedback: 'Viel zu eng! Im weiten Sportverständnis gehören Fitness und Joggen klar dazu.'
          }
        ]
      }
    },
    {
      id: 'leistungssport_jugend',
      topic: 'gesellschaft',
      vp: 12,
      shortTab: 'Leistungs- vs. Breitensport',
      question: 'Erörtern Sie Chancen und Risiken einer frühen Ausrichtung auf den Leistungssport im Jugendalter im Vergleich zum Breitensport.',
      simpleQuestion: 'Ist früher Leistungssport für Jugendliche eher eine Chance (Pro) oder eher riskant (Contra)?',
      sideLabels: {
        pro: 'Chancen (Leistungssport)',
        contra: 'Risiken (Leistungssport)',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'ls1',
          text: 'Systematische Talentförderung (Landes-/Bundesebene) ermöglicht Jugendlichen, ihr volles sportliches Potenzial auszuschöpfen.',
          simpleText: 'Gute Förderung im Kader hilft Talenten, sportlich richtig weit zu kommen.',
          category: 'pro',
          explanation: 'Kernziel des Leistungssports aus Handout 5: professionelle Strukturen und optimale Leistungsentwicklung.',
          simpleExplanation: 'Chance: Talente werden gezielt und professionell gefördert.'
        },
        {
          id: 'ls2',
          text: 'Leistungssport schult Disziplin, Zielstrebigkeit, Zeitmanagement und Umgang mit Siegen und Niederlagen – wertvoll für Schule & Beruf.',
          simpleText: 'Man lernt Disziplin, Zeitmanagement und wie man mit Niederlagen umgeht – das hilft auch im Beruf.',
          category: 'pro',
          explanation: 'Starke Wechselwirkung Sport → Alltag/Beruf (Handout 4 „Spiegelbild der Gesellschaft“).',
          simpleExplanation: 'Chance: Wichtige Lebenskompetenzen für Schule und Beruf.'
        },
        {
          id: 'ls3',
          text: 'Professionelle medizinische und trainingswissenschaftliche Betreuung schützt bei guter Steuerung vor Überlastung.',
          simpleText: 'Gute Trainer und Sportärzte achten auf saubere Technik und richtige Belastung.',
          category: 'pro',
          explanation: 'Verbindung zur Sportbiologie und Trainingswissenschaft (Handout 1).',
          simpleExplanation: 'Chance: Profi-Betreuung hilft, gesund zu trainieren.'
        },
        {
          id: 'ls4',
          text: 'Ständiger Erfolgsdruck durch Trainer, Medien, Sponsoren und Zuschauer erhöht das Risiko für Energydrink-Missbrauch oder sogar Doping.',
          simpleText: 'Extremer Druck durch Trainer, Medien und Sponsoren kann zu Energydrinks oder Doping verleiten.',
          category: 'contra',
          explanation: 'Zentrales Risiko aus Handout 4: Kontinuum von Alltagsmitteln bis Doping durch permanenten Leistungsdruck.',
          simpleExplanation: 'Großes Risiko: Hoher Druck erhöht die Doping-Gefahr.'
        },
        {
          id: 'ls5',
          text: 'Hoher Trainingsumfang kann zu körperlicher Überlastung, Verletzungen sowie Zeitkonflikten mit Schule und Freundeskreis führen.',
          simpleText: 'Zu viel Training kann Verletzungen auslösen und lässt kaum Zeit für Schule und Freunde.',
          category: 'contra',
          explanation: 'Im Jugendalter treffen Schulpflicht, Wachstum und soziale Bedürfnisse (SINUS: „Freunde treffen“) aufeinander.',
          simpleExplanation: 'Risiko: Überlastung und zu wenig Zeit für Schule & Freunde.'
        },
        {
          id: 'ls6',
          text: 'Wenn nur noch Platzierungen und äußere Belohnungen zählen, geht die intrinsische Freude an der Bewegung oft verloren.',
          simpleText: 'Wenn nur noch Siege und Pokale zählen, verliert man schnell den Spaß am Sport.',
          category: 'contra',
          explanation: 'Verdrängung intrinsischer Motivation (Spaß & eigener Fortschritt) durch extremen extrinsischen Druck.',
          simpleExplanation: 'Risiko: Zu viel Druck von außen zerstört den inneren Spaß.'
        },
        {
          id: 'ls7',
          text: 'Im Breitensport gibt es grundsätzlich keinerlei Wettkämpfe oder Tabellen.',
          simpleText: 'Im Breitensport darf es niemals Wettkämpfe geben.',
          category: 'trap',
          explanation: 'FALSCH! Laut Handout 5 hat der Breitensport zwei Varianten: wettkampfgebunden (z. B. Kreisliga) und wettkampfungebunden.',
          simpleExplanation: 'Falle! Breitensport gibt es MIT und OHNE Wettkampf.'
        },
        {
          id: 'ls8',
          text: 'Leistungssport ist ausschließlich Erwachsenen vorbehalten; für Jugendliche gibt es nur den Schulsport.',
          simpleText: 'Jugendliche dürfen gar keinen Leistungssport machen – für sie gibt es nur Schulsport.',
          category: 'trap',
          explanation: 'FALSCH! Handout 5 unterscheidet ausdrücklich Leistungs-, Schul- und Breitensport als Bereiche für Jugendliche.',
          simpleExplanation: 'Falle! Leistungssport auf Landes- oder Bundesebene gibt es auch für Jugendliche.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Fazit wägt Leistungssport und Breitensport im Jugendalter am besten ab?',
        simplePrompt: 'Welches Fazit passt am besten?',
        options: [
          {
            text: 'Leistungssport bietet Jugendlichen wertvolle Förderung und Lebenskompetenzen, erfordert aber Schutz vor Erfolgsdruck, Dopingrisiko und Überlastung; für die Mehrheit bleibt der Breitensport die gesündere Basis.',
            simpleText: 'Leistungssport fördert Talente und Disziplin, braucht aber Schutz vor zu viel Druck und Verletzungen. Für die meisten Jugendlichen ist Breitensport die bessere Basis.',
            correct: true,
            feedback: 'Sehr stark! Du verbindest Talentförderung, Doping-Risiko, Motivation und die Rolle des Breitensports.',
            simpleFeedback: 'Perfekt abgewogen! Chancen und Risiken sauber gegenübergestellt.'
          },
          {
            text: 'Jede Jugendliche und jeder Jugendliche sollte möglichst früh reinen Leistungssport betreiben, da der Breitensport keinerlei gesundheitliche oder soziale Effekte bietet.',
            simpleText: 'Alle Jugendlichen sollten Leistungssport machen, weil Breitensport nichts für Gesundheit und Gemeinschaft bringt.',
            correct: false,
            feedback: 'Falsch! Breitensport zielt genau auf Gesundheit, Fitness, Spaß und Gemeinschaft.',
            simpleFeedback: 'Falsch! Breitensport ist super für Gesundheit, Spaß und Gemeinschaft.'
          },
          {
            text: 'Leistungssport sollte für Jugendliche komplett verboten werden, da er immer zwingend zu Doping und zum Abbruch der Schule führt.',
            simpleText: 'Leistungssport muss für Jugendliche verboten werden, weil alle dort dopen und die Schule abbrechen.',
            correct: false,
            feedback: 'Viel zu pauschal – ignoriert professionelle Betreuung, Fair Play und positive Persönlichkeitsentwicklung.',
            simpleFeedback: 'Zu einseitig! Es gibt auch positive Seiten und gute Betreuung.'
          }
        ]
      }
    },
    {
      id: 'schulsport_pflicht',
      topic: 'grundlagen',
      vp: 10,
      shortTab: 'Verbindlicher Schulsport',
      question: 'Erörtern Sie, inwiefern ein verbindlicher Schulsport (inklusive Sport als Abiturfach) bis in die Oberstufe sinnvoll ist.',
      simpleQuestion: 'Sollte Sport in der Schule (auch in der Oberstufe/im Abi) Pflicht bleiben – Pro oder Contra?',
      sideLabels: {
        pro: 'Pro (Sinnvoll)',
        contra: 'Contra (Grenzen)',
        trap: 'Falle / Falsch'
      },
      cards: [
        {
          id: 'ss1',
          text: 'Verbindlicher Schulsport erreicht ALLE Kinder und Jugendlichen unabhängig von Geldbeutel oder Elternhaus und sichert regelmäßige Bewegung.',
          simpleText: 'Pflicht-Schulsport erreicht alle Jugendlichen – egal ob sie im Verein sind oder wie viel Geld die Familie hat.',
          category: 'pro',
          explanation: 'Zentraler Vorteil des staatlich organisierten Sports (Handout 3 & 5): Chancengleichheit für alle.',
          simpleExplanation: 'Starkes Pro: Alle bekommen Bewegung, unabhängig vom Geld.'
        },
        {
          id: 'ss2',
          text: 'Schulsport fördert ganzheitlich motorische, gesundheitliche und soziale Entwicklung sowie Fair Play und Teamfähigkeit.',
          simpleText: 'Schulsport stärkt Körper, Gesundheit, Teamgeist und Fair Play.',
          category: 'pro',
          explanation: 'Direkt aus den Zielen des Schulsports (Handout „Jugend und Sport“).',
          simpleExplanation: 'Pro: Gut für Körper, Gesundheit und Miteinander.'
        },
        {
          id: 'ss3',
          text: 'Als Abiturfach im Praxis-Theorie-Verbund verknüpft Sport praktisches Können mit Sportwissenschaft (z. B. Biologie, Training, Gesellschaft).',
          simpleText: 'Im Sport-Abi verbindet man Sportpraxis sinnvoll mit spannender Theorie.',
          category: 'pro',
          explanation: 'Handout 1 („Was ist Sport?“): Praxis-Theorie-Verbund ab der Einführungsphase.',
          simpleExplanation: 'Pro: Man versteht auch theoretisch, wie Körper, Training und Sport funktionieren.'
        },
        {
          id: 'ss4',
          text: 'Benotung und Leistungsdruck im Schulsport können bei weniger sportlichen Schülerinnen und Schülern die intrinsische Bewegungsfreude hemmen.',
          simpleText: 'Sportnoten und Leistungsdruck können manchen Jugendlichen den Spaß an Bewegung verderben.',
          category: 'contra',
          explanation: 'Spannungsfeld zwischen extrinsischem Notendruck und intrinsischer Motivation (Handout 5).',
          simpleExplanation: 'Contra: Notendruck kann den Spaß an Bewegung nehmen.'
        },
        {
          id: 'ss5',
          text: 'Starr vorgegebene Lehrpläne und knappe Hallenzeiten lassen oft wenig Raum für individuelle Vorlieben (z. B. Trendsportarten oder Fitness).',
          simpleText: 'Feste Lehrpläne lassen oft wenig Platz für Trendsport oder eigene Interessen.',
          category: 'contra',
          explanation: 'Konflikt zwischen staatlicher Struktur und dem gesellschaftlichen Trend zur Individualisierung.',
          simpleExplanation: 'Contra: Wenig Freiraum für eigene Lieblingssportarten.'
        },
        {
          id: 'ss6',
          text: 'Schulsport ersetzt Vereine und privaten Freizeitsport nicht vollständig, weil 2–3 Schulstunden pro Woche für intensive Förderung nicht reichen.',
          simpleText: 'Wenige Schulstunden pro Woche reichen allein nicht für tiefes Training in einer Sportart.',
          category: 'contra',
          explanation: 'Grenze des Schulsports im Vergleich zum Verein oder eigenen Freizeitsport.',
          simpleExplanation: 'Contra: Die Zeit in der Schule ist begrenzt.'
        },
        {
          id: 'ss7',
          text: 'Schulsport gehört in Deutschland zum kommerziellen Sportbereich, da Schulen Eintritt für die Sporthalle verlangen.',
          simpleText: 'Schulsport ist kommerziell, weil Schulen damit Gewinn machen.',
          category: 'trap',
          explanation: 'FALSCH! Schulsport ist (zusammen mit dem Hochschulsport) staatlich organisiert und ohne Gewinnabsicht.',
          simpleExplanation: 'Falle! Schulsport ist staatlich organisiert, nicht kommerziell.'
        },
        {
          id: 'ss8',
          text: 'Im Abiturfach Sport werden ausschließlich sportpraktische Leistungen geprüft; Sportwissenschaft spielt keine Rolle.',
          simpleText: 'Im Sport-Abitur zählt nur die Praxis – Theorie gibt es dort gar nicht.',
          category: 'trap',
          explanation: 'FALSCH! Sport als Abiturfach ist ausdrücklich ein Praxis-Theorie-Verbund.',
          simpleExplanation: 'Falle! Sport-Abi besteht aus Praxis UND Theorie.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Fazit bewertet den verbindlichen Schulsport am differenziertesten?',
        simplePrompt: 'Welches Fazit trifft es am besten?',
        options: [
          {
            text: 'Verbindlicher Schulsport bleibt unverzichtbar, weil er alle Jugendlichen erreicht und Gesundheit sowie Sozialverhalten fördert; damit die Freude bleibt, sollte er neben Bewertung auch Freiräume und faire Spielformen bieten.',
            simpleText: 'Pflicht-Schulsport ist sehr wichtig, weil er alle erreicht und Gesundheit sowie Teamgeist stärkt – mit genug Spaß und fairen Regeln bleibt auch die Motivation hoch.',
            correct: true,
            feedback: 'Ausgezeichnet! Du verbindest Chancengleichheit, Motivation und den Praxis-Theorie-Verbund.',
            simpleFeedback: 'Top! Beide Seiten berücksichtigt und klug geurteilt.'
          },
          {
            text: 'Schulsport sollte komplett abgeschafft werden, weil soziale Medien und Fitnessstudios alle Jugendlichen automatisch und kostenlos zu ausreichender Bewegung motivieren.',
            simpleText: 'Schulsport ist unnötig, weil Fitnessstudios und Social Media schon alle Jugendlichen kostenlos fit halten.',
            correct: false,
            feedback: 'Falsch! Studios sind kostenpflichtig/kommerziell, und Videos ersetzen weder Gemeinschaft noch verbindliche Förderung für alle.',
            simpleFeedback: 'Falsch! Studios kosten Geld, und Schulsport erreicht alle.'
          },
          {
            text: 'Schulsport ist nur für angehende Olympiateilnehmer gedacht und verfolgt keine gesundheitlichen oder sozialen Ziele.',
            simpleText: 'Schulsport ist nur für Olympia-Talente da, nicht für Gesundheit oder Teamgeist.',
            correct: false,
            feedback: 'Falsch! Gerade Schulsport fördert die motorische, gesundheitliche und soziale Entwicklung aller.',
            simpleFeedback: 'Falsch! Das ist Leistungssport, nicht Schulsport.'
          }
        ]
      }
    },
    {
      id: 'kopfball_jugend',
      part: 'teil2',
      topic: 'verletzungen',
      vp: 12,
      shortTab: 'Kopfbälle im Jugendfußball',
      question: 'Sollten Kopfbälle im Kinder- und frühen Jugendfußball stark eingeschränkt werden? Erörtere Risiken, Studienlage und Maßnahmen von UEFA & DFB.',
      simpleQuestion: 'Kopfbälle bei Kindern im Fußball einschränken – was spricht dafür, was für gezieltes Üben?',
      sideLabels: {
        pro: 'Risiken / Einschränken',
        contra: 'Gezielt schützen & schulen',
        trap: 'Typische Klausur-Falle'
      },
      cards: [
        {
          id: 'kb1',
          text: 'Wiederholte Kopfballstöße können durch Gehirnerschütterungen Mikroverletzungen am Nervengewebe begünstigen.',
          simpleText: 'Viele Stöße gegen den Kopf können winzige Schäden an Nerven verursachen.',
          category: 'pro',
          explanation: 'Wichtiges Risiko-Argument (Handout 10): Wiederholte Stöße belasten durch Erschütterungen das Nervengewebe.',
          simpleExplanation: 'Risiko-Argument! Viele Stöße können dem Nervengewebe schaden.'
        },
        {
          id: 'kb2',
          text: 'Kinder sind durch noch nicht voll ausgereifte Knochen und schwächere Nackenmuskulatur besonders gefährdet.',
          simpleText: 'Kinderknochen sind noch nicht ganz fest und die Nackenmuskeln noch schwach.',
          category: 'pro',
          explanation: 'Anatomischer Grund für besonderen Schutz im Kinder- und frühen Jugendalter.',
          simpleExplanation: 'Risiko-Argument! Kinder sind anatomisch noch empfindlicher als Erwachsene.'
        },
        {
          id: 'kb3',
          text: 'Kurzfristig sind vorübergehende kognitive Einbußen und Erregungsleitungsstörungen belegt (meist nach 24 h reversibel).',
          simpleText: 'Kurz nach Kopfbällen kann das Denken kurz gestört sein (meist nach 24 Stunden weg).',
          category: 'pro',
          explanation: 'Empirischer Befund aus dem Handout zur Studienlage (kurzfristige Folgen belegt, meist innerhalb 24 h rückläufig).',
          simpleExplanation: 'Risiko-Argument! Kurzfristige Störungen nach Stößen sind wissenschaftlich belegt.'
        },
        {
          id: 'kb4',
          text: 'UEFA & DFB empfehlen altersgerechte Ballgrößen, reduzierten Balldruck und gezielte Kräftigung der Nackenmuskulatur.',
          simpleText: 'UEFA & DFB raten zu kleineren, weicheren Bällen und Nacken-Training.',
          category: 'contra',
          explanation: 'Konstruktive Schutzmaßnahme: Belastung reduzieren und Nacken aktiv stärken, während Kopfballanzahl minimiert wird.',
          simpleExplanation: 'Schutz & Schulung! Passende Bälle und starke Nackenmuskeln senken das Risiko.'
        },
        {
          id: 'kb5',
          text: 'Im Kindertraining empfiehlt der DFB Luftballons zur angstfreien Technikschulung ohne harten Aufprall.',
          simpleText: 'Für Kinder empfiehlt der DFB Luftballons zum sicheren Üben ohne Angst.',
          category: 'contra',
          explanation: 'Praxistipp des DFB: Saubere Bewegungstechnik früh ohne Verletzungsrisiko vermitteln.',
          simpleExplanation: 'Schutz & Schulung! Mit Luftballons lernt man Technik komplett risikofrei.'
        },
        {
          id: 'kb6',
          text: '„Die Studienlage beweist bereits eindeutig, dass Kopfbälle im Jugendalter keinerlei Langzeitfolgen haben.“',
          simpleText: '„Studien beweisen sicher, dass Kopfbälle überhaupt keine Spätfolgen haben.“',
          category: 'trap',
          explanation: 'Klausur-Falle! Laut Handout sind Langzeitfolgen bislang UNZUREICHEND erforscht – genau deshalb greift das Vorsorgeprinzip.',
          simpleExplanation: 'Falle! Ob es Langzeitfolgen gibt, ist bisher noch NICHT genau genug erforscht.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Fazit fasst Risiken, Studienlage und Verbandsempfehlungen optimal zusammen?',
        simplePrompt: 'Welches Fazit passt am besten zu den Fakten von UEFA & DFB?',
        options: [
          {
            text: 'Altersgerechte Schutzregeln (leichter Ball, Luftballons im Kindertraining, Nackenkräftigung) verbinden sichere Entwicklung mit Techniklernen.',
            simpleText: 'Kleinere Bälle, wenig Kopfbälle, Luftballons und Nackentraining schützen Kinder optimal.',
            correct: true,
            feedback: 'Perfekt abgewogen! Risiko ernst nehmen (unzureichende Langzeitstudien) + konkrete UEFA/DFB-Schutzmaßnahmen nutzen.',
            simpleFeedback: 'Volltreffer! Weniger Belastung, passende Bälle und Luftballons im Kindertraining.'
          },
          {
            text: 'Ein sofortiges lebenslanges Verbot aller Kopfbälle in jedem Alter ist nötig, da Langzeitschäden bereits für einzelne Bälle sicher bewiesen sind.',
            simpleText: 'Kopfbälle sollten komplett in jedem Alter verboten werden, weil Langzeitfolgen feststehen.',
            correct: false,
            feedback: 'Zu extrem und sachlich ungenau: Langzeitfolgen sind noch unzureichend erforscht; empfohlen wird Minimierung im Kinder-/Jugendalter.',
            simpleFeedback: 'Nicht ganz: Die Langzeitfolgen sind noch gar nicht sicher erforscht.'
          },
          {
            text: 'Besondere Schutzmaßnahmen bei Kindern sind überflüssig, weil Nackenmuskulatur und Schädelknochen schon im Grundschulalter voll belastbar bleiben.',
            simpleText: 'Kinder brauchen keine Extra-Regeln, weil Knochen und Nacken bei ihnen schon stark genug sind.',
            correct: false,
            feedback: 'Falsch! Gerade Kinder sind wegen noch nicht ausgereifter Knochen und schwächerer Nackenmuskeln besonders gefährdet.',
            simpleFeedback: 'Falsch! Kinder sind wegen weicherer Knochen und schwachem Nacken besonders gefährdet.'
          }
        ]
      }
    },
    {
      id: 'faszienrolle_praevention',
      part: 'teil2',
      topic: 'anatomie',
      vp: 10,
      shortTab: 'Faszienrolle & Prävention',
      question: 'Kann die Faszienrolle allein ein vielseitiges Aufwärmen und Verletzungsprävention ersetzen? Diskutiere Nutzen, Risiken und wirksame Schutzmaßnahmen.',
      simpleQuestion: 'Reicht eine Faszienrolle vor dem Sport, oder braucht man Aufwärmen und richtiges Training?',
      sideLabels: {
        pro: 'Sinnvolle Ergänzung',
        contra: 'Kein Ersatz / Risiken',
        trap: 'Mythos / Falle'
      },
      cards: [
        {
          id: 'fr1',
          text: 'Faszienrollen kann die Beweglichkeit kurzfristig verbessern und das vielseitige Training sinnvoll ergänzen.',
          simpleText: 'Die Faszienrolle kann kurzzeitig beweglicher machen – als Extra zum Training.',
          category: 'pro',
          explanation: 'Belegter Nutzen aus Handout 7: kurzfristige Beweglichkeitsverbesserung als ergänzende Maßnahme.',
          simpleExplanation: 'Ergänzung! Sie lockert kurzfristig als Zusatz zum normalen Training.'
        },
        {
          id: 'fr2',
          text: 'Faszien umhüllen Muskeln, ermöglichen das Gleiten zwischen Gewebeschichten und enthalten viele Sinnesrezeptoren.',
          simpleText: 'Faszien schützen Muskeln, lassen Schichten gleiten und melden Reize über Rezeptoren.',
          category: 'pro',
          explanation: 'Aufbau & Funktion (Handout 7): Durch Kollagen, Elastin und Rezeptoren unterstützen Faszien Form, Halt und Wahrnehmung.',
          simpleExplanation: 'Ergänzung! Faszien haben Sinnesrezeptoren und helfen beim Gleiten.'
        },
        {
          id: 'fr3',
          text: 'Die Faszienrolle ist kein Ersatz für vielseitiges Aufwärmen, konditionelles Training und Balancegeräte für die Koordination.',
          simpleText: 'Die Rolle ersetzt niemals echtes Aufwärmen, Kondition oder Gleichgewichtstraining.',
          category: 'contra',
          explanation: 'Prävention (Handout 7 & 10): Eigenes Verhalten und fehlende Fähigkeiten sind 48,0 % der Ursachen – nur Training & Aufwärmen schützen umfassend.',
          simpleExplanation: 'Kein Ersatz! Aufwärmen, Kraft und Koordination bleiben unverzichtbar.'
        },
        {
          id: 'fr4',
          text: 'Die Wirkung ist individuell verschieden, und zu starker Druck kann Schmerzen sowie Gewebereizungen auslösen.',
          simpleText: 'Die Rolle wirkt bei jedem anders – zu fester Druck kann Schmerzen und Reizungen machen.',
          category: 'contra',
          explanation: 'Wichtige Risiko-Einschränkung aus Handout 7: Dosierung beachten und nicht mit Gewalt rollen.',
          simpleExplanation: 'Risiko! Zu viel Druck reizt das Gewebe.'
        },
        {
          id: 'fr5',
          text: '„Faszienrollen löst wissenschaftlich gesichert Verklebungen, weshalb man kräftig über verletzte Stellen rollen sollte.“',
          simpleText: '„Die Rolle löst sicher alle Verklebungen – auch bei Schmerzen soll man fest draufdrücken.“',
          category: 'trap',
          explanation: 'Doppelte Falle! „Verklebungen lösen“ ist wissenschaftlich nicht ausreichend gesichert, und man darf NIE über verletzte/stark schmerzende Stellen rollen.',
          simpleExplanation: 'Falle! „Verklebungen lösen“ ist nicht bewiesen – und nie über Verletzungen rollen!'
        },
        {
          id: 'fr6',
          text: '„Fast die Hälfte aller Sportverletzungen passiert nur durch fiese Gegenspieler – eigenes Training hilft da kaum.“',
          simpleText: '„Die meisten Verletzungen passieren durch andere Spieler, Training hilft kaum.“',
          category: 'trap',
          explanation: 'Statistik-Falle (Handout 10): Fehlverhalten anderer = 13,3 %, aber eigenes Verhalten & fehlende Fähigkeiten = 48,0 %!',
          simpleExplanation: 'Falle! 48,0 % liegen am eigenen Verhalten/Fähigkeiten – andere sind nur 13,3 %.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Fazit trifft die Bewertung von Faszienrolle und Verletzungsprävention genau?',
        simplePrompt: 'Welcher Schlusssatz stimmt laut den Handouts?',
        options: [
          {
            text: 'Die Faszienrolle kann Beweglichkeit kurzfristig fördern, ersetzt aber niemals Aufwärmen, Kondition und Koordination.',
            simpleText: 'Die Rolle kann kurz lockern, ersetzt aber niemals echtes Aufwärmen und gutes Training.',
            correct: true,
            feedback: 'Exakt auf den Punkt: sinnvolle Ergänzung mit klaren Grenzen, während Aufwärmen & vielseitiges Training die Basis bleiben.',
            simpleFeedback: 'Richtig! Ergänzung ja, Ersatz für Aufwärmen und Training nein.'
          },
          {
            text: 'Regelmäßiges Faszienrollen ersetzt komplettes Aufwärmen und Gleichgewichtstraining, weil alle Verklebungen sicher gelöst werden.',
            simpleText: 'Wenn man regelmäßig die Faszienrolle nutzt, spart man sich das Aufwärmen vor dem Sport.',
            correct: false,
            feedback: 'Gleich zwei Irrtümer: Verklebungslösung ist nicht gesichert, und die Rolle ersetzt kein Aufwärmen.',
            simpleFeedback: 'Falsch! Ohne Aufwärmen und Training drohen erst recht Verletzungen.'
          },
          {
            text: 'Je stärker und schmerzhafter man direkt über gereizte Stellen rollt, desto wirksamer beugt die Rolle jeder Sportverletzung vor.',
            simpleText: 'Besonders feste über stark schmerzende Stellen zu rollen schützt am besten vor Unfällen.',
            correct: false,
            feedback: 'Gefährlicher Fehler! Nie mit Gewalt über verletzte oder stark schmerzende Stellen rollen – das verstärkt Reizungen.',
            simpleFeedback: 'Falsch! Starkes Drücken über Schmerzstellen reizt das Gewebe noch mehr.'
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
    },
    {
      id: 'sm9',
      topic: 'grundlagen',
      badge: 'Begriffs-Falle · Wortherkunft',
      title: '„disportare“ als militärische Pflicht oder Arbeit gedeutet',
      snippet: '„Das Wort Sport kommt vom lateinischen disportare und bedeutet körperliche Abhärtung für Beruf und Militär.“',
      question: 'Was ist an dieser Wortherkunft falsch?',
      simpleQuestion: 'Was bedeutet „disportare“ wirklich?',
      options: [
        { text: '„disportare“ bedeutet „sich zerstreuen / sich vergnügen“ und betont Freude und Freiwilligkeit.', correct: true },
        { text: '„disportare“ stammt aus dem Altgriechischen und bezeichnet die olympische Siegerehrung.', correct: false },
        { text: '„disportare“ meint ausschließlich das Tragen schwerer Lasten in mittelalterlichen Handwerksbetrieben.', correct: false }
      ],
      takeaway: 'Lat. „disportare“ = sich zerstreuen / vergnügen (über das Englische im 19. Jh. ins Deutsche gelangt).',
      simpleTakeaway: '„disportare“ heißt „sich zerstreuen / vergnügen“ – nicht Pflicht oder harte Arbeit!'
    },
    {
      id: 'sm10',
      topic: 'gesellschaft',
      badge: 'Breitensport-Falle · Wettkampf',
      title: 'Breitensport grundsätzlich als „wettkampffrei“ beschrieben',
      snippet: '„Wer in einer Kreisliga-Mannschaft am Wochenende Punktspiele bestreitet, betreibt automatisch Leistungssport und keinen Breitensport.“',
      question: 'Welcher Unterschied aus dem Handout „Jugend und Sport“ wurde übersehen?',
      simpleQuestion: 'Kann es im Breitensport auch Wettkämpfe geben?',
      options: [
        { text: 'Breitensport hat zwei Varianten: wettkampfgebunden (z. B. Kreisliga als Hobby) und wettkampfungebunden.', correct: true },
        { text: 'Sobald ein Schiedsrichter auf dem Feld steht, zählt jedes Spiel automatisch zum olympischen Leistungssport.', correct: false },
        { text: 'Wettkämpfe existieren in Deutschland ausschließlich im staatlichen Schulsport und bei „Jugend trainiert für Olympia“.', correct: false }
      ],
      takeaway: 'Breitensport = Gesundheit, Spaß & Gemeinschaft – existiert MIT Wettkampf (Hobby-Liga) UND OHNE Wettkampf (Joggen, Yoga).',
      simpleTakeaway: 'Breitensport gibt es MIT Wettkampf (Hobby-Liga) und OHNE Wettkampf (Joggen).'
    },
    {
      id: 'sm11',
      topic: 'grundlagen',
      badge: 'Schulsport-Falle · Abiturfach',
      title: 'Sport-Abitur auf reine Praxis reduziert',
      snippet: '„Im Abiturfach Sport zählen nur praktische Bestzeiten und Spielnoten; Sportwissenschaft spielt keine Rolle.“',
      question: 'Warum stimmt das nicht?',
      simpleQuestion: 'Woraus besteht das Abiturfach Sport wirklich?',
      options: [
        { text: 'Sport als Abiturfach (ab der Einführungsphase) ist ein Praxis-Theorie-Verbund mit praktischer und theoretischer Prüfung.', correct: true },
        { text: 'Im Sport-Abitur wird ausschließlich eine mündliche Prüfung über die Olympischen Spiele der Antike abgelegt.', correct: false },
        { text: 'Sport kann in der Oberstufe grundsätzlich nur als unverbindliche Nachmittags-AG ohne Bewertung gewählt werden.', correct: false }
      ],
      takeaway: 'Merksatz (Handout 1): Sport als Abiturfach = Praxis-Theorie-Verbund (praktische Fertigkeiten + Sportwissenschaft).',
      simpleTakeaway: 'Sport-Abi = Praxis UND Theorie zusammen (Praxis-Theorie-Verbund)!'
    },
    {
      id: 'sm12',
      topic: 'gesellschaft',
      badge: 'Gesellschafts-Falle · Leistungsdruck',
      title: 'Doping-Risiko nur bei Profis gesehen',
      snippet: '„Leistungsdruck durch Medien oder Trainer und der Griff zu leistungssteigernden Mitteln betreffen ausschließlich olympische Profisportler.“',
      question: 'Was zeigt das Handout „Spiegelbild der Gesellschaft“ stattdessen?',
      simpleQuestion: 'Wen betrifft das Risiko von Leistungsdruck und Hilfsmitteln?',
      options: [
        { text: 'Erfolgsdruck erzeugt ein Kontinuum von Alltagsmitteln (Kaffee, Energydrinks) bis hin zu Doping – auch im Jugend- und Freizeitbereich.', correct: true },
        { text: 'Energydrinks und Koffein gelten im Schulsport als verpflichtende Ergänzung der Trainingswissenschaft.', correct: false },
        { text: 'Durch Digitalisierung und Smartwatches ist der Leistungsdruck im gesamten modernen Sport vollständig verschwunden.', correct: false }
      ],
      takeaway: 'Handout 4: Leistungsdruck wirkt über Trainer, Medien, Sponsoren und Zuschauer – vom Alltagsmittel (Kaffee/Energydrinks) bis Doping.',
      simpleTakeaway: 'Zu viel Druck führt oft schon im Alltag zu Energydrinks/Kaffee – und im Extremfall zu Doping.'
    },
    {
      id: 'sm13',
      topic: 'grundlagen',
      badge: 'Themenfeld-Falle · Bio vs. Training',
      title: 'Sportbiologie und Trainingswissenschaft verwechselt',
      snippet: '„Wie man einen Trainingsplan für Ausdauer und Kraft aufbaut, gehört zur Sportbiologie.“',
      question: 'Wie grenzt man die beiden Themenfelder der Sportwissenschaft sauber ab?',
      simpleQuestion: 'Was gehört zur Sportbiologie und was zur Trainingswissenschaft?',
      options: [
        { text: 'Sportbiologie untersucht Körperbau, Organe & Verletzungsprophylaxe; Trainingswissenschaft untersucht Trainingsplanung, Belastung & Fähigkeiten.', correct: true },
        { text: 'Sportbiologie beschäftigt sich ausschließlich mit Mannschaftspsychologie, während Trainingswissenschaft die Fußball-WM vermarktet.', correct: false },
        { text: 'Trainingswissenschaft analysiert nur die Geschichte des Sports im 19. Jahrhundert in England.', correct: false }
      ],
      takeaway: 'Sportbiologie = Körper (Herz-Kreislauf, Atmung, Muskeln, Skelett). Trainingswissenschaft = Trainingsplanung, Belastungsmerkmale, Ausdauer/Kraft/Schnelligkeit/Koordination.',
      simpleTakeaway: 'Biologie = Körper & Organe. Trainingswissenschaft = Trainingsplan, Kraft, Ausdauer & Belastung.'
    },
    {
      id: 'sm14',
      topic: 'gesellschaft',
      badge: 'Trend-Falle · Individualisierung',
      title: 'Individualisierung mit dem „Ende der Vereine“ gleichgesetzt',
      snippet: '„Weil Jugendliche heute individuell joggen oder ins Fitnessstudio gehen, haben traditionelle Sportvereine keine Bedeutung mehr.“',
      question: 'Welche Aussage aus dem Handout „Jugend und Sport“ widerspricht dem direkt?',
      simpleQuestion: 'Stimmt es, dass Sportvereine heute unwichtig sind?',
      options: [
        { text: 'Traditionelle Sportvereine haben auch heute große Bedeutung durch feste Struktur, Gemeinschaft und Gleichaltrige.', correct: true },
        { text: 'Sportvereine wurden gesetzlich verpflichtet, ihr gesamtes Training auf reine TikTok-Videos umzustellen.', correct: false },
        { text: 'Nicht organisierter Sport ist in Deutschland nur für Erwachsene über 30 Jahren erlaubt.', correct: false }
      ],
      takeaway: 'Wichtig für Erörterungen: Freier Sport & digitale Angebote wachsen zwar stark, aber Vereine behalten große Bedeutung!',
      simpleTakeaway: 'Nein! Vereine bleiben sehr wichtig wegen der festen Struktur und Gemeinschaft.'
    },
    {
      id: 'sm15',
      topic: 'grundlagen',
      badge: 'Themenfeld-Falle · Bewegungswissenschaft',
      title: 'Bewegungswissenschaft mit Psychologie/Ökonomie verwechselt',
      snippet: '„Die Bewegungswissenschaft erforscht vor allem Sponsorenverträge, Zuschauerverhalten und Teamkonflikte.“',
      question: 'Womit beschäftigt sich die Bewegungswissenschaft wirklich?',
      simpleQuestion: 'Was untersucht die Bewegungswissenschaft?',
      options: [
        { text: 'Analyse von Bewegungsabläufen und Techniken, Messverfahren sowie Bewegungslernen.', correct: true },
        { text: 'Verwaltung staatlicher Sporthallen und die Organisation von Bundesjugendspielen.', correct: false },
        { text: 'Herstellung von Energydrinks und Vermarktung von Wearables im Profisport.', correct: false }
      ],
      takeaway: 'Bewegungswissenschaft = Technik, Bewegungsabläufe, Messverfahren & Lernen. Teamdynamik, Motive & Vermarktung = Soziale, psychologische & ökonomische Grundlagen.',
      simpleTakeaway: 'Bewegungswissenschaft = Technik & Bewegungsabläufe! Team & Geld = Soz./Psych./Ökon. Grundlagen.'
    },
    {
      id: 'sm16',
      part: 'teil2',
      topic: 'anatomie',
      badge: 'Anatomie-Falle · Muskelantagonismus',
      title: 'Behaupten, ein Muskel strecke sich selbst aktiv',
      snippet: '„Nach dem Anspannen streckt sich der Bizeps durch eigene Muskelkraft einfach selbst wieder in die Ausgangslage zurück.“',
      question: 'Was stimmt am Gegenspielerprinzip (Muskelantagonismus) wirklich?',
      simpleQuestion: 'Warum kann ein Muskel sich nicht ganz allein wieder strecken?',
      options: [
        { text: 'Ein Muskel kann sich nur aktiv zusammenziehen, aber nie selbständig wieder strecken.', correct: true },
        { text: 'Agonist und Antagonist ziehen immer gleichzeitig gleich stark, um Knochen fest zu halten.', correct: false },
        { text: 'Ein Muskel streckt sich beim Entspannen durch eigenen Innendruck ohne Gegenspieler zurück.', correct: false }
      ],
      takeaway: 'Gegenspielerprinzip: 2 Muskeln arbeiten gegeneinander. Agonist = Spieler (zieht zusammen), Antagonist = Gegenspieler (lässt Bewegung zu + führt Gegenbewegung aus).',
      simpleTakeaway: 'Muskeln können NUR ziehen (kontrahieren), nie schieben – deshalb braucht es Spieler & Gegenspieler!'
    },
    {
      id: 'sm17',
      part: 'teil2',
      topic: 'anatomie',
      badge: 'Gelenk-Falle · Knorpel & Sehnen',
      title: 'Durchbluteten Knorpel oder Bänder beim aktiven BA nennen',
      snippet: '„Der Gelenkknorpel wird direkt von vielen Blutkapillaren versorgt, und Bänder gehören zum aktiven Bewegungsapparat.“',
      question: 'Wie wird der Gelenkknorpel in Wirklichkeit versorgt?',
      simpleQuestion: 'Wie bekommt der Knorpel im Gelenk seine Nährstoffe?',
      options: [
        { text: 'Knorpel ist gefäßlos und wird durch Gelenkflüssigkeit aus der inneren Kapselschicht ernährt.', correct: true },
        { text: 'Gelenkknorpel wird direkt durch dichte Blutgefäße im Knochen sowie über feste Sehnen ernährt.', correct: false },
        { text: 'Bänder zählen zum aktiven Bewegungsapparat und pumpen aktiv Blut in den gefäßreichen Knorpel.', correct: false }
      ],
      takeaway: 'Knorpel ist gefäßlos & nicht durchblutet! Die innere Gelenkkapsel sondert Gelenkflüssigkeit ab (Schmierung + Ernährung). Bänder = passiver BA, Sehnen = aktiver BA!',
      simpleTakeaway: 'Knorpel hat KEINE Blutgefäße – die Gelenkflüssigkeit (aus der Kapsel) ernährt ihn!'
    },
    {
      id: 'sm18',
      part: 'teil2',
      topic: 'anatomie',
      badge: 'Kontraktions-Falle · Exzentrisch',
      title: 'Exzentrische Arbeit mit passiver Entspannung verwechseln',
      snippet: '„Beim langsamen Absenken einer Kugel schaltet der Muskel ab und arbeitet gar nicht mehr aktiv.“',
      question: 'Was passiert bei exzentrischer Muskelarbeit tatsächlich?',
      simpleQuestion: 'Was macht der Muskel, wenn er exzentrisch arbeitet?',
      options: [
        { text: 'Der Muskel bleibt aktiv unter Spannung, wird länger und bremst eine Bewegung kontrolliert.', correct: true },
        { text: 'Der Muskel schaltet komplett ab, entspannt sich passiv und speichert gar keine Zugspannung.', correct: false },
        { text: 'Ansatz und Ursprung nähern sich unter Verkürzung an, sodass der Gelenkwinkel konstant bleibt.', correct: false }
      ],
      takeaway: 'Exzentrisch = dynamisch-NACHGEBEND unter aktiver Spannung (Bremse beim Absenken / Ausholen beim Sprungwurf). Konzentrisch = verkürzen; isometrisch = Länge gleich.',
      simpleTakeaway: 'Exzentrisch = aktiv bremsen, während der Muskel länger wird (nicht einfach abschalten!).'
    },
    {
      id: 'sm19',
      part: 'teil2',
      topic: 'kreislauf',
      badge: 'Kreislauf-Falle · Blutgefäße',
      title: '„Arterien führen immer sauerstoffreiches Blut“',
      snippet: '„Aus der rechten Herzhälfte fließt sauerstoffreiches Blut durch die Lungenarterie zur Lunge.“',
      question: 'Welche Regel unterscheidet Arterien und Venen wirklich korrekt?',
      simpleQuestion: 'Was definiert eine Arterie und was eine Vene?',
      options: [
        { text: 'Arterien führen vom Herzen weg; die Lungenarterie leitet daher sauerstoffarmes Blut zur Lunge.', correct: true },
        { text: 'Arterien führen ausschließlich sauerstoffreiches Blut, während Venen nur im Körperkreislauf vorkommen.', correct: false },
        { text: 'Venen führen grundsätzlich vom Herzen weg in die Muskulatur und versorgen diese mit frischem Sauerstoff.', correct: false }
      ],
      takeaway: 'Merke: Arterien = VOM Herzen weg, Venen = ZUM Herzen hin! Im Lungenkreislauf führt die Lungenarterie sauerstoffarmes Blut zur Lunge; Lungenvenen bringen O₂-reiches Blut zurück.',
      simpleTakeaway: 'Arterie = weg vom Herzen, Vene = hin zum Herzen (egal ob viel oder wenig O₂!).'
    },
    {
      id: 'sm20',
      part: 'teil2',
      topic: 'kreislauf',
      badge: 'Herz-Falle · Systole vs. Diastole',
      title: 'Anspannungs- und Entspannungsphase des Herzens vertauscht',
      snippet: '„In der Diastole zieht sich das Herz kräftig zusammen und pumpt das Blut in den Körperkreislauf.“',
      question: 'Wie arbeiten Systole und Diastole der Druck-Saug-Pumpe zusammen?',
      simpleQuestion: 'Was ist Systole und was ist Diastole?',
      options: [
        { text: 'Systole bedeutet Anspannung mit Blutauswurf, Diastole Entspannung mit Füllung des Herzens.', correct: true },
        { text: 'In der Systole erschlafft das Herz zur Füllung, in der Diastole pumpt es Blut in die Gefäße.', correct: false },
        { text: 'Systole beschreibt nur den Lungenkreislauf, Diastole dagegen ausschließlich den Körperkreislauf.', correct: false }
      ],
      takeaway: 'Eselsbrücke: „S“ wie „Schieben / Spannung“ → Systole (Anspannungsphase, Blut wird ausgepumpt). Diastole = Entspannungsphase (Herz füllt sich).',
      simpleTakeaway: 'Systole = anspannen & rauspumpen. Diastole = entspannen & vollaufen lassen!'
    },
    {
      id: 'sm21',
      part: 'teil2',
      topic: 'verletzungen',
      badge: 'Verletzungs-Falle · Gelenkschäden',
      title: 'Verstauchung (Distorsion) und Verrenkung (Luxation) gleichsetzen',
      snippet: '„Wenn der Gelenkkopf beim Unfall aus der Pfanne gedrückt wird und ausgekugelt bleibt, spricht man von einer Distorsion.“',
      question: 'Woran unterscheidest du Distorsion und Luxation sicher?',
      simpleQuestion: 'Was ist der Unterschied zwischen Verstauchung und Verrenkung?',
      options: [
        { text: 'Bei einer Distorsion springt der Gelenkkopf zurück; bei einer Luxation bleibt er ausgerenkt.', correct: true },
        { text: 'Bei einer Distorsion brechen stets die Gelenkpfanne und der Knochen, bei Luxation nur die Haut.', correct: false },
        { text: 'Eine Luxation heilt durch schnelles Zurückspringen allein, während Distorsion immer unbeweglich macht.', correct: false }
      ],
      takeaway: 'Distorsion (Verstauchung) = Kopf springt raus & ZURÜCK (Kapsel/Band überdehnt). Luxation (Verrenkung) = Kopf bleibt DRAUSSEN → keine Verbindung, Fehlstellung, unbeweglich.',
      simpleTakeaway: 'Verstauchung = springt wieder rein. Verrenkung = bleibt ausgekugelt & blockiert!'
    },
    {
      id: 'sm22',
      part: 'teil2',
      topic: 'verletzungen',
      badge: 'Präventions-Falle · Unfallursachen',
      title: 'Fremde Spieler oder Pech für Hauptursache halten',
      snippet: '„Fast alle Sportverletzungen entstehen durch Fouls anderer Sportler (über 50 %) – eigenes Training hat kaum Einfluss.“',
      question: 'Was zeigt die Ursachenstatistik im Handout Prävention wirklich?',
      simpleQuestion: 'Was ist mit Abstand der größte Grund für Sportverletzungen?',
      options: [
        { text: 'Eigenes Verhalten und fehlende Fähigkeiten machen mit 48,0 % die Hauptursache aus.', correct: true },
        { text: 'Fehlverhalten anderer Sportler liegt mit fast 60 % klar vor allen anderen Unfallgründen.', correct: false },
        { text: 'Wetterbedingungen und fehlerhafte Sportgeräte verursachen über drei Viertel aller Unfälle.', correct: false }
      ],
      takeaway: 'Genaue Zahlen (Handout 10): Eigenes Verhalten & fehlende Fähigkeiten 48,0 % · Wettkampf 19,8 % · Fehlverhalten anderer 13,3 % · äußere Umstände 11,6 % · weitere 7,3 %.',
      simpleTakeaway: 'Fast die Hälfte (48,0 %) liegt an uns selbst! Gegner sind nur 13,3 %.'
    },
    {
      id: 'sm23',
      part: 'teil2',
      topic: 'anatomie',
      badge: 'Faszien-Falle · Rolle & Aufwärmen',
      title: 'Faszienrolle als Wundermittel & Aufwärm-Ersatz darstellen',
      snippet: '„Faszienrollen löst wissenschaftlich bewiesen alle Verklebungen, ersetzt das Aufwärmen und hilft besonders stark bei Schmerzen.“',
      question: 'Welche Einschätzung zur Faszienrolle entspricht den Fakten im Handout?',
      simpleQuestion: 'Was stimmt bei der Faszienrolle wirklich?',
      options: [
        { text: 'Das Lösen von Verklebungen ist nicht gesichert; über verletzte Stellen darf man nicht rollen.', correct: true },
        { text: 'Kräftiges Rollen direkt über akute Schmerzstellen ersetzt das Aufwärmen fast vollständig.', correct: false },
        { text: 'Jede Anwendung löst nachweislich alle Verklebungen und wirkt bei allen Menschen identisch gut.', correct: false }
      ],
      takeaway: 'Handout 7: Kurzfristig beweglicher ja, aber Wirkung individuell, „Verklebungen lösen“ nicht gesichert, nie mit Gewalt über verletzte Stellen rollen, KEIN Aufwärm-Ersatz!',
      simpleTakeaway: 'Kein Aufwärm-Ersatz! „Verklebungen lösen“ ist nicht bewiesen – und nie über Verletzungen rollen.'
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
    },
    {
      id: 'sq23',
      topic: 'grundlagen',
      category: 'Was ist Sport?',
      question: 'Warum zählen körperlich anstrengende Tätigkeiten wie Ziegeltragen oder Zähneputzen NICHT als Sport?',
      simpleQuestion: 'Warum sind Zähneputzen oder schwere Arbeit auf dem Bau kein Sport?',
      options: [
        'Weil es zweckgebundene Alltags- und Berufsbewegungen sind',
        'Weil sie ohne Mitgliedschaft in einem Sportverein stattfinden',
        'Weil dabei kein elektronisches Tracking der Herzfrequenz erfolgt',
        'Weil sie nicht in einer staatlichen Sporthalle durchgeführt werden'
      ],
      answer: 0,
      explanation: 'Handout „Was ist Sport?“: Sport grenzt sich klar von zweckgebundenen Alltags- und Berufsbewegungen (Körperpflege, Handwerk) ab.',
      simpleExplanation: 'Das sind zweckgebundene Alltags- oder Berufsbewegungen – kein Sport!'
    },
    {
      id: 'sq24',
      topic: 'grundlagen',
      category: 'Bewegung, Spiel, Sport',
      question: 'Welche Eigenschaft unterscheidet „Spiel“ am deutlichsten vom „Sport“ im engen Sinne?',
      simpleQuestion: 'Was ist bei Regeln im „Spiel“ anders als im „Sport“?',
      options: [
        'Spielregeln sind veränderbar (z. B. für Chancengleichheit), Sportregeln sind fest',
        'Im Spiel gibt es grundsätzlich keinerlei Spielidee oder gemeinsame Absprachen',
        'Im Sport darf jede Gruppe die Regeln vor jedem Match frei neu erfinden',
        'Spiel findet ausschließlich allein ohne andere Mitspielerinnen und Mitspieler statt'
      ],
      answer: 0,
      explanation: 'Im Spiel (z. B. Zombieball) können Regeln angepasst werden, damit alle faire Chancen und Spaß haben; Sport hat ein festgelegtes Regelwerk.',
      simpleExplanation: 'Im Spiel kann man Regeln ändern (für Fairness & Spaß), im Sport sind sie fest!'
    },
    {
      id: 'sq25',
      topic: 'grundlagen',
      category: 'Bewegung, Spiel, Sport',
      question: 'Welche Reihenfolge beschreibt die Strukturierung von AM STÄRKSTEN zu AM WENIGSTEN strukturiert richtig?',
      simpleQuestion: 'Von den strengsten Regeln zu den wenigsten Regeln – was ist richtig?',
      options: [
        'Sport (eng) → Spiel → Bewegung',
        'Bewegung → Spiel → Sport (eng)',
        'Spiel → Sport (eng) → Bewegung',
        'Sport (eng) → Bewegung → Spiel'
      ],
      answer: 0,
      explanation: 'Sport ist am stärksten strukturiert (festes Regelwerk), Spiel hat veränderbare Regeln, Bewegung bietet den größten Freiraum.',
      simpleExplanation: 'Sport (feste Regeln) → Spiel (änderbare Regeln) → Bewegung (größter Freiraum)!'
    },
    {
      id: 'sq26',
      topic: 'grundlagen',
      category: 'Sportwissenschaft',
      question: 'Welches Themenfeld der Sportwissenschaft befasst sich mit Herz-Kreislauf-System, Atmung, Muskulatur und Verletzungsprophylaxe?',
      simpleQuestion: 'Welches Themenfeld erklärt Herz-Kreislauf, Atmung, Muskeln & Verletzungen?',
      options: [
        'Sportbiologie',
        'Trainingswissenschaft',
        'Bewegungswissenschaft',
        'Soziale, psychologische & ökonomische Grundlagen'
      ],
      answer: 0,
      explanation: 'Sportbiologie untersucht den menschlichen Körperbau, Organe (Herz, Lunge, Skelett, Muskulatur) und die Vorbeugung von Verletzungen.',
      simpleExplanation: 'Sportbiologie!'
    },
    {
      id: 'sq27',
      topic: 'grundlagen',
      category: 'Sportwissenschaft',
      question: 'Womit beschäftigt sich das Themenfeld „Bewegungswissenschaft“?',
      simpleQuestion: 'Was untersucht man in der Bewegungswissenschaft?',
      options: [
        'Bewegungsabläufe, Sporttechniken, Messverfahren und Bewegungslernen',
        'Belastungsnormative, Trainingsplanung und Ausdauerentwicklung',
        'Vermarktung von Großveranstaltungen und Vereinsfinanzierung',
        'Anpassung des Immunsystems und Knochenwachstum im Jugendalter'
      ],
      answer: 0,
      explanation: 'Bewegungswissenschaft analysiert Bewegungsabläufe und Techniken (z. B. Handballsprungwurf), nutzt Messverfahren und erforscht das Lernen von Bewegungen.',
      simpleExplanation: 'Bewegungsabläufe, Techniken, Messverfahren & wie man Bewegungen lernt!'
    },
    {
      id: 'sq28',
      topic: 'grundlagen',
      category: 'Sportwissenschaft',
      question: 'Welche Themen gehören zu „Soziale, psychologische und ökonomische Grundlagen“?',
      simpleQuestion: 'Was gehört zu „Soziale, psychologische & ökonomische Grundlagen“?',
      options: [
        'Mannschaftsdynamik, Emotionen/Motive und Vermarktung von Sportevents',
        'Laktatwerte, Herzfrequenz und Verletzungsprophylaxe am Kniegelenk',
        'Biomechanische Videoanalyse eines Weitsprung-Anlaufs',
        'Aufbau eines 12-wöchigen Kraft- und Schnelligkeitsplans'
      ],
      answer: 0,
      explanation: 'Dieses Themenfeld verbindet soziale Wechselwirkungen im Team, psychologische Motive/Emotionen und wirtschaftliche Vermarktung (z. B. Fußball-WM).',
      simpleExplanation: 'Teamdynamik, Gefühle/Motive und Geld/Vermarktung im Sport!'
    },
    {
      id: 'sq29',
      topic: 'grundlagen',
      category: 'Struktur des Sports',
      question: 'Welche Institution steht an der obersten Spitze der gemeinnützigen Wettkampfsport-Pyramide weltweit?',
      simpleQuestion: 'Welche Organisation steht ganz oben über den Sportverbänden weltweit?',
      options: [
        'Das Internationale Olympische Komitee (IOC)',
        'Der verbindliche Schulsport der Kultusministerien',
        'Die Dachorganisation kommerzieller Fitnessstudios',
        'Der Zusammenschluss nicht organisierter Freizeitsportler'
      ],
      answer: 0,
      explanation: 'Handout „Struktur des Sports“: Vereine → regionale/nationale Verbände → IOC als höchste internationale Institution.',
      simpleExplanation: 'Das IOC (Internationales Olympisches Komitee)!'
    },
    {
      id: 'sq30',
      topic: 'grundlagen',
      category: 'Struktur des Sports',
      question: 'Zu welchem der 4 Organisationsbereiche gehört der Hochschulsport an Universitäten?',
      simpleQuestion: 'Zu welchem Bereich gehört der Uni-Sport (Hochschulsport)?',
      options: [
        'Staatlich organisierter Sport',
        'Kommerziell organisierter Sport',
        'Gemeinnützig organisierter Sport',
        'Nicht organisierter Freizeitsport'
      ],
      answer: 0,
      explanation: 'Genau wie der verbindliche Schulsport gehört auch der Hochschulsport zum staatlich organisierten Sport.',
      simpleExplanation: 'Staatlich organisierter Sport (wie der Schulsport)!'
    },
    {
      id: 'sq31',
      topic: 'grundlagen',
      category: 'Struktur des Sports',
      question: 'Wodurch zeichnet sich „nicht organisierter Sport“ am besten aus?',
      simpleQuestion: 'Was ist typisch für „nicht organisierten Sport“?',
      options: [
        'Spontan, flexibel, freiwillig und ohne feste Institution oder Verein',
        'Verbindlich für alle Schülerinnen und Schüler von Klasse 1 bis 10',
        'Geleitet durch hauptberuflich bezahltes Personal mit Gewinnabsicht',
        'Eingebunden in einen festen Ligabetrieb mit Schiedsrichtern'
      ],
      answer: 0,
      explanation: 'Beispiele: Joggen im Park, Kicken auf dem Bolzplatz – eigenständig, zeitlich flexibel und ohne Verein oder kommerziellen Anbieter.',
      simpleExplanation: 'Spontan, flexibel, freiwillig – ohne Verein und ohne feste Zeiten!'
    },
    {
      id: 'sq32',
      topic: 'grundlagen',
      category: 'Bewegung, Spiel, Sport',
      question: 'Was zählt typischerweise zum WEITEN Sportverständnis, aber NICHT zum engen Sportverständnis?',
      simpleQuestion: 'Was gehört zum weiten, aber nicht zum engen Sportverständnis?',
      options: [
        'Parkour, Streetball, Ultimate Frisbee sowie freie Spiel- und Bewegungsformen',
        '100-Meter-Lauf und Schwimmen bei den Olympischen Spielen',
        'Bundesliga-Handball und offizielle Deutsche Meisterschaften im Turnen',
        'Zweckgebundene Berufsarbeit wie Pakete ausliefern oder Dachdecken'
      ],
      answer: 0,
      explanation: 'Eng = olympisch-wettkampforientiert mit festem Regelwerk. Weit = zusätzlich Trendsport, Spiel und Bewegung (aber weiterhin ohne Berufs-/Alltagsarbeit).',
      simpleExplanation: 'Parkour, Streetball, Frisbee sowie freie Spiel- und Bewegungsformen!'
    },
    {
      id: 'sq33',
      topic: 'gesellschaft',
      category: 'Motivation',
      question: 'Welche beiden Beispiele gehören zur EXTRINSISCHEN Motivation im Jugendsport?',
      simpleQuestion: 'Was sind 2 typische Beispiele für extrinsische Motivation (von außen)?',
      options: [
        'Belohnung/Anerkennung (z. B. Pokale, Lob) sowie soziale Zugehörigkeit & Status',
        'Pure Freude an der Bewegung sowie das Erleben eigener Fortschritte',
        'Das Vergessen der Zeit beim Laufen sowie innere Entspannung in der Natur',
        'Neugier auf neue Bewegungsabläufe sowie selbstbestimmtes Ausprobieren'
      ],
      answer: 0,
      explanation: 'Extrinsisch = Antrieb von außen (Belohnung, Anerkennung, Noten, sozialer Status, Dazugehören).',
      simpleExplanation: 'Belohnung/Lob (z. B. Pokale, Noten) und sozialer Status/Dazugehören!'
    },
    {
      id: 'sq34',
      topic: 'gesellschaft',
      category: 'Jugend & Sport',
      question: 'Was unterscheidet die zwei Varianten des Breitensports laut Handout „Jugend und Sport“?',
      simpleQuestion: 'Welche zwei Arten von Breitensport gibt es?',
      options: [
        'Wettkampfgebundener Breitensport (Hobby-Liga) und wettkampfungebundener Breitensport',
        'Staatlicher Breitensport an Schulen und gewinnorientierter Breitensport im Studio',
        'Digitaler Breitensport per Livestream und olympischer Breitensport im Bundeskader',
        'Reiner Jugendsport unter 18 Jahren und Senioren-Breitensport ab 65 Jahren'
      ],
      answer: 0,
      explanation: 'Breitensport umfasst sowohl Hobbysportler mit Ligabetrieb/Turnieren (wettkampfgebunden) als auch reine Fitness-/Gesundheitssportler (wettkampfungebunden).',
      simpleExplanation: 'Breitensport MIT Wettkampf (Hobby-Liga) und OHNE Wettkampf (Joggen, Fitness)!'
    },
    {
      id: 'sq35',
      topic: 'gesellschaft',
      category: 'Jugend & Sport',
      question: 'Welche besondere Stärke bieten traditionelle Sportvereine Jugendlichen auch heute noch gegenüber Solo-Workouts?',
      simpleQuestion: 'Warum bleiben Sportvereine auch heute für Jugendliche so wichtig?',
      options: [
        'Feste Struktur, soziale Gemeinschaft und regelmäßiger Kontakt mit Gleichaltrigen',
        'Zeit- und Ortsunabhängigkeit rund um die Uhr ohne feste Trainingszeiten',
        'Automatische Erfassung von Herzfrequenz und Schritten über Smartwatches',
        'Vollständiger Verzicht auf ehrenamtliches Engagement und Vereinsregeln'
      ],
      answer: 0,
      explanation: 'Handout „Jugend und Sport“: Traditionelle Sportvereine haben weiterhin große Bedeutung durch Struktur, Gemeinschaft und Gleichaltrige.',
      simpleExplanation: 'Feste Struktur, echte Gemeinschaft und Training mit Gleichaltrigen!'
    },
    {
      id: 'sq36',
      topic: 'gesellschaft',
      category: 'SINUS-Jugendstudie 2020',
      question: 'Was bedeutet die unterschiedliche Schriftgröße der Begriffe in der SINUS-Jugendstudie 2020?',
      simpleQuestion: 'Was zeigt die Schriftgröße in der SINUS-Studien-Grafik?',
      options: [
        'Je größer ein Begriff dargestellt ist, desto wichtiger ist dieser Ort/Faktor im Durchschnitt',
        'Große Begriffe gelten nur für Jungen, kleine Begriffe ausschließlich für Mädchen',
        'Die Schriftgröße zeigt die gesetzliche Pflichtstundenzahl im Schulsport an',
        'Große Begriffe bezeichnen ausschließlich kommerzielle Sportanbieter mit Monatsabo'
      ],
      answer: 0,
      explanation: 'Darstellungsprinzip der Wortwolke/Grafik: Größere Schrift = höhere durchschnittliche Wichtigkeit für die befragten Jugendlichen.',
      simpleExplanation: 'Je größer das Wort, desto wichtiger ist es im Durchschnitt!'
    },
    {
      id: 'sq37',
      topic: 'gesellschaft',
      category: 'SINUS-Jugendstudie 2020',
      question: 'Welche durchschnittlichen Tendenzen zeigen sich bei Jungen bzw. Mädchen außerhalb der gemeinsamen Mitte?',
      simpleQuestion: 'Welche Unterschiede zeigen sich im Durchschnitt bei der SINUS-Studie?',
      options: [
        'Jungen eher Wettbewerb/Action (z. B. Fußball, Skatepark); Mädchen eher Kreativität/Entspannung (z. B. Tanzen, Reitplatz)',
        'Jungen ausschließlich Schwimmbad und Natur; Mädchen ausschließlich Fitnessstudio und Nachbarschaft',
        'Jungen meiden grundsätzlich jede Art von Vereinssport; Mädchen treiben nur Schulsport',
        'Es gibt in der Grafik überhaupt keine gemeinsamen Orte, sondern nur völlig getrennte Bereiche'
      ],
      answer: 0,
      explanation: 'Wichtig: Statistische Durchschnittswerte! Die Mitte (Sporthalle, Natur, Schwimmbad, Fitnessstudio, Freunde) verbindet beide; an den Rändern zeigen sich diese Tendenzen.',
      simpleExplanation: 'Im Schnitt: Jungen etwas mehr Action/Wettbewerb (Fußball, Skatepark), Mädchen etwas mehr Tanzen/Reiten/Entspannung.'
    },
    {
      id: 'sq38',
      topic: 'gesellschaft',
      category: 'Spiegelbild der Gesellschaft',
      question: 'Welche gesellschaftlichen Akteure verstärken laut Handout den Leistungs- und Erfolgsdruck im Sport besonders?',
      simpleQuestion: 'Wer sorgt im modernen Sport oft für hohen Leistungs- und Erfolgsdruck?',
      options: [
        'Trainer, Medien, Sponsoren und Zuschauer',
        'Ausschließlich ehrenamtliche Schiedsrichter im Kindersport',
        'Nur Sportbiologen und Schulbuchverlage',
        'Ausschließlich Mitschülerinnen und Mitschüler in Pausen'
      ],
      answer: 0,
      explanation: 'Handout „Spiegelbild der Gesellschaft“: Erfolgsdruck entsteht durch Trainer, Medien, Sponsoren und Zuschauer – bis hin zu Doping-Risiken.',
      simpleExplanation: 'Trainer, Medien, Sponsoren und Zuschauer!'
    },
    {
      id: 'sq39',
      topic: 'gesellschaft',
      category: 'Spiegelbild der Gesellschaft',
      question: 'Welche positiven Kompetenzen aus dem Sport wirken laut Wechselwirkungs-Modell in Alltag und Beruf zurück?',
      simpleQuestion: 'Welche Fähigkeiten nimmt man aus dem Sport mit in Schule und Beruf?',
      options: [
        'Teamfähigkeit, zielgerichtete Kommunikation, Respekt und Fair Play',
        'Ausschließlich maximale Sprintgeschwindigkeit und Sprungkraft',
        'Die Fähigkeit, Trainingsvideos ohne Trainer-Feedback zu schneiden',
        'Bereitschaft, für Siege auf Fair Play und Regeln zu verzichten'
      ],
      answer: 0,
      explanation: 'Wechselwirkung in positiver Richtung: Im Sport gelernte soziale Werte (Teamfähigkeit, Kommunikation, Respekt, Fair Play) helfen direkt in Schule und Beruf.',
      simpleExplanation: 'Teamfähigkeit, Kommunikation, Respekt und Fair Play!'
    },
    {
      id: 'sq40',
      topic: 'gesellschaft',
      category: 'Digitalisierung',
      question: 'Was leistet ein Livestream-Training im Unterschied zu einem aufgezeichneten Social-Media-Video?',
      simpleQuestion: 'Was kann ein Livestream, was ein normales Social-Media-Video NICHT kann?',
      options: [
        'Direktes Feedback vom Trainer und Live-Kommunikation mit anderen Teilnehmern',
        'Zeit- und ortsunabhängiges Abrufen zu jeder beliebigen Uhrzeit',
        'Vollständiger Ersatz für jede Art von praktischer Eigenbewegung',
        'Automatische Messung der Herzfrequenz ohne zusätzliche Geräte'
      ],
      answer: 0,
      explanation: 'Livestreams verbinden räumliche Flexibilität mit direkter Korrektur durch Trainer und Austausch in der Gruppe.',
      simpleExplanation: 'Direktes Feedback vom Trainer und Austausch mit den anderen live!'
    },
    {
      id: 'sq41',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Muskelantagonismus',
      question: 'Warum arbeiten beim „Gegenspielerprinzip“ (Muskelantagonismus) immer zwei Muskeln bzw. Muskelgruppen zusammen?',
      simpleQuestion: 'Warum braucht jede Bewegung einen Spieler (Agonist) und einen Gegenspieler (Antagonist)?',
      options: [
        'Weil ein Muskel sich nur aktiv zusammenziehen, aber nie selbständig wieder strecken kann',
        'Weil jeder Muskel zur Hälfte aus passiven Knochenzellen und zur Hälfte aus Bändern besteht',
        'Weil sich ohne Gegenspieler beide Knochenenden sofort durch Überdehnung vollständig auflösen',
        'Weil jeweils nur der größere Muskel kontrahieren kann, während kleine Muskeln ganz passiv sind'
      ],
      answer: 0,
      explanation: 'Ein Muskel kann nur ziehen (kontrahieren), nicht aktiv strecken. Deshalb übernimmt der Agonist die Bewegung und der Antagonist entspannt bzw. führt die Gegenbewegung aus.',
      simpleExplanation: 'Muskeln können sich nur zusammenziehen – für den Rückweg braucht man den Gegenspieler.'
    },
    {
      id: 'sq42',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Muskelantagonismus (Transfer)',
      question: 'Beim Armbeugen (Bizeps-Curl) verkürzt sich der Bizeps aktiv, während der Trizeps nachgibt. Welche Rollenverteilung liegt hier vor?',
      simpleQuestion: 'Wenn du den Arm beugst: Wer ist Agonist und wer ist Antagonist?',
      options: [
        'Der Bizeps arbeitet als Agonist (Spieler), der Trizeps entspannt als Antagonist.',
        'Der Trizeps zieht sich als Agonist zusammen, während der Bizeps das Gelenk streckt.',
        'Beide Muskeln agieren isometrisch als passiver Stützapparat ohne sichtbare Beugung.',
        'Der Bizeps drückt aktiv den Unterarm nach unten, sobald der Trizeps die Sehne spannt.'
      ],
      answer: 0,
      explanation: 'Agonist = der Muskel, der die Bewegung durch aktives Zusammenziehen ausführt (hier Bizeps); Antagonist = der Muskel, der durch Entspannen die Bewegung zulässt (Trizeps).',
      simpleExplanation: 'Beim Armbeugen zieht der Bizeps (Agonist), der Trizeps lässt locker (Antagonist).'
    },
    {
      id: 'sq43',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Bewegungsapparat',
      question: 'Welchen Anteil an der Körpermasse machen Skelett (über 200 Knochen) und Skelettmuskulatur (rund 400 Muskeln) ungefähr aus?',
      simpleQuestion: 'Wie viel Prozent vom Körpergewicht sind Knochen und wie viel Muskeln?',
      options: [
        'Knochen ca. 10–15 %, Skelettmuskulatur ca. 40–65 %',
        'Knochen ca. 40–65 %, Skelettmuskulatur ca. 10–15 %',
        'Knochen ca. 30–35 %, Skelettmuskulatur ca. 20–25 %',
        'Knochen ca. 5–8 %, Skelettmuskulatur ca. 75–85 %'
      ],
      answer: 0,
      explanation: 'Handout 6: Passiver BA (>200 Knochen) = 10–15 % der Körpermasse; aktiver BA (~400 Skelettmuskeln) = 40–65 % der Körpermasse.',
      simpleExplanation: 'Knochen ca. 10–15 % und Muskeln ca. 40–65 % der Körpermasse!'
    },
    {
      id: 'sq44',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Gelenkaufbau',
      question: 'Wie wird der gefäßlose und nicht durchblutete Gelenkknorpel ernährt – und welche Struktur produziert diesen Stoff?',
      simpleQuestion: 'Woher bekommt der Knorpel im Gelenk seine Nährstoffe?',
      options: [
        'Durch die Gelenkflüssigkeit aus der inneren Schicht der Gelenkkapsel',
        'Über feine Blutgefäße direkt aus den angrenzenden Gelenkbändern',
        'Über elastische Sehnenscheiden entlang der äußeren Knochenhaut',
        'Durch direkte Sauerstoffdiffusion aus der umliegenden Skelettmuskulatur'
      ],
      answer: 0,
      explanation: 'Handout 6 (Hüftgelenk): Die innere Schicht der Gelenkkapsel sondert Gelenkflüssigkeit ab; sie schmiert die Gelenkfläche und ernährt den gefäßlosen Knorpel.',
      simpleExplanation: 'Die innere Gelenkkapsel bildet Gelenkflüssigkeit – die schmiert und ernährt den Knorpel.'
    },
    {
      id: 'sq45',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Gelenk-Hilfsstrukturen',
      question: 'Welche konkrete Aufgabe erfüllen Menisken und welche erfüllen Schleimbeutel im Bewegungsapparat?',
      simpleQuestion: 'Wofür sind Menisken und wofür sind Schleimbeutel da?',
      options: [
        'Menisken federn Stöße zum Knorpelschutz ab; Schleimbeutel puffern zwischen Knochen & Sehnen.',
        'Menisken verbinden Knochen aktiv mit Muskeln; Schleimbeutel bestimmen den Bewegungsradius.',
        'Menisken sondern direkt Sauerstoff im Blut ab; Schleimbeutel speichern elastische Faszienkraft.',
        'Menisken umhüllen parallel verlaufende Muskelfasern; Schleimbeutel ersetzen den Gelenkknorpel.'
      ],
      answer: 0,
      explanation: 'Menisken = scheiben-/ringförmige Knorpelscheiben als Stoßdämpfer (schonen Knorpel); Schleimbeutel = flüssigkeitsgefüllte Säckchen, minimieren Reibung zwischen Knochen & Sehnenansätzen.',
      simpleExplanation: 'Menisken federn Stöße ab; Schleimbeutel polstern zwischen Knochen und Sehnen.'
    },
    {
      id: 'sq46',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Feinbau Skelettmuskel',
      question: 'Welche Aussage zum Feinbau und zur Klassifizierung eines Skelettmuskels trifft laut Handout genau zu?',
      simpleQuestion: 'Wie ist ein Skelettmuskel aufgebaut und wie teilt man Muskeln ein?',
      options: [
        'Faserbündel enthalten Fasern, Faszien & Blutgefäße; Muskeln sind ein-/mehrbauchig oder mehrköpfig.',
        'Faserbündel bestehen ausschließlich aus festen Gelenkbändern und sind grundsätzlich stets zweiköpfig.',
        'Muskeln schließen über stark dehnbare Sehnen an Knochen an und besitzen keine eigenen Blutgefäße.',
        'Ein einzelnes Faserbündel endet bereits in der Mitte des Muskels ohne umhüllende Bindegewebsschicht.'
      ],
      answer: 0,
      explanation: 'Handout 6: Muskelfaserbündel (ganze Länge) aus parallelen Fasern, von Faszien umhüllt, kleine Blutgefäße, kaum dehnbare Sehnen. Klassifizierung: einbauchig, mehrbauchig, mehrköpfig.',
      simpleExplanation: 'Faserbündel (mit Fasern, Faszien, Blutgefäßen) + kaum dehnbare Sehnen; ein-/mehrbauchig/mehrköpfig.'
    },
    {
      id: 'sq47',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Kontraktionsformen',
      question: 'Beim Krafttraining hältst du eine Kugel ruhig auf Schulterhöhe, beugst dann den Arm nach oben und senkst sie langsam ab. In welcher Reihenfolge arbeiten die Muskeln?',
      simpleQuestion: 'Erst Kugel ruhig halten, dann heben, dann langsam senken – welche Reihenfolge?',
      options: [
        'Isometrisch → Konzentrisch → Exzentrisch',
        'Konzentrisch → Exzentrisch → Isometrisch',
        'Exzentrisch → Isometrisch → Konzentrisch',
        'Isometrisch → Exzentrisch → Konzentrisch'
      ],
      answer: 0,
      explanation: 'Ruhig halten (Länge bleibt gleich) = isometrisch; Anheben (Verkürzung) = konzentrisch; langsames Abbremsen nach unten (Verlängerung unter Spannung) = exzentrisch.',
      simpleExplanation: 'Halten = isometrisch · Heben = konzentrisch · langsam Senken = exzentrisch!'
    },
    {
      id: 'sq48',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Dehnungs-Verkürzungs-Zyklus',
      question: 'Warum sollte der Übergang zwischen exzentrischem Ausholen und konzentrischem Absprung beim Basketball-Sprungwurf möglichst kurz sein?',
      simpleQuestion: 'Warum muss der Umkehrpunkt beim Sprungwurf (DVZ) schön kurz sein?',
      options: [
        'Damit die gespeicherte elastische Energie im Dehnungs-Verkürzungs-Zyklus genutzt wird',
        'Damit sich der Quadrizeps am tiefsten Punkt vollständig entspannen und lockern kann',
        'Damit zwischen den Muskelfasern möglichst viel Gelenkflüssigkeit gebildet werden kann',
        'Damit sich die Ansatz- und Ursprungspunkte erst nach der Landung einander annähern'
      ],
      answer: 0,
      explanation: 'Handout 7 (DVZ): Schnelle Dehnung (exzentrisch) → kurzer Übergang → Verkürzung (konzentrisch). Ein kurzer Übergang verhindert den Verlust der gespeicherten elastischen Energie.',
      simpleExplanation: 'Sonst verpufft die gespeicherte Feder-Energie (Dehnungs-Verkürzungs-Zyklus)!'
    },
    {
      id: 'sq49',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Faszien Aufbau',
      question: 'Welche beiden Hauptfasertypen bilden zusammen mit der Grundsubstanz Faszien – und wofür sorgt jeder Typ?',
      simpleQuestion: 'Welche zwei Fasern stecken in Faszien und was machen sie?',
      options: [
        'Kollagen sorgt vor allem für Zugfestigkeit; Elastin für Verformung und Rückstellung.',
        'Elastin verleiht starre Knochenhärte; Kollagen verhindert jedes Gleiten zwischen Schichten.',
        'Kollagen leitet Sauerstoff durch Gelenke; Elastin blockiert sämtliche Sinnesrezeptoren.',
        'Faszien bestehen ausschließlich aus reinen Muskelfasern ohne zusätzliche Bindegewebsanteile.'
      ],
      answer: 0,
      explanation: 'Handout 7: Kollagen = Zugfestigkeit; Elastin = elastische Verformung & Rückstellung. Faszien geben Form/Halt, ermöglichen Gleiten & enthalten Sinnesrezeptoren.',
      simpleExplanation: 'Kollagen = reißfest (Zugfestigkeit) · Elastin = dehnbar & federt zurück!'
    },
    {
      id: 'sq50',
      part: 'teil2',
      topic: 'anatomie',
      category: 'Faszienrolle',
      question: 'Welche Aussage zur Wirkung und sicheren Anwendung der Faszienrolle entspricht exakt dem Handout?',
      simpleQuestion: 'Was bringt die Faszienrolle wirklich – und worauf musst du achten?',
      options: [
        'Sie kann kurzfristig Beweglichkeit fördern, ersetzt aber niemals Aufwärmen oder Training.',
        'Sie löst wissenschaftlich bewiesen jede Verklebung und spart vielseitiges Aufwärmen komplett ein.',
        'Starkes Rollen über akut verletzte Regionen beschleunigt die Durchblutung ohne Schmerzrisiko.',
        'Ihre Wirkung bleibt unabhängig von Anwendung und Trainingszustand bei allen Personen gleich stark.'
      ],
      answer: 0,
      explanation: 'Handout 7: Kurzfristig beweglicher ja, aber Wirkung individuell, „Verklebungen lösen“ nicht gesichert, nicht über verletzte Stellen rollen, nur Ergänzung!',
      simpleExplanation: 'Sie macht kurz beweglicher, ersetzt aber kein Aufwärmen – und nie über Verletzungen rollen!'
    },
    {
      id: 'sq51',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Atmung & Gasaustausch',
      question: 'In welcher Reihenfolge strömt die Atemluft – und wie gelangt der Sauerstoff in das Blut?',
      simpleQuestion: 'Welchen Weg nimmt die Luft – und wie kommt der Sauerstoff ins Blut?',
      options: [
        'Nase/Mund → Luftröhre → 2 Hauptbronchien → Lungenbläschen (Diffusion ins Kapillarnetz)',
        'Nase/Mund → zwei Hauptbronchien → Luftröhre → Herzscheidewand (aktive Pumpe ins Blut)',
        'Luftröhre → Lungenarterie → Lungenbläschen → linke Herzkammer (Osmose ins Gewebe)',
        'Nase/Mund → Speiseröhre → feine Verzweigungen → Brustbein (Filterung durch Schleimbeutel)'
      ],
      answer: 0,
      explanation: 'Handout 8: Nase/Mund → Luftröhre → zwei Hauptbronchien → feine Verzweigungen → traubenförmige Lungenbläschen → Gasaustausch durch Diffusion ins Kapillarnetz.',
      simpleExplanation: 'Nase/Mund → Luftröhre → Hauptbronchien → Lungenbläschen → per Diffusion ins Blut!'
    },
    {
      id: 'sq52',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Atemmechanik',
      question: 'Was passiert bei der Bauchatmung während des Einatmens im Vergleich zur Brustatmung?',
      simpleQuestion: 'Wie funktioniert die Bauchatmung beim Einatmen im Unterschied zur Brustatmung?',
      options: [
        'Bauchatmung: Zwerchfell kontrahiert & flacht ab · Brustatmung: Zwischenrippenmuskeln heben Rippen',
        'Bauchatmung: Zwerchfell wölbt sich hoch · Brustatmung: Zwischenrippenmuskeln senken die Rippen ab',
        'Bauchatmung: Rippen heben sich passiv an · Brustatmung: Zwerchfell zieht sich kraftvoll nach unten',
        'Bauchatmung: Luft strömt beim Entspannen ein · Brustatmung: Brustraum verkleinert sich beim Einatmen'
      ],
      answer: 0,
      explanation: 'Bei beiden Atemformen vergrößert sich beim Einatmen der Brustraum: Bauchatmung über Kontraktion/Senken des Zwerchfells, Brustatmung über Anheben der Rippen durch Zwischenrippenmuskeln.',
      simpleExplanation: 'Bauchatmung: Zwerchfell zieht nach unten. Brustatmung: Rippen gehen hoch!'
    },
    {
      id: 'sq53',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Aufbau des Herzens',
      question: 'Wie ist das menschliche Herz aufgebaut und nach welchem physikalischen Prinzip arbeitet es?',
      simpleQuestion: 'Wie ist das Herz aufgebaut und wie pumpt es das Blut?',
      options: [
        'Hohlmuskel mit Herzscheidewand (2 Hälften mit je Vorhof & Kammer), arbeitet als Druck-Saug-Pumpe',
        'Knöcherne Kammer ohne Trennwand, die ausschließlich durch Bauchatmung passiv Blut bewegt',
        'Dreikammeriger Bindegewebssack mit gemeinsamer Vorkammer, der Blut nur über Schwerkraft verteilt',
        'Elastischer Faszienring ohne Muskelanteil, der das Blut über feine Sehnen in den Körper zieht'
      ],
      answer: 0,
      explanation: 'Handout 8: Hohlmuskel, durch Herzscheidewand in rechte & linke Hälfte (je Vorhof + Herzkammer) geteilt; arbeitet als Druck-Saug-Pumpe.',
      simpleExplanation: 'Hohlmuskel mit Trennwand, 2 Hälften (je Vorhof + Kammer) – funktioniert wie eine Druck-Saug-Pumpe!'
    },
    {
      id: 'sq54',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Herzphasen',
      question: 'Was unterscheidet die Systole von der Diastole während eines Herzschlags?',
      simpleQuestion: 'Was macht das Herz in der Systole und was in der Diastole?',
      options: [
        'Systole: Anspannungsphase (pumpt Blut aus) · Diastole: Entspannungsphase (füllt sich)',
        'Systole: Entspannungsphase (füllt sich) · Diastole: Anspannungsphase (pumpt Blut aus)',
        'Systole: Austausch von O₂ in der Lunge · Diastole: Wärmeabgabe über die Körperhaut',
        'Systole: Ruhepuls von 60 Schlägen · Diastole: Anstieg der Frequenz auf das Dreifache'
      ],
      answer: 0,
      explanation: 'Handout 8: In der Systole (Anspannungsphase) pumpt das Herz Blut aus, in der Diastole (Entspannungsphase) füllt es sich wieder mit Blut.',
      simpleExplanation: 'Systole = anspannen & Blut rauspumpen · Diastole = entspannen & füllen!'
    },
    {
      id: 'sq55',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Blutgefäße (Klausur-Klassiker)',
      question: 'Welche Aussage zur Unterscheidung von Arterien und Venen stimmt für BEIDE Blutkreisläufe?',
      simpleQuestion: 'Arterie oder Vene – was stimmt wirklich immer?',
      options: [
        'Arterien führen vom Herzen weg (auch die Lungenarterie mit O₂-armem Blut); Venen zum Herzen hin.',
        'Arterien leiten grundsätzlich immer sauerstoffreiches Blut durch den Körper und die Lunge zurück.',
        'Venen transportieren ausschließlich Abfallstoffe vom Herzen weg direkt in die arbeitende Muskulatur.',
        'Im Lungenkreislauf führen alle Venen von der rechten Herzhälfte weg direkt zu den Lungenbläschen.'
      ],
      answer: 0,
      explanation: 'Die Definition richtet sich nach der Flussrichtung: Arterien = vom Herzen weg, Venen = zum Herzen hin! Daher hat die Lungenarterie sauerstoffarmes, die Lungenvene sauerstoffreiches Blut.',
      simpleExplanation: 'Arterie = weg vom Herzen, Vene = hin zum Herzen (immer – auch im Lungenkreislauf!).'
    },
    {
      id: 'sq56',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Lungen- & Körperkreislauf',
      question: 'Welchen exakten Weg nimmt ein Blutteilchen, nachdem es in den Lungenbläschen frischen Sauerstoff aufgenommen hat?',
      simpleQuestion: 'Wohin fließt das frische Blut aus der Lunge zuerst, bevor es in die Muskeln kommt?',
      options: [
        'Über Lungenvenen in die linke Herzhälfte und von dort in den Körperkreislauf',
        'Über die Lungenarterie in die rechte Herzhälfte und direkt zurück in den Körper',
        'Über Körpervenen direkt in die arbeitenden Muskeln ohne erneute Herzpassage',
        'Über die Luftröhre direkt in den passiven Bewegungsapparat und Gelenkknorpel'
      ],
      answer: 0,
      explanation: 'Lungenkreislauf-Rückweg: Lunge → Lungenvenen → linke Herzhälfte → Körperkreislauf zu Organen und Muskeln.',
      simpleExplanation: 'Aus der Lunge über Lungenvenen in die linke Herzhälfte → ab in die Muskeln!'
    },
    {
      id: 'sq57',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Herzfrequenz & Anpassung',
      question: 'Wie verändert sich die Herzfrequenz bei sportlicher Belastung – und welchen Zweck erfüllt das Zusammenspiel von Atmung und Kreislauf?',
      simpleQuestion: 'Wie hoch steigt der Puls beim Sport ungefähr – und warum atmen wir schneller?',
      options: [
        'Anstieg von ca. 60–80/min auf bis zu 3-fach, um Muskeln schneller mit O₂ & Energie zu versorgen',
        'Abfall unter 40 Schläge/min, damit der Gelenkknorpel langsamer und energiesparender ernährt wird',
        'Konstant bei 60–80 Schlägen/min, während nur die Bauchatmung den gesamten CO₂-Ausstoß regelt',
        'Verdoppelung nur im Körperkreislauf, während der Lungenkreislauf bei Belastung kurz pausiert'
      ],
      answer: 0,
      explanation: 'Handout 8: Ruhe-HF ca. 60–80 Schläge/min, Anstieg bei Sport bis aufs Dreifache, damit arbeitende Muskeln schnell mit O₂ und Nährstoffen versorgt und CO₂ abtransportiert werden.',
      simpleExplanation: 'Puls (Ruhe 60–80/min) steigt bis aufs 3-Fache → mehr O₂ und Energie für die Muskeln!'
    },
    {
      id: 'sq58',
      part: 'teil2',
      topic: 'kreislauf',
      category: 'Wärmeaustausch',
      question: 'Welche Rolle übernimmt das Blut neben dem Sauerstofftransport beim Thema Wärmeaustausch während des Sports?',
      simpleQuestion: 'Wie hilft das Blut dem Körper, beim Sport nicht zu überhitzen?',
      options: [
        'Es verteilt Wärme gleichmäßig und leitet überschüssige Muskelwärme zur Kühlung an die Haut.',
        'Es leitet zusätzliche Muskelwärme in das Knochenmark, um die Gelenkflüssigkeit zu erwärmen.',
        'Es speichert Wärme in der rechten Herzkammer und stoppt jede Abgabe über die Körperoberfläche.',
        'Es verlagert bei Hitze das gesamte Blut in die Faszien, sodass weniger Sauerstoff verbraucht wird.'
      ],
      answer: 0,
      explanation: 'Handout 8: Blut verteilt Wärme gleichmäßig, hält die Körpertemperatur konstant und transportiert zusätzliche Muskelwärme zur Haut zur Kühlung.',
      simpleExplanation: 'Das Blut bringt extra Muskelwärme zur Haut – dort wird der Körper gekühlt.'
    },
    {
      id: 'sq59',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Verletzungsstatistik & Auslöser',
      question: 'Wie verteilen sich Sportverletzungen ungefähr auf die Körperregionen – und was ist das Grundmerkmal akuter Sportverletzungen?',
      simpleQuestion: 'Welche Körperteile trifft es am häufigsten und wie entstehen akute Verletzungen?',
      options: [
        '50 % Beine, 25 % Arme, 25 % Rest; ausgelöst durch einmalige äußere Gewalteinwirkung',
        '50 % Kopf, 30 % Rücken, 20 % Beine; verursacht ausschließlich durch jahrelange Abnutzung',
        '75 % Arme, 15 % Beine, 10 % Rest; ausgelöst nur durch unzureichendes Faszientraining',
        '60 % Hände, 20 % Schulter, 20 % Knie; entstehen ganz ohne erkennbare äußere Einwirkung'
      ],
      answer: 0,
      explanation: 'Handout 9: 50 % Beine, 25 % Arme, 25 % Rest · einmalige äußere Gewalteinwirkung (Ursachen u. a. Fehleinschätzung, Technik, Müdigkeit, Ausrüstung, Klima).',
      simpleExplanation: '50 % Beine, 25 % Arme, 25 % Rest – durch eine einmalige äußere Gewalteinwirkung.'
    },
    {
      id: 'sq60',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Prellung (Kontusion)',
      question: 'Was geschieht im Gewebe bei einer Prellung (Kontusion) – und welche Besonderheit tritt bei einer Knochenprellung auf?',
      simpleQuestion: 'Was passiert genau bei einer Prellung (Kontusion)?',
      options: [
        'Gewebe wird gegen Knochen gedrückt (Gefäßrisse/Bluterguss); beim Knochen Blut unter Knochenhaut.',
        'Der Gelenkkopf rutscht komplett aus der Gelenkpfanne heraus und bleibt dort dauerhaft fixiert.',
        'Abrupte Muskelüberdehnung zerreißt tiefere Muskelfasern ganz ohne äußere Gewalteinwirkung.',
        'Gebrochene Knochenenden durchstoßen durch plötzliche Sturzbelastung die unverletzte Körperhaut.'
      ],
      answer: 0,
      explanation: 'Handout 9 (Kontusion): Direkte Gewalteinwirkung, kleine Gefäßrisse → Bluterguss (schmerzhafte Schwellung/Blaufärbung); bei Knochen: Blut zwischen Knochen und Knochenhaut.',
      simpleExplanation: 'Gewebe wird auf Knochen gedrückt → Bluterguss (bei Knochen: Blut zwischen Knochen & Knochenhaut).'
    },
    {
      id: 'sq61',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Distorsion vs. Luxation',
      question: 'Welches Verletzungsbild passt zu folgendem Fall: Sturz beim Handball, Gelenkkopf bleibt dauerhaft aus der Pfanne gedrückt, Gelenk ist unbeweglich?',
      simpleQuestion: 'Gelenkkopf bleibt ausgekugelt, Fehlstellung & nicht mehr bewegbar – welche Verletzung ist das?',
      options: [
        'Verrenkung (Luxation) – oft mit Begleitverletzungen von Gelenkkapsel oder Bändern',
        'Verstauchung (Distorsion) – Gelenkkopf springt sofort wieder in seine normale Position',
        'Muskelzerrung (Distension) – rein muskuläre Störung ohne jegliche Gelenkbeteiligung',
        'Prellung (Kontusion) – Blut tritt lediglich zwischen Knochen und Knochenhaut aus'
      ],
      answer: 0,
      explanation: 'Handout 9: Bei Luxation besteht keine Verbindung mehr zwischen den Knochenenden, starke Schmerzen, Fehlstellung und aufgehobene Gelenkbeweglichkeit.',
      simpleExplanation: 'Verrenkung (Luxation)! Der Gelenkkopf bleibt draußen und blockiert das Gelenk.'
    },
    {
      id: 'sq62',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Knochenbruch (Fraktur)',
      question: 'Wie unterscheidet man einen geschlossenen von einem offenen Knochenbruch – und welche typischen Frakturzeichen nennt das Handout?',
      simpleQuestion: 'Offener vs. geschlossener Bruch – und woran erkennt man einen Knochenbruch?',
      options: [
        'Offen: Knochen durchstößt Haut; Zeichen: unnatürliche Stellung, Abweichung & Reibegeräusche.',
        'Offen: Gelenk springt zurück; Zeichen: leichtes Jucken der Haut ohne sichtbare Schwellung.',
        'Geschlossen: Knochenende ragt heraus; Zeichen: normale Gelenkbeweglichkeit ohne Schmerzen.',
        'Geschlossen: nur Faszien reißen ab; Zeichen: verstärkte Elastizität und leises Knacken beim Dehnen.'
      ],
      answer: 0,
      explanation: 'Handout 9: Geschlossen (Haut bleibt unverletzt) vs. offen (Knochenenden durchstoßen Haut); Zeichen: unnatürliche Stellung, tastbare Knochenabweichungen, Reibegeräusche, starke Schmerzen.',
      simpleExplanation: 'Offen = Knochen durchstößt Haut! Typisch: Fehlstellung, Abweichung tastbar, Reibegeräusche.'
    },
    {
      id: 'sq63',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Zerrungen & Risse',
      question: 'Wie entstehen Zerrungen bzw. Risse (Distension / Ruptur) und wie äußert sich speziell eine Muskelzerrung?',
      simpleQuestion: 'Wie passiert eine Zerrung/Riss und woran merkt man sie?',
      options: [
        'Durch abrupte kurze Überdehnung (ruckartige Bewegung) → feinste Einrisse, Funktionsstörung & Schwellung',
        'Durch langsames isometrisches Halten im Training → erhöhte Belastbarkeit und schmerzfreie Dehnung',
        'Durch direkten Schlag auf den Schienbeinknochen → Gelenkkopf springt aus der Hüftpfanne heraus',
        'Durch zu langes Aufwärmen vor dem Wettkampf → übermäßige Bildung von Gelenkflüssigkeit im Spalt'
      ],
      answer: 0,
      explanation: 'Handout 9: Abrupte, kurze Überdehnung (plötzliche ruckartige Bewegung) → feinste Einrisse in Faserstrukturen; bei Muskelzerrung gestörte Muskelfunktion & Schwellung.',
      simpleExplanation: 'Plötzliche ruckartige Überdehnung → feine Faserrisse, Schwellung & gestörte Muskelfunktion!'
    },
    {
      id: 'sq64',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Ursachenstatistik Prävention',
      question: 'Welche Rangfolge nennt Handout 10 bei den Hauptursachen für Sportverletzungen exakt?',
      simpleQuestion: 'Welche Unfallursachen stehen in der Statistik ganz oben?',
      options: [
        'Eigenes Verhalten/Fähigkeiten (48,0 %), Wettkampf (19,8 %), Fehlverhalten anderer (13,3 %)',
        'Fehlverhalten anderer (48,0 %), äußere Umstände (31,5 %), eigenes Verhalten (13,3 %)',
        'Mängel an Sportgeräten (48,0 %), Wetter (19,8 %), Wettkampfsituationen (13,3 %)',
        'Wettkampfsituationen (52,0 %), fehlendes Faszienrollen (24,5 %), eigenes Verhalten (11,6 %)'
      ],
      answer: 0,
      explanation: 'Handout 10: Eigenes Verhalten & fehlende Fähigkeiten 48,0 % · Wettkampfsituationen 19,8 % · Fehlverhalten anderer 13,3 % · äußere Umstände 11,6 % · weitere Gründe 7,3 %.',
      simpleExplanation: 'Platz 1: Eigenes Verhalten/Fähigkeiten (48,0 %) · Platz 2: Wettkampf (19,8 %) · Platz 3: Andere (13,3 %).'
    },
    {
      id: 'sq65',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Prävention & Verantwortung',
      question: 'Welche Maßnahmen schützen praktisch vor Verletzungen – und wie verteilt sich dabei die Verantwortung nach Alter?',
      simpleQuestion: 'Wie beugt man Verletzungen am besten vor – und wer trägt die Verantwortung?',
      options: [
        'Kondition, Balancegeräte, Aufwärmen, Limit beachten; bei Kindern haften Trainer, später Eigenverantwortung.',
        'Ausschließlich häufiges Faszienrollen mit starkem Druck; ab der Grundschule volle Eigenverantwortung.',
        'Vollständiger Verzicht auf koordinatives Training; nur der Hallenwart trägt bei Wettkämpfen Verantwortung.',
        'Nur strengeres Regelwerk im Erwachsenenalter, während Aufwärmen bei Jugendlichen keinen Schutzeffekt hat.'
      ],
      answer: 0,
      explanation: 'Handout 10: Kondition, Koordination (Balancegeräte), Aufwärmen, Limit kennen + Geräte/Fair Play. Bei Kindern Hauptverantwortung bei Trainern/Lehrkräften, später wachsende Eigenverantwortung.',
      simpleExplanation: 'Kondition, Gleichgewicht, Aufwärmen & eigenes Limit + sichere Halle. Bei Kindern: Trainer/Lehrer!'
    },
    {
      id: 'sq66',
      part: 'teil2',
      topic: 'verletzungen',
      category: 'Kopfbälle beim Fußball',
      question: 'Was zeigen Studien zu Kopfbällen beim Fußball – und was empfiehlt der DFB speziell fürs Kindertraining?',
      simpleQuestion: 'Was sagt die Wissenschaft zu Kopfbällen und was rät der DFB für Kinder?',
      options: [
        'Kurzfristige Einbußen meist in 24 h reversibel, Langzeitfolgen unklar; DFB rät zu Luftballons & Nackentraining.',
        'Langzeitschäden sind schon nach einem Kopfball sicher nachgewiesen; DFB verbietet jedes Kopfballtraining.',
        'Kopfballstöße stärken Kinderknochen ohne jedes Risiko; UEFA empfiehlt maximalen Balldruck ab U8.',
        'Kinder sind wegen besonders dicker Nackenmuskeln kaum betroffen und brauchen nur normale Erwachsenenbälle.'
      ],
      answer: 0,
      explanation: 'Handout 10: Kurzfristige kognitive Einbußen/Erregungsleitungsstörungen meist nach 24 h reversibel, Langzeitfolgen unzureichend erforscht; UEFA/DFB: passende Ballgröße/Druck, wenig Kopfbälle, Nacken stärken, Luftballons.',
      simpleExplanation: 'Kurzfristige Folgen meist nach 24 h weg, Langzeit unklar. DFB: kleinere/weichere Bälle, Luftballons & Nackentraining!'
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
    },
    {
      id: 'bewegungsanalyse',
      part: 'teil2',
      operator: 'Bewegungsanalyse (Anatomie)',
      title: 'Bewegungsapparat, Kontraktion, DVZ & Herz-Kreislauf erklären',
      definition: 'Eine sportliche Bewegung anatomisch und physiologisch zerlegen: aktive/passive Strukturen, Muskelantagonismus, Kontraktionsformen und Anpassung von Atmung & Herz-Kreislauf.',
      simpleDefinition: 'Schritt für Schritt zeigen, welche Muskeln, Gelenke und Kreislauf-Prozesse bei einer Bewegung ablaufen.',
      vpHint: 'Teil 2 Klassiker (8–12 VP)',
      steps: [
        {
          num: '1',
          name: 'Aktiver vs. Passiver BA & Antagonismus benennen',
          mustHave: [
            'Passiver BA (Stützapparat: >200 Knochen / 10–15 %, Gelenke, Knorpel, Bänder, Menisken/Bandscheiben) vs. aktiver BA (~400 Muskeln / 40–65 %, Sehnen, Faszien, Sehnenscheiden, Schleimbeutel)',
            'Muskelantagonismus (Gegenspielerprinzip) erklären: Muskel kann nur kontrahieren, nie selbständig strecken → Agonist (Spieler) vs. Antagonist (Gegenspieler)'
          ],
          simpleMustHave: [
            'Passiv (Knochen/Bänder/Knorpel) vs. Aktiv (Muskeln/Sehnen/Faszien/Schleimbeutel) unterscheiden',
            'Gegenspielerprinzip: Agonist zieht, Antagonist lässt locker + macht Gegenbewegung'
          ]
        },
        {
          num: '2',
          name: 'Kontraktionsformen & DVZ auf Bewegung anwenden',
          mustHave: [
            'Isometrisch (statisch: Spannung, gleiche Länge), Konzentrisch (überwindend: Verkürzung, Ansatz & Ursprung nähern sich), Exzentrisch (nachgebend: aktiv länger & bremsend)',
            'Dehnungs-Verkürzungs-Zyklus (z. B. Basketball-Sprungwurf): exzentrisches Ausholen → kurzer Übergang (elastische Energie!) → konzentrischer Absprung'
          ],
          simpleMustHave: [
            'Isometrisch = halten · Konzentrisch = heben/springen · Exzentrisch = bremsen/ausholen',
            'Beim Sprungwurf (DVZ): kurzer Übergang speichert elastische Energie!'
          ]
        },
        {
          num: '3',
          name: 'Atmung, Herz-Kreislauf & Thermoregulation verknüpfen',
          mustHave: [
            'Atemweg + Diffusion in den Lungenbläschen (O₂ rein, CO₂ raus); Bauchatmung (Zwerchfell) & Brustatmung (Zwischenrippenmuskeln)',
            'Doppelter Kreislauf: Lungenkreislauf (rechts → Lungenarterie → Lunge → Lungenvenen → links) & Körperkreislauf (links → Muskeln → Venen → rechts); Systole (auspumpen) / Diastole (füllen)',
            'Belastungsanpassung: Atem- & Herzfrequenz steigen (von ca. 60–80/min bis aufs Dreifache), Blut transportiert extra Muskelwärme zur Kühlung zur Haut'
          ],
          simpleMustHave: [
            'O₂ geht in Lungenbläschen per Diffusion ins Blut; Arterie = weg vom Herzen, Vene = hin zum Herzen',
            'Systole pumpt aus, Diastole füllt; Puls steigt bis 3× und Blut kühlt über die Haut'
          ]
        }
      ],
      phrases: [
        {
          label: 'Dehnungs-Verkürzungs-Zyklus',
          text: 'Beim Basketball-Sprungwurf arbeitet die Oberschenkelvorderseite zunächst exzentrisch-bremsend unter Spannung, bevor nach einem möglichst kurzen Umkehrpunkt die konzentrische Verkürzung des Quadrizeps folgt und gespeicherte elastische Energie den Absprung verstärkt.',
          simpleText: 'Beim Ausholen arbeitet der Oberschenkel exzentrisch unter Spannung; danach folgt nach kurzem Übergang der konzentrische Absprung mit extra Federkraft.'
        },
        {
          label: 'Blutfluss Lunge & Körper',
          text: 'In der Systole pumpt das Herz sauerstoffarmes Blut aus der rechten Herzhälfte über die Lungenarterie zur Lunge, wo durch Diffusion CO₂ abgegeben und O₂ aufgenommen wird; über Lungenvenen gelangt es links zurück in den Körperkreislauf.',
          simpleText: 'In der Systole pumpt die rechte Herzhälfte O₂-armes Blut über die Lungenarterie zur Lunge; über Lungenvenen kommt es O₂-reich links zurück in den Körper.'
        }
      ],
      killers: [
        'Behaupten, ein Muskel könne sich selbst aktiv strecken (immer Antagonismus nennen!)',
        'Arterien pauschal als „sauerstoffreich“ definieren (Lungenarterie führt O₂-armes Blut vom Herzen weg!)',
        'Sehnen (aktiver BA) und Bänder (passiver BA) oder Systole und Diastole verwechseln'
      ]
    },
    {
      id: 'verletzung_praevention',
      part: 'teil2',
      operator: 'Fallanalyse (Verletzung & Prävention)',
      title: 'Sportverletzung diagnostizieren & Prävention ableiten',
      definition: 'Anhand von Unfallhergang und Symptomen die akute Verletzung präzise bestimmen, Ursachen analysieren und passende sportpraktische sowie organisatorische Präventionsmaßnahmen begründen.',
      simpleDefinition: 'Verletzung genau benennen, erklären was im Körper passiert ist – und zeigen, wie man sie verhindert.',
      vpHint: 'Typische Klausur-Anwendung (6–10 VP)',
      steps: [
        {
          num: '1',
          name: 'Verletzungsart exakt abgrenzen & Mechanismus nennen',
          mustHave: [
            'Prellung/Kontusion (direkter Schlag, Gefäßrisse/Bluterguss; am Knochen unter Knochenhaut)',
            'Verstauchung/Distorsion (Kopf springt raus & zurück, Kapsel/Band überdehnt) vs. Verrenkung/Luxation (Kopf bleibt draußen, Fehlstellung, unbeweglich)',
            'Knochenbruch/Fraktur (geschlossen vs. offen; Fehlstellung, Abweichung, Reibegeräusche) vs. Zerrung/Riss (Distension/Ruptur durch abrupte kurze Überdehnung)'
          ],
          simpleMustHave: [
            'Kontusion = Schlag + blauer Fleck · Distorsion = springt zurück · Luxation = bleibt ausgekugelt',
            'Fraktur = Knochenbruch (offen/geschlossen) · Distension/Ruptur = Faserriss durch ruckartige Überdehnung'
          ]
        },
        {
          num: '2',
          name: 'Ursachen, Prävention & Verantwortung konkret benennen',
          mustHave: [
            'Statistik einordnen: 48,0 % eigenes Verhalten & fehlende Fähigkeiten (vs. 19,8 % Wettkampf, 13,3 % andere, 11,6 % äußere Umstände)',
            'Sportpraktisch: Konditionstraining (Belastbarkeit), Koordination/Balancegeräte (Sturzschutz), gründliches Aufwärmen, eigenes Limit kennen',
            'Rahmen & Alter: Fair Play, sichere/gewartete Geräte, freie Hallenböden; bei Kindern Hauptverantwortung bei Trainern/Lehrern, später wachsende Eigenverantwortung',
            'Bei Kopfball-Fällen: Studienlage (24 h reversibel, Langzeit unzureichend erforscht) + UEFA/DFB (Ballgröße/Druck, Nacken stärken, Luftballons)'
          ],
          simpleMustHave: [
            '48,0 % liegt an uns selbst! Schutz: Aufwärmen, Kondition, Gleichgewicht (Balancegeräte), Limit kennen',
            'Bei Kindern tragen Trainer/Lehrer Hauptverantwortung · Kopfbälle: passende Bälle, Nackentraining, Luftballons'
          ]
        }
      ],
      phrases: [
        {
          label: 'Abgrenzung Gelenkverletzung',
          text: 'Da der Gelenkkopf beim Umknicken nur kurz aus der Gelenkpfanne heraussprang und sofort zurückglitt, liegt eine Verstauchung (Distorsion) mit Kapsel-Band-Überdehnung vor – bei bleibender Fehlstellung und Blockade wäre es eine Verrenkung (Luxation).',
          simpleText: 'Weil das Gelenk sofort zurückgesprungen ist, ist es eine Verstauchung (Distorsion). Bleibt es ausgekugelt und blockiert, wäre es eine Verrenkung (Luxation).'
        },
        {
          label: 'Präventions-Fazit',
          text: 'Weil 48,0 % aller Sportverletzungen auf eigenes Verhalten und fehlende Fähigkeiten zurückgehen, schützen konditionelles und koordinatives Training sowie gründliches Aufwärmen am wirksamsten – während Trainer und Lehrkräfte bei Kindern die Hauptverantwortung tragen.',
          simpleText: 'Da 48,0 % der Unfälle am eigenen Verhalten und Fähigkeiten liegen, helfen Aufwärmen, Kondition und Gleichgewicht am meisten – bei Kindern achten Trainer/Lehrer besonders darauf.'
        }
      ],
      killers: [
        'Verstauchung (springt zurück) und Verrenkung (bleibt draußen) verwechseln',
        'Fehlverhalten anderer (13,3 %) fälschlich als größte Verletzungsursache nennen statt eigenes Verhalten (48,0 %)',
        'Beim Thema Faszienrolle behaupten, sie könne Aufwärmen & Gleichgewichtstraining ersetzen'
      ]
    }
  ]
};
