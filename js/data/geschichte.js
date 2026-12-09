export const GESCHICHTE_DATA = {
  subjectId: 'geschichte',
  exams: [
    {
      id: 'j1_1',
      title: 'Klausur J 1.1',
      subtitle: 'Industrialisierung & Revolution 1848/49',
      totalVP: 30,
      topics: ['Daten (2 VP)', 'Statistik-Vergleich England/Deutschland (7 VP)', 'Quellenanalyse 1848/49 (8 VP)', 'Erörterung Scheitern 1848/49 (13 VP)']
    },
    {
      id: 'j1_2',
      title: 'Klausur J 1.2',
      subtitle: 'Novemberrevolution 1918/19 & Weimarer Republik',
      totalVP: 30,
      topics: ['Daten 1918–1939 (3 VP)', 'Quellenanalyse Rosa Luxemburg (19 VP)', 'Erörterung Parteien Weimar (8 VP)']
    }
  ],

  /* ============================================================
     1. QUELLEN-DETEKTIV (Interactive Primary Source Missions)
     ============================================================ */
  sources: [
    {
      id: 'verbruderung_1849',
      examId: 'j1_1',
      tag: 'Klausur J1.1 · M2 · 8 VP',
      title: 'Ursachen des Scheiterns der Revolution 1848/49',
      citation: 'Aus einem Artikel der Arbeiterzeitung „Die Verbrüderung“ vom 27. Juli 1849 (Heft 86, Leipzig 1849, S. 344)',
      vocab: [
        { term: 'Proletariat', meaning: 'Lohnarbeiterschaft ohne eigenes Produktionskapital.' },
        { term: 'Despot', meaning: 'Willkürlicher Alleinherrscher, der Menschen mit Gewalt unterdrückt.' },
        { term: 'Bourgeoisie', meaning: 'Wohlhabendes Besitzbürgertum (Fabrikanten, Bankiers, Kaufleute).' },
        { term: 'Kartätschen', meaning: 'Mit Metallkugeln gefüllte Artillerie-Munition gegen Menschenmengen.' }
      ],
      segments: [
        {
          id: 'v1',
          lines: 'Z. 1–3',
          text: 'Wer hat die Revolutionen der letzten Jahre gemacht, wer hat auf den Barrikaden gekämpft? Das Proletariat.'
        },
        {
          id: 'v2',
          lines: 'Z. 3–7',
          text: 'Wer sind die erbittersten Gegner der Revolutionen, an wessen Verrat, an wessen Feigheit sind alle jene großartigen Erhebungen der europäischen Nationen gescheitert?'
        },
        {
          id: 'v3',
          lines: 'Z. 7–14',
          text: 'Nicht der Trotz wahnsinniger Despoten, nicht die Gewaltherrschaft der fürstlichen Bayonette hat unsre Revolutionen vernichtet; die Bourgeoisie war es […], die ihrem Götzen, dem Geldsacke, Ehre, Freiheit, alles opferte, und mit dem Blute von Tausenden der edelsten Söhne des Vaterlandes ihren ekelhaften Sieg befestigte.'
        },
        {
          id: 'v4',
          lines: 'Z. 14–18',
          text: 'Deshalb traten sie sofort auf die Seite der fürstlichen Reaktion, von der sie hofften, dass sie auch sie mit Kartätschen [Munition] vor den drohenden Forderungen des beraubten, misshandelten Volkes schützen würde.'
        },
        {
          id: 'v5',
          lines: 'Z. 19–22',
          text: 'Die Geschichte unserer beiden letzten Jahre ist eine fortgesetzte ununterbrochene Kette feiger Verrätereien vonseiten jener Bourgeoisie.'
        },
        {
          id: 'v6',
          lines: 'Z. 22–26',
          text: 'Wäre dies nicht der Fall, hätte diese Bourgeoisie sich mit dem Kern des Volkes verbunden gegen die gottbegnadeten Standsrechtsfürsten, ich frage, wo wäre da noch ein fürstliches Individuum zu finden?'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Formal',
          type: 'choice',
          prompt: 'An wen richtet sich dieser Artikel vom 27. Juli 1849 und welcher Standort (Perspektive) wird vertreten?',
          options: [
            {
              text: 'An wohlhabende Fabrikanten (Bourgeoisie) aus neutral-liberaler Sicht',
              correct: false,
              feedback: 'Im Gegenteil: Die Bourgeoisie wird als Hauptfeind angegriffen.'
            },
            {
              text: 'An Arbeiter (Proletariat) aus klar parteiischer, arbeiterfreundlicher Perspektive',
              correct: true,
              feedback: 'Volle VP! „Die Verbrüderung“ war das Blatt der Allgemeinen Deutschen Arbeiterverbrüderung – der Autor spricht direkt aus Sicht des Proletariats.'
            },
            {
              text: 'An die Fürsten im Deutschen Bund als offizielle Regierungserklärung',
              correct: false,
              feedback: 'Fürsten werden im Text abwertend als „wahnsinnige Despoten“ bezeichnet.'
            }
          ]
        },
        {
          step: 'Schritt 2 · Beweis im Text',
          type: 'highlight',
          prompt: 'Klicke auf den Textabschnitt, in dem der Autor die Schuldfrage klar beantwortet und der Bourgeoisie reine Geldgier („Götzen, dem Geldsacke“) vorwirft.',
          targetSegmentId: 'v3',
          successFeedback: 'Treffer! In Z. 7–14 entlastet der Autor rhetorisch sogar die Fürsten, um die volle Schuld der Bourgeoisie und ihrem „Götzen, dem Geldsacke“ zuzuschreiben.',
          hint: 'Suche nach der Metapher mit dem Geld und dem Kontrast „Nicht der Trotz … sondern die Bourgeoisie“.'
        },
        {
          step: 'Schritt 3 · Sprache & Wirkung',
          type: 'highlight',
          prompt: 'Klicke auf die Stelle, an der der Autor im Konjunktiv (Irrealis) + rhetorischer Frage behauptet, die Revolution hätte leicht siegen können.',
          targetSegmentId: 'v6',
          successFeedback: 'Stark! Durch „Wäre dies nicht der Fall … wo wäre da noch ein fürstliches Individuum zu finden?“ (Z. 22–26) verstärkt er die Empörung: Der Sieg wäre greifbar gewesen – hätte die Bourgeoisie nicht verraten.',
          hint: 'Schau ganz ans Ende der Quelle (Z. 22–26).'
        },
        {
          step: 'Schritt 4 · Gesamtaussage & Schuldfrage',
          type: 'choice',
          prompt: 'Welche kurze Gesamtaussage trifft Teilaufgabe 3c (Schuldfrage + Standort) am präzisesten?',
          options: [
            {
              text: 'Der Autor erklärt neutral, dass sowohl Fürsten als auch Arbeiter taktische Fehler gemacht haben.',
              correct: false,
              feedback: 'Der Autor ist keineswegs neutral und gibt den Arbeitern keinerlei Schuld.'
            },
            {
              text: 'Aus Sicht des Proletariats trägt allein die feige, geldgierige Bourgeoisie die Schuld am Scheitern der Revolution, weil sie sich aus Angst vor sozialen Forderungen mit den Fürsten verbündete.',
              correct: true,
              feedback: 'Perfekte 3c-Antwort! Du benennst Schuldfrage, Motiv (Angst um Eigentum/Geld) UND den proletarischen Standort des Verfassers.'
            },
            {
              text: 'Die Revolution scheiterte vor allem an den überlegenen Waffen („Bayonette“) der Fürsten.',
              correct: false,
              feedback: 'Vorsicht: Der Text sagt explizit „Nicht … die fürstlichen Bayonette“!'
            }
          ]
        }
      ]
    },
    {
      id: 'luxemburg_1918',
      examId: 'j1_2',
      tag: 'Klausur J1.2 · M1 · 19 VP',
      title: 'Rosa Luxemburg: „Die Nationalversammlung“',
      citation: 'Artikel von Rosa Luxemburg in „Die Rote Fahne“ (Spartakusbund) vom 20.11.1918',
      vocab: [
        { term: 'Die Rote Fahne', meaning: 'Zeitung des linksrevolutionären Spartakusbundes (später KPD), erschienen in Berlin.' },
        { term: 'Junker', meaning: 'Oft abwertend gemeinte Bezeichnung für adlige Großgrundbesitzer (v.a. in Preußen).' },
        { term: 'Kretinismus', meaning: 'Damals gebräuchliche, stark abwertende Bezeichnung für geistige Beschränktheit.' },
        { term: 'Nationalversammlung', meaning: 'Vom Volk gewähltes Parlament zur Ausarbeitung einer demokratischen Verfassung (Gegenmodell zur Räterepublik).' }
      ],
      segments: [
        {
          id: 'l1',
          lines: 'Z. 1–7',
          text: 'Von der „Deutschen Tageszeitung“, der „Vossischen“ und dem „Vorwärts“ bis zur unabhängigen „Freiheit“ ertönt ein einmütiger Ruf nach der Nationalversammlung und ein ebenso einmütiger Angstschrei vor der Idee: die Macht in die Hände der Arbeiterklasse.'
        },
        {
          id: 'l2',
          lines: 'Z. 8–17',
          text: 'Das ganze „Volk“, die ganze „Nation“ soll dazu berufen werden, über die weiteren Schicksale der Revolution durch Mehrheitsbeschluss zu entscheiden. […] Auch unabhängige Führer stellen sich in dieser entscheidenden Frage mit den Wächtern des Kapitals in Reih und Glied. Sie wollen der Revolution […] die Gewaltanwendung, den Bürgerkrieg mit all seinen Schrecken ersparen.'
        },
        {
          id: 'l3',
          lines: 'Z. 18–26',
          text: 'Kleinbürgerliche Illusionen! Sie stellen sich den Verlauf der gewaltigsten sozialen Revolution, seit die Menschheit besteht, in der Form vor, dass verschiedene Gesellschaftsklassen zusammenkommen, eine schöne ruhige und „würdige“ Diskussion miteinander pflegen, sodann eine Abstimmung […] veranstalten.'
        },
        {
          id: 'l4',
          lines: 'Z. 26–35',
          text: 'Wenn dann die Kapitalistenklasse sieht, dass sie in der Minderheit ist, erklärt sie als wohldisziplinierte parlamentarische Partei mit einem Seufzer: Nichts zu machen! Wir sehen, dass wir überstimmt worden sind. Wohlan, wir fügen uns und übergeben unsere gesamten Ländereien, Fabriken, Bergwerke, alle unsere feuersicheren Kassen und schönen Profite den Arbeitern.'
        },
        {
          id: 'l5',
          lines: 'Z. 36–51',
          text: 'Diese Herren Junker und Kapitalisten sind nur so lange ruhig, solange die Revolution brav ist, d. h. solange der Lebensnerv, die Schlagader der bürgerlichen Klassenherrschaft: das kapitalistische Privateigentum, das Lohnverhältnis, der Profit, unbehelligt bleibt. Geht es dem Profit an den Kragen, wird das Privateigentum ans Messer geliefert, dann hört die Gemütlichkeit auf. […] Wenn die Bourgeoisie ins Herz getroffen wird – und ihr Herz schlägt im Kassenschrank – wird sie auf Tod und Leben um ihre Herrschaft ringen.'
        },
        {
          id: 'l6',
          lines: 'Z. 52–68',
          text: 'Denn Bürgerkrieg ist nur ein anderer Name für Klassenkampf, und der Gedanke, den Sozialismus ohne Klassenkampf, durch parlamentarischen Mehrheitsbeschluss einführen zu können, ist eine lächerliche kleinbürgerliche Illusion. Was gewinnt man also durch diesen feigen Umweg der Nationalversammlung? Man stärkt die Position der Bourgeoisie, man schwächt und verwirrt durch leere Illusionen das Proletariat […] um sie zu einer bürgerlich demokratischen Revolution zu entmannen.'
        },
        {
          id: 'l7',
          lines: 'Z. 69–78',
          text: 'Wer heute zur Nationalversammlung greift, schraubt die Revolution bewusst oder unbewusst auf das historische Stadium bürgerlicher Revolutionen zurück […]. Keine Ausflüchte, keine Zweideutigkeiten, – die Würfel müssen fallen. Der parlamentarische Kretinismus war gestern eine Schwäche, ist heute eine Zweideutigkeit, wird morgen ein Verrat am Sozialismus sein.'
        }
      ],
      missions: [
        {
          step: 'Schritt 1 · Formal (Lehrer-Falle!)',
          type: 'choice',
          prompt: 'An wen genau ist Luxemburgs Artikel in „Die Rote Fahne“ (20.11.1918) gerichtet?',
          options: [
            {
              text: 'Allgemein an alle Arbeiter und Bürger in Deutschland',
              correct: false,
              feedback: 'Achtung, echte Klausur-Korrektur! „Arbeiter“ allein wurde als zu ungenau (ug) markiert.'
            },
            {
              text: 'Gezielt an linksrevolutionäre Kräfte / Anhänger des Spartakusbundes',
              correct: true,
              feedback: 'Exakt! Die Rote Fahne war das Kampfblatt des Spartakusbundes – sie richtete sich an linksrevolutionäre Kräfte, um sie gegen die Nationalversammlung zu mobilisieren.'
            },
            {
              text: 'An die Redaktionen der „Vossischen Zeitung“ und des „Vorwärts“',
              correct: false,
              feedback: 'Diese Zeitungen werden im Artikel als politische Gegner kritisiert, nicht als Zielgruppe angesprochen.'
            }
          ]
        },
        {
          step: 'Schritt 2 · Sprachanalyse (Ironie)',
          type: 'highlight',
          prompt: 'Klausur-Auftrag: „Gehen Sie an einem Beispiel auf die Sprache Luxemburgs ein.“ Klicke auf die Passage mit beißender Ironie / fiktiver direkter Rede der Kapitalisten!',
          targetSegmentId: 'l4',
          successFeedback: 'Genial gefunden! In Z. 26–35 lässt Luxemburg die Kapitalisten ironisch seufzen („Nichts zu machen! … Wohlan, wir fügen uns“), um die Vorstellung einer friedlichen Enteignung per Abstimmung der Lächerlichkeit preiszugeben.',
          hint: 'Suche die Stelle, an der die Kapitalisten scheinbar brav „Nichts zu machen!“ sagen.'
        },
        {
          step: 'Schritt 3 · Metaphern-Check',
          type: 'highlight',
          prompt: 'Klicke auf die Textstelle mit den drastischen Körper- und Gewaltmetaphern („Schlagader“, „ans Messer geliefert“, „Herz schlägt im Kassenschrank“).',
          targetSegmentId: 'l5',
          successFeedback: 'Volle Punktzahl! Die Metapher „ihr Herz schlägt im Kassenschrank“ (Z. 47) verdichtet Luxemburgs Argument: Für Kapitalisten ist Profit überlebenswichtig – sie werden ihn niemals kampflos abgeben.',
          hint: 'Schau in die Mitte des Textes (Z. 36–51).'
        },
        {
          step: 'Schritt 4 · Historischer Kontext',
          type: 'choice',
          prompt: 'Welche historischen Fakten MÜSSEN im 3. Analyseschritt (Historischer Kontext) unbedingt vorkommen?',
          options: [
            {
              text: '9.11.1918 (Novemberrevolution), Übergangsregierung (Rat der Volksbeauftragten aus MSPD/USPD), Streit: parlamentarische Nationalversammlung vs. sozialistische Räterepublik',
              correct: true,
              feedback: '100% Klausur-Treffer! Genau diese Anker (9.11.1918, Übergangsregierung, Räterepublik vs. Nationalversammlung) wurden am Rand eingefordert.'
            },
            {
              text: 'Weltwirtschaftskrise 1929, Präsidialkabinette und Machtergreifung Hitlers 1933',
              correct: false,
              feedback: 'Das liegt über 10 Jahre später! Der Artikel stammt vom 20. November 1918 – nur 11 Tage nach dem 9.11.1918.'
            },
            {
              text: 'Paulskirchenverfassung 1849 und Industrialisierung in England',
              correct: false,
              feedback: 'Falsche Epoche – das war Thema in Klausur J1.1.'
            }
          ]
        },
        {
          step: 'Schritt 5 · Zuspitzung (Klimax)',
          type: 'highlight',
          prompt: 'Finde den Schlussabschnitt, in dem Luxemburg mit einer dreistufigen Steigerung (Klimax) Druck aufbaut („gestern … heute … morgen“).',
          targetSegmentId: 'l7',
          successFeedback: 'Boom! „gestern eine Schwäche, ist heute eine Zweideutigkeit, wird morgen ein Verrat am Sozialismus sein“ (Z. 76–78) + „die Würfel müssen fallen“ erzeugen maximale Handlungsdringlichkeit.',
          hint: 'Letzter Absatz der Quelle (Z. 69–78).'
        }
      ]
    }
  ],

  /* ============================================================
     2. ERÖRTERUNGS-WAAGE (Pro / Contra / Falle + Fazit Builder)
     ============================================================ */
  eroerterungen: [
    {
      id: 'rev_1848',
      examId: 'j1_1',
      vp: 13,
      question: 'Erörtern Sie, ob die Revolution 1848/49 gescheitert ist oder nicht.',
      sideLabels: {
        pro: 'Pro (Gescheitert)',
        contra: 'Contra (Teilerfolge)',
        trap: 'Falle / Historisch falsch'
      },
      cards: [
        {
          id: 'e1',
          text: 'Die Gegenrevolution siegte; radikale Demokraten wurden verfolgt, verhaftet oder vertrieben.',
          category: 'pro',
          explanation: 'Kurzfristig setzten sich die alten fürstlichen Mächte militärisch durch.'
        },
        {
          id: 'e2',
          text: 'Bauernbefreiung: Die Bauern wurden endgültig von Grundherrschaft und Feudallasten befreit.',
          category: 'contra',
          explanation: 'Starkes Contra-Argument! Die Abschaffung der feudalen Abhängigkeiten blieb dauerhaft bestehen.'
        },
        {
          id: 'e3',
          text: 'Die Paulskirchenverfassung diente später als Vorlage für die Weimarer Verfassung (1919) und das Grundgesetz (1949).',
          category: 'contra',
          explanation: 'Langfristiger Erfolg: Grundrechte, Gewaltenteilung und Föderalismus wirkten bis heute fort.'
        },
        {
          id: 'e4',
          text: 'In der Paulskirchenverfassung von 1849 hatte der Kaiser ein absolutes Veto-Recht über den Bundesrat und entschied allein.',
          category: 'trap',
          explanation: 'KLAUSUR-FALLE! Das war die Reichsverfassung von 1871 (und selbst dort nicht allein) – 1849 hatte der Kaiser nur ein aufschiebendes Veto und lehnte die Krone ab!'
        },
        {
          id: 'e5',
          text: 'Es entstand kein deutscher Nationalstaat (Friedrich Wilhelm IV. lehnte die Kaiserkrone ab).',
          category: 'pro',
          explanation: 'Zentrales Ziel der Revolution („Einheit“) wurde 1849 klar verfehlt.'
        },
        {
          id: 'e6',
          text: 'Soziale Gleichheit wurde nicht erreicht und Frauen blieben weiterhin komplett vom Wahlrecht ausgeschlossen.',
          category: 'pro',
          explanation: 'Wichtige Differenzierung: Sowohl Arbeiter/Bauern als auch Frauen gingen politisch leer aus.'
        },
        {
          id: 'e7',
          text: 'Erste politische Parteien, Vereine und eine politische Öffentlichkeit entstanden dauerhaft.',
          category: 'contra',
          explanation: 'Die Politisierung der Gesellschaft ließ sich nach 1848/49 nicht mehr rückgängig machen.'
        },
        {
          id: 'e8',
          text: 'Selbst Preußen erhielt eine (wenn auch eingeschränkte) Verfassung („oktroyierte Verfassung“).',
          category: 'contra',
          explanation: 'Ein bleibender Schritt weg vom reinen Absolutismus hin zum Konstitutionalismus.'
        }
      ],
      fazitQuiz: {
        prompt: 'Wähle das beste begründete Fazit (ohne Punktabzug wegen „ug – ungenau“!):',
        options: [
          {
            text: 'Abschließend kann man sagen, dass die Revolution gescheitert ist, weil manche Bevölkerungsgruppen mit den Ergebnissen nicht zufrieden waren.',
            correct: false,
            feedback: 'Lehrer-Kritik: „ug – Welche Bevölkerungsgruppen? Konkrete Beispiele nennen!“ Außerdem fehlt die langfristige Perspektive.'
          },
          {
            text: 'Aus zeitgenössischer Sicht scheiterte die Revolution 1848/49 weitgehend, da weder ein Nationalstaat entstand noch die Forderungen von Arbeitern, radikalen Demokraten und Frauen erfüllt wurden. Langfristig war sie jedoch ein wichtiger Wegbereiter, weil Bauernbefreiung sowie Grundrechts- und Verfassungsideen (Paulskirche) bis ins Grundgesetz fortwirken – auch wenn ein über hundertjähriger Prozess dem Charakter einer schnellen Revolution widerspricht.',
            correct: true,
            feedback: '13/13 VP Niveau! Differenzierung nach kurzfristig vs. langfristig, konkrete Gruppen & Beispiele genannt, klares abwägendes Urteil.'
          },
          {
            text: 'Die Revolution war ein voller Erfolg, weil Deutschland danach sofort eine freie Demokratie mit Wahlrecht für alle wurde.',
            correct: false,
            feedback: 'Historisch falsch: Eine parlamentarische Demokratie mit Frauenwahlrecht entstand erst 1918/19 in der Weimarer Republik.'
          }
        ]
      }
    },
    {
      id: 'weimar_parteien',
      examId: 'j1_2',
      vp: 8,
      question: 'Erörtern Sie, inwiefern die Parteien der Weimarer Republik als Stützen der Demokratie bezeichnet werden können.',
      sideLabels: {
        pro: 'Pro (Stützen)',
        contra: 'Contra (Schwächung)',
        trap: 'Falle / Zu einseitig'
      },
      cards: [
        {
          id: 'w1',
          text: 'Die „Weimarer Koalition“ (SPD, Zentrum, DDP) trug die Verfassung aktiv und schuf die Grundlagen der Republik.',
          category: 'pro',
          explanation: 'UNBEDINGT nennen! Die Lehrkraft vermerkte extra „Weimarer Koalition“ am Rand.'
        },
        {
          id: 'w2',
          text: 'Durch den Parteienpluralismus konnten erstmals vielfältige gesellschaftliche Interessen demokratisch im Parlament vertreten werden.',
          category: 'pro',
          explanation: 'Grundfunktion von Parteien in einer parlamentarischen Demokratie.'
        },
        {
          id: 'w3',
          text: 'Im Krisenjahr 1923 (Ruhrbesetzung, Hyperinflation) bewiesen demokratische Parteien inklusive DVP (Stresemann) Handlungsfähigkeit und retteten die Republik.',
          category: 'pro',
          explanation: 'Starkes konkretes historisches Beispiel für pro-demokratische Krisenbewältigung!'
        },
        {
          id: 'w4',
          text: 'Da es keine 5%-Hürde gab, zersplitterte das Parlament – stabile Mehrheiten und Kompromisse wurden extrem erschwert.',
          category: 'contra',
          explanation: 'Strukturelles Kernproblem: häufige Regierungswechsel schwächten das Vertrauen in die Demokratie.'
        },
        {
          id: 'w5',
          text: 'Verfassungsfeindliche Parteien von links (KPD) und rechts (DNVP, NSDAP) bekämpften die Demokratie offen von innen und gewannen ab 1930 stark an Macht.',
          category: 'contra',
          explanation: 'Wichtig: Nicht nur die NSDAP nennen! Immer das gesamte Spektrum (auch KPD und DNVP) einbeziehen.'
        },
        {
          id: 'w6',
          text: 'In der Weimarer Republik gab es eigentlich nur die NSDAP als problematische Partei, alle anderen Parteien waren fest demokratisch.',
          category: 'trap',
          explanation: 'KLAUSUR-FALLE! Auch KPD (linksradikal) und DNVP (nationalkonservativ/monarchistisch) lehnten die Weimarer Demokratie ab.'
        },
        {
          id: 'w7',
          text: 'Fehlende Kompromissbereitschaft der Demokraten (z. B. Bruch der Großen Koalition 1930 über die Arbeitslosenversicherung) öffnete den Weg zu Präsidialkabinetten.',
          category: 'contra',
          explanation: 'Zeigt, dass selbst demokratische Parteien in Krisen die Verantwortung scheuten.'
        }
      ],
      fazitQuiz: {
        prompt: 'Welches Urteil beantwortet die Lehrer-Rückfragen („Welche Parteien? Welche Richtungen? Wie standen sie zur Demokratie?“) am besten?',
        options: [
          {
            text: 'Die Parteien können nur teilweise als Stützen der Demokratie bezeichnet werden: Während die Parteien der Weimarer Koalition (SPD, Zentrum, DDP) und zeitweise die DVP die Republik trugen und Krisen wie 1923 meisterten, schwächten Parteienzersplitterung, mangelnde Kompromissbereitschaft sowie erstarkende Verfassungsfeinde von rechts (DNVP, NSDAP) und links (KPD) die Demokratie entscheidend.',
            correct: true,
            feedback: 'Perfekt! Alle politischen Lager konkret benannt, Pro & Contra sauber abgewogen.'
          },
          {
            text: 'Die Parteien waren insgesamt keine Stützen, weil die NSDAP im Parlament saß und die Demokratie abschaffte.',
            correct: false,
            feedback: 'Zu pauschal! Du blendest die Leistung der Weimarer Koalition (SPD, Zentrum, DDP) und die Rolle von KPD/DNVP aus.'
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
      { id: 's1', label: '1. Formale Beschreibung', desc: 'Titel, Quelle (unbekannt), Darstellungsform (Tabelle), Zeitraum (ca. 1700–1850 in 50-Jahres-Schritten), Einheiten (Mio. absolut & Zuwachs in % zum vorherigen Zeitpunkt).' },
      { id: 's2', label: '2. Gemeinsamkeiten & Trends beschreiben', desc: 'In beiden Ländern wächst die Bevölkerung über den gesamten Zeitraum stetig an.' },
      { id: 's3', label: '3. Konkreter Vergleich (Absolut vs. Relativ)', desc: 'England bleibt absolut deutlich größer (21,0 → 29,6 Mio., 1850 noch fast doppelt so groß), aber Deutschland wächst relativ viel dynamischer (fast Verdreifachung 5,5 → 16,3 Mio., v.a. 1800–1850 mit +91,8%; Englands Zuwachsrate sinkt 1750–1800 sogar leicht um 0,8 Prozentpunkte).' },
      { id: 's4', label: '4. Abschließendes Fazit', desc: 'Zusammenfassung der Kernentwicklung – IMMER ganz am Ende, niemals vor dem Vergleich!' }
    ],
    quickChecks: [
      {
        question: 'Worauf beziehen sich die Prozentangaben „Zuwachs in %“ (z. B. 46,6 % um 1800 in Deutschland)?',
        options: [
          { text: 'Auf den Ausgangswert um 1700', correct: false, feedback: 'Vorsicht – genau das hat Jana in ihrer Klausur durchgestrichen und korrigiert! 5,8 × 1,466 ≈ 8,5!' },
          { text: 'Auf den jeweils vorherigen Zeitpunkt (50 Jahre zuvor)', correct: true, feedback: 'Genau! 5,8 Mio. → 8,5 Mio. sind +2,7 Mio., also +46,6% gegenüber 1750.' }
        ]
      },
      {
        question: 'Welche Aussage vergleicht absolute UND relative Zahlen korrekt?',
        options: [
          { text: 'Deutschland hatte 1850 mehr Einwohner als England, weil der prozentuale Zuwachs viel höher war.', correct: false, feedback: 'Falle! Relativ wuchs Deutschland viel stärker (+91,8%), absolut hatte England 1850 mit 29,6 Mio. aber fast doppelt so viele Einwohner wie Deutschland (16,3 Mio.).' },
          { text: 'Obwohl sich Deutschlands Bevölkerung von 1700 bis 1850 fast verdreifachte, lebten 1850 in England absolut gesehen immer noch knapp doppelt so viele Menschen (29,6 vs. 16,3 Mio.).', correct: true, feedback: 'Top-Vergleich! Genau diese Spannung zwischen absolutem Niveau und relativem Wachstum bringt volle VP.' }
        ]
      },
      {
        question: 'Was war die besondere Auffälligkeit in England zwischen 1750 und 1800?',
        options: [
          { text: 'Die Bevölkerung sank absolut.', correct: false, feedback: 'Nein! Sie stieg von 23,0 auf 25,0 Mio. (+2,0 Mio.).' },
          { text: 'Die Bevölkerung wuchs weiter, aber die prozentuale Zuwachsrate sank leicht von 9,5 % auf 8,7 %.', correct: true, feedback: 'Adlerauge! Solche Details (Wachstumsrate vs. Bestand) beeindrucken jede Geschichtslehrkraft.' }
        ]
      }
    ]
  },

  /* ============================================================
     4. WEIMARER PARTEIENSPEKTRUM (Klausur J1.2 Lehrer-Fokus!)
     ============================================================ */
  weimarParties: [
    {
      id: 'kpd',
      name: 'KPD',
      fullName: 'Kommunistische Partei Deutschlands',
      position: 'linksradikal',
      stance: 'feind',
      hint: 'Entstand aus dem Spartakusbund (Rosa Luxemburg) – wollte eine Räterepublik nach sowjetischem Vorbild.'
    },
    {
      id: 'spd',
      name: 'SPD',
      fullName: 'Sozialdemokratische Partei Deutschlands',
      position: 'mitte-links',
      stance: 'koalition',
      hint: 'Stärkste Stütze der parlamentarischen Republik – Kern der Weimarer Koalition.'
    },
    {
      id: 'ddp',
      name: 'DDP',
      fullName: 'Deutsche Demokratische Partei',
      position: 'mitte',
      stance: 'koalition',
      hint: 'Linksliberal, klar verfassungstreu – Teil der Weimarer Koalition.'
    },
    {
      id: 'zentrum',
      name: 'Zentrum',
      fullName: 'Deutsche Zentrumspartei',
      position: 'mitte',
      stance: 'koalition',
      hint: 'Katholische Volkspartei der Mitte – fast durchgängig an demokratischen Regierungen beteiligt (Weimarer Koalition).'
    },
    {
      id: 'dvp',
      name: 'DVP',
      fullName: 'Deutsche Volkspartei',
      position: 'mitte-rechts',
      stance: 'vernunft',
      hint: 'Rechtsliberal (Gustav Stresemann) – anfangs monarchistisch, dann „Vernunftrepublikaner“.'
    },
    {
      id: 'dnvp',
      name: 'DNVP',
      fullName: 'Deutschnationale Volkspartei',
      position: 'rechts',
      stance: 'feind',
      hint: 'Nationalkonservativ, antidemokratisch – wollte die Monarchie zurück und paktierte später mit Hitler.'
    },
    {
      id: 'nsdap',
      name: 'NSDAP',
      fullName: 'Nationalsozialistische Deutsche Arbeiterpartei',
      position: 'rechtsextrem',
      stance: 'feind',
      hint: 'Rechtsextrem, antisemitisch, Führerprinzip – zerstörte die Republik von innen.'
    }
  ],

  /* ============================================================
     5. DATEN- & FAKTEN-SPRINT + ZEITSTRAHL
     ============================================================ */
  sprintQuestions: [
    {
      id: 'q1',
      examId: 'j1_1',
      category: 'Daten (J1.1)',
      question: 'Wann lagen die Anfänge der Industrialisierung in England? (Achte auf die exakte Formulierung!)',
      options: ['1780er Jahre', 'Exakt 1780', '1830er Jahre', '1750er Jahre'],
      answer: 0,
      explanation: 'Die Lehrkraft zog bei „1780“ einen halben Punkt ab! Korrekt ist „1780er Jahre“ (Epochenbeginn = Jahrzehnt).'
    },
    {
      id: 'q2',
      examId: 'j1_1',
      category: 'Daten (J1.1)',
      question: 'Wann lagen die Anfänge der Industrialisierung in Deutschland?',
      options: ['1780er Jahre', '1830er Jahre', '1848/49', '1871'],
      answer: 1,
      explanation: 'In Deutschland setzte die Industrialisierung rund 50 Jahre nach England ein: in den 1830er Jahren (z. B. erste Eisenbahn 1835).'
    },
    {
      id: 'q3',
      examId: 'j1_2',
      category: 'Daten (J1.2)',
      question: 'Welcher Zeitraum steht für „Durchbruch und Scheitern der jungen parlamentarischen Demokratien in Europa“?',
      options: ['1914 bis 1918', '1918 bis 1939', '1848 bis 1918', '1919 bis 1933'],
      answer: 1,
      explanation: 'Zwischenkriegszeit 1918 bis 1939 (nach dem Ersten bis zum Beginn des Zweiten Weltkriegs).'
    },
    {
      id: 'q4',
      examId: 'j1_2',
      category: 'Daten (J1.2)',
      question: 'Wann fand der Höhepunkt der Novemberrevolution in Deutschland (Ausrufung der Republik) statt?',
      options: ['20.11.1918', '9.11.1918', '11.08.1919', '27.07.1849'],
      answer: 1,
      explanation: 'Am 9. November 1918 dankte Kaiser Wilhelm II. ab; Scheidemann rief die parlamentarische Republik aus, Liebknecht die sozialistische.'
    },
    {
      id: 'q5',
      examId: 'j1_2',
      category: 'Daten (J1.2)',
      question: 'Was geschah im August 1919? (Achte auf das exakte Verb!)',
      options: [
        'Inkrafttreten der Verfassung der Weimarer Republik',
        'Ausrufung der Republik durch Scheidemann',
        'Gründung der Paulskirche',
        'Beginn der Hyperinflation'
      ],
      answer: 0,
      explanation: 'Am 11. August 1919 trat die Weimarer Reichsverfassung in Kraft (beschlossen wurde sie bereits am 31. Juli 1919).'
    },
    {
      id: 'q6',
      examId: 'j1_1',
      category: 'Begriffe (J1.1)',
      question: 'Was meint die Quelle „Die Verbrüderung“ (1849) mit „Bourgeoisie“?',
      options: [
        'Die adligen Fürsten und Monarchen',
        'Das wohlhabende Besitzbürgertum (Fabrikanten, Kapitalbesitzer)',
        'Die lohnabhängigen Fabrikarbeiter',
        'Die aufständischen Bauern'
      ],
      answer: 1,
      explanation: 'Bourgeoisie = Besitzbürgertum; Gegenbegriff in der Quelle ist das Proletariat (Arbeiterschaft).'
    },
    {
      id: 'q7',
      examId: 'j1_2',
      category: 'Begriffe (J1.2)',
      question: 'Welche drei Parteien bildeten die „Weimarer Koalition“?',
      options: [
        'SPD, Zentrum, DDP',
        'SPD, KPD, USPD',
        'DVP, DNVP, NSDAP',
        'Zentrum, DVP, DNVP'
      ],
      answer: 0,
      explanation: 'Merksatz: SPD + Zentrum + DDP = die verfassungstreue Weimarer Koalition!'
    },
    {
      id: 'q8',
      examId: 'j1_2',
      category: 'Kontext (J1.2)',
      question: 'Was bezeichnete man in der Weimarer Republik als das „Krisenjahr 1923“?',
      options: [
        'Weltwirtschaftskrise und Massenarbeitslosigkeit',
        'Ruhrbesetzung, Hyperinflation und Hitler-Putsch',
        'Ausbruch des Ersten Weltkriegs',
        'Scheitern der Paulskirchenverfassung'
      ],
      answer: 1,
      explanation: '1923 war das erste große Krisenjahr (Ruhrkampf, Hyperinflation, Umsturzversuche) – das die Demokratie jedoch überstand!'
    },
    {
      id: 'q9',
      examId: 'j1_2',
      category: 'Quelle (J1.2)',
      question: 'Wofür stand die Zeitung „Die Rote Fahne“ (20.11.1918)?',
      options: [
        'Zentralorgan der MSPD (Friedrich Ebert)',
        'Kampfblatt des Spartakusbundes (später KPD, u.a. Rosa Luxemburg)',
        'Konservative Zeitung der Großgrundbesitzer (Junker)',
        'Arbeiterzeitung der Revolution 1848/49'
      ],
      answer: 1,
      explanation: 'Die Rote Fahne war die Zeitung des Spartakusbundes (Berlin) – der „Vorwärts“ war dagegen das Blatt der MSPD.'
    },
    {
      id: 'q10',
      examId: 'j1_1',
      category: '1848/49 (J1.1)',
      question: 'Welche deutsche Verfassung entstand in der Revolution 1848/49 in Frankfurt?',
      options: [
        'Die Paulskirchenverfassung',
        'Die Weimarer Reichsverfassung',
        'Die Bismarcksche Reichsverfassung',
        'Das Grundgesetz'
      ],
      answer: 0,
      explanation: 'Die Paulskirchenverfassung (März 1849) enthielt bereits Grundrechte und Gewaltenteilung – trat aber nie in Kraft.'
    }
  ],

  timelineEvents: [
    { id: 't1', year: '1780er', label: 'Anfänge der Industrialisierung in England', order: 1 },
    { id: 't2', year: '1830er', label: 'Anfänge der Industrialisierung in Deutschland', order: 2 },
    { id: 't3', year: 'März 1848–1849', label: 'Revolution 1848/49 & Paulskirchenverfassung', order: 3 },
    { id: 't4', year: '27.07.1849', label: 'Artikel „Die Verbrüderung“ zum Scheitern der Revolution', order: 4 },
    { id: 't5', year: '9.11.1918', label: 'Novemberrevolution & Ausrufung der Republik', order: 5 },
    { id: 't6', year: '20.11.1918', label: 'Rosa Luxemburg: „Die Nationalversammlung“ (Die Rote Fahne)', order: 6 },
    { id: 't7', year: '11.08.1919', label: 'Inkrafttreten der Weimarer Reichsverfassung', order: 7 },
    { id: 't8', year: '1923', label: 'Krisenjahr (Ruhrbesetzung & Hyperinflation)', order: 8 }
  ],

  /* ============================================================
     6. PUNKTE-RETTER / FEHLER-RADAR (Real Exam Deductions!)
     ============================================================ */
  mistakeRadar: [
    {
      id: 'm1',
      examId: 'j1_1',
      badge: 'Klausur J1.1 · −0,5 VP',
      title: 'Daten-Falle: Jahr statt Jahrzehnt',
      snippet: '„1a) Anfänge der Industrialisierung in England: 1780\n1b) Anfänge der Industrialisierung in Deutschland: 1830“',
      question: 'Warum hat die Lehrkraft hier einen halben Punkt abgezogen?',
      options: [
        { text: 'Die Jahreszahlen liegen 100 Jahre daneben.', correct: false },
        { text: 'Es fehlt „-er Jahre“ (1780er Jahre / 1830er Jahre), weil die Industrialisierung ein Prozess und kein einzelner Tag war.', correct: true },
        { text: 'England und Deutschland wurden vertauscht.', correct: false }
      ],
      takeaway: 'Bei Epochen- und Prozessanfängen (wie Industrialisierung) immer das Jahrzehnt schreiben: „1780er Jahre“, „1830er Jahre“!'
    },
    {
      id: 'm2',
      examId: 'j1_1',
      badge: 'Klausur J1.1 · −0,5 VP',
      title: 'Statistik-Falle: Fazit vor dem Vergleich',
      snippet: '„Abschließend lässt sich schon sagen, dass Deutschland stärker wächst. Im Vergleich dazu lag England 1750 bei 23 Mio. …“',
      question: 'Welcher Strukturfehler wird am Rand mit „Fazit vor Vergleich“ angestrichen?',
      options: [
        { text: 'Die Zahlen dürfen nicht gerundet werden.', correct: false },
        { text: 'Die Schlussfolgerung wird vorweggenommen, statt erst sauber zu vergleichen und am Ende ein Fazit zu ziehen.', correct: true },
        { text: 'Man darf bei Statistiken gar kein Fazit schreiben.', correct: false }
      ],
      takeaway: 'Goldene Reihenfolge bei „Vergleichen“: 1. Formale Beschreibung → 2. Systematischer Vergleich (mit Zahlen!) → 3. Kurzes Fazit ganz am Schluss.'
    },
    {
      id: 'm3',
      examId: 'j1_1',
      badge: 'Klausur J1.1 · Verwechslung',
      title: 'Verfassungs-Falle: 1849 vs. 1871',
      snippet: '„In der Paulskirchenverfassung hatten die Fürsten noch viel Macht: So hatte der Kaiser ein Veto-Recht für Gesetzesvorschläge …“',
      question: 'Welche historische Verwechslung hat die Lehrkraft am Rand notiert?',
      options: [
        { text: 'Das beschreibt eher das Deutsche Kaiserreich (Verfassung von 1871), nicht die Paulskirchenverfassung von 1849!', correct: true },
        { text: '1849 gab es in Deutschland gar keinen König oder Kaiser-Plan.', correct: false },
        { text: 'Die Paulskirche stand in Berlin statt in Frankfurt.', correct: false }
      ],
      takeaway: 'Sauber trennen: 1849 (Paulskirche: konstitutionelle Erbmonarchie geplant, Krone abgelehnt) vs. 1871 (Bismarck-Reichsverfassung: starke Stellung von Kaiser & Bundesrat).'
    },
    {
      id: 'm4',
      examId: 'j1_1',
      badge: 'Klausur J1.1 · „ug“',
      title: 'Fazit-Falle: Schwammige Begriffe',
      snippet: '„Aus zeitgenössischer Sicht scheiterte die Revolution, da manche Bevölkerungsgruppen mit dem Fortschritt nicht zufrieden waren.“',
      question: 'Was schreibt die Lehrkraft an den Rand („ug — Welche?“)?',
      options: [
        { text: '„Manche Bevölkerungsgruppen“ ist viel zu ungenau – man muss konkret benennen, WER (z. B. Arbeiter, radikale Demokraten, Frauen)!', correct: true },
        { text: 'Man darf das Wort „zeitgenössisch“ nicht verwenden.', correct: false },
        { text: 'Alle Bevölkerungsgruppen waren 1849 vollkommen zufrieden.', correct: false }
      ],
      takeaway: 'Nie „manche Gruppen“, „einige Leute“ oder „vieles“ schreiben! Immer 1–2 konkrete historische Gruppen oder Beispiele nennen.'
    },
    {
      id: 'm5',
      examId: 'j1_2',
      badge: 'Klausur J1.2 · Daten-Detail',
      title: 'Präzisions-Falle: Beschließen vs. Inkrafttreten',
      snippet: '„1c) August 1919: Beschließen der Verfassung der Weimarer Republik.“',
      question: 'Welches Wort korrigierte die Lehrkraft über der Zeile?',
      options: [
        { text: '„Inkrafttreten“ (am 11. August 1919 trat sie in Kraft; beschlossen wurde sie am 31. Juli 1919).', correct: true },
        { text: '„Abschaffung“ der Verfassung.', correct: false },
        { text: 'Es war August 1918, nicht 1919.', correct: false }
      ],
      takeaway: 'Für August 1919 merken: Inkrafttreten der Weimarer Reichsverfassung (11.08.1919).'
    },
    {
      id: 'm6',
      examId: 'j1_2',
      badge: 'Klausur J1.2 · „ug“',
      title: 'Adressaten-Falle bei „Die Rote Fahne“',
      snippet: '„Mit diesem Artikel in ‚Die Rote Fahne‘ adressiert Rosa Luxemburg die Arbeiter.“',
      question: 'Wie will die Lehrkraft die Adressaten noch präziser benannt haben?',
      options: [
        { text: 'An die Großgrundbesitzer (Junker).', correct: false },
        { text: 'An linksrevolutionäre Kräfte / Anhänger des Spartakusbundes (nicht pauschal alle Arbeiter, da viele MSPD wählten).', correct: true },
        { text: 'An ausländische Diplomaten.', correct: false }
      ],
      takeaway: 'Bei Zeitungsquellen immer die politische Ausrichtung des Blattes beachten! „Die Rote Fahne“ = Spartakusbund = linksrevolutionäre Kräfte.'
    },
    {
      id: 'm7',
      examId: 'j1_2',
      badge: 'Klausur J1.2 · −1 VP',
      title: 'Parteienspektrum-Falle: Nur die NSDAP nennen',
      snippet: '„Ein Gegenargument ist, dass manche Parteien demokratiefeindlich waren, wie zum Beispiel die NSDAP.“',
      question: 'Was fehlte der Lehrkraft für die volle Punktzahl bei der Weimar-Erörterung?',
      options: [
        { text: 'Nichts, die NSDAP reicht als einziges Beispiel aus.', correct: false },
        { text: 'Der Blick auf das gesamte Parteienspektrum: Welche Parteien gab es noch (Weimarer Koalition: SPD, Zentrum, DDP; dazu DVP, DNVP, KPD) und wie standen sie zur Demokratie?', correct: true },
        { text: 'Die exakten Prozentzahlen jeder einzelnen Reichstagswahl.', correct: false }
      ],
      takeaway: 'Bei Weimar-Parteien-Aufgaben IMMER nennen: Weimarer Koalition (SPD, Zentrum, DDP) vs. Vernunftrepublikaner (DVP) vs. Gegner links (KPD) & rechts (DNVP, NSDAP).'
    },
    {
      id: 'm8',
      examId: 'j1_1',
      badge: 'Klausur J1.1 · „Zbg“',
      title: 'Zitat-Falle: Kontext verdreht',
      snippet: '„Im Text beschreibt der Autor die Arbeiter mit dem Zitat ‚beraubten, misshandelten Volke‘ (Z. 17f.), um ihr tägliches Arbeitsleid zu zeigen.“',
      question: 'Warum markierte die Lehrkraft „Der Kontext ist anders! Zbg (Zitatbezug)“?',
      options: [
        { text: 'In Z. 17f. geht es darum, dass die Bourgeoisie Angst vor den Forderungen dieses Volkes hatte und sich deshalb hinter den Kartätschen der Fürsten versteckte.', correct: true },
        { text: 'Man darf in einer Quellenanalyse keine Zeilenangaben machen.', correct: false },
        { text: 'Das Wort „Volk“ kommt in der Quelle nicht vor.', correct: false }
      ],
      takeaway: 'Zitatbezug (Zbg) prüfen: Übernimm ein Zitat nur in der Bedeutung, die es genau in diesem Satz der Quelle hat!'
    }
  ],

  /* ============================================================
     7. SCHREIB-TIPPS & TEXTSORTEN-SPICKZETTEL (BW Operatoren)
     ============================================================ */
  writingGuides: [
    {
      id: 'quellenanalyse',
      operator: 'Analysieren',
      title: 'Quellenanalyse (Textquelle)',
      definition: 'Materialien oder Sachverhalte systematisch untersuchen und auswerten (4 Arbeitsschritte in BW).',
      vpHint: 'Oft 8–19 VP (Hauptaufgabe!)',
      steps: [
        {
          num: '1',
          name: 'Formale Beschreibung (Einleitungssatz)',
          mustHave: [
            'Textsorte (z. B. Zeitungsartikel, Rede, Flugblatt)',
            'Titel / Überschrift & Autor (inkl. Rolle/Partei, z. B. Rosa Luxemburg, Spartakusbund)',
            'Erscheinungsdatum & Erscheinungsort / Medium (z. B. „Die Rote Fahne“, 20.11.1918)',
            'Adressaten (präzise! Nicht nur „Arbeiter“, sondern z. B. „linksrevolutionäre Kräfte“)',
            'Kernaussage / Thema in einem Satz'
          ]
        },
        {
          num: '2',
          name: 'Inhaltliche Analyse (+ Sprache)',
          mustHave: [
            'Argumentationsgang strukturiert im Konjunktiv I (indirekte Rede!) wiedergeben',
            'Jede zentrale Aussage mit Zeilenangabe belegen: (vgl. Z. 15–18) oder Zitat',
            'Sprachliche Mittel nennen + Zitat + WIRKUNG erklären (wenn gefordert, immer 1–2 starke Beispiele!)',
            'Standort / Perspektive des Autors herausarbeiten (parteiisch? welches Interesse?)'
          ]
        },
        {
          num: '3',
          name: 'Historischer Kontext (Einordnung)',
          mustHave: [
            'Hinweis: Prüfe die Aufgabenstellung! Manchmal steht dort „ohne hist. Kontext“ (wie in J1.1) – sonst ist er Pflicht!',
            'Was ist kurz vor dem Entstehungsdatum passiert? (z. B. 9.11.1918, Übergangsregierung, Räterepublik vs. Nationalversammlung)',
            'Warum schreibt der Autor genau JETZT so? (Ziel / Intention aus der Situation heraus)'
          ]
        },
        {
          num: '4',
          name: 'Resümee / Gesamtaussage',
          mustHave: [
            'Knappe, prägnante Zusammenfassung in 2–3 Sätzen',
            'Leitfrage aus der Aufgabe direkt beantworten (z. B. Schuldfrage, Mobilisierungsabsicht)',
            'Perspektive / Standort des Verfassers nochmals bündeln'
          ]
        }
      ],
      phrases: [
        { label: 'Einleitung', text: 'Der vorliegende [Textsorte] mit dem Titel „…“, verfasst von [Autor, Rolle] und erschienen am [Datum] in [Medium], richtet sich an [Adressaten] und thematisiert …' },
        { label: 'Argumentation', text: 'Zunächst stellt der Verfasser / die Verfasserin die These auf, dass … (vgl. Z. …). Dies begründet er/sie damit, dass …' },
        { label: 'Sprache & Wirkung', text: 'Durch die Verwendung der [Metapher / Ironie / rhetorischen Frage] „…“ (Z. …) verdeutlicht/verstärkt der Autor …, um bei den Lesern [Empörung / Zweifel / Handlungsdruck] zu wecken.' },
        { label: 'Historischer Kontext', text: 'Historisch einzuordnen ist die Quelle in die Phase unmittelbar nach [Ereignis + Datum], als die zentrale Streitfrage lautete, ob …' },
        { label: 'Resümee', text: 'Zusammenfassend verfolgt [Autor] aus [Perspektive/Standort] das Ziel, [Adressaten] davon zu überzeugen, dass …' }
      ],
      killers: [
        'Nacherzählen statt Analysieren (immer „Der Autor behauptet / kritisiert / wirft vor“, nie als eigene Tatsache übernehmen!)',
        'Sprachmittel nur benennen ohne Wirkung („Er nutzt eine Metapher“ reicht nicht → Wozu nutzt er sie?)',
        'Adressaten zu ungenau („die Menschen“ / „die Arbeiter“ statt spezifischer Zielgruppe)',
        'Zitate aus dem Sinnzusammenhang reißen (Zbg-Fehler!)'
      ],
      rhetoricBox: [
        { device: 'Rhetorische Frage', example: '„Wer hat auf den Barrikaden gekämpft?“', effect: 'Lenkt den Leser auf eine scheinbar offensichtliche Antwort und erzeugt Empörung.' },
        { device: 'Distanzierende Anführungszeichen', example: '„Volk“, „Nation“, „würdige“ Diskussion', effect: 'Stellt Begriffe des politischen Gegners als heuchlerisch oder verlogen bloß.' },
        { device: 'Ironie / Sarkasmus', example: '„Nichts zu machen! Wohlan, wir fügen uns …“', effect: 'Macht die Position der Gegner lächerlich und entlarvt sie als naiv.' },
        { device: 'Drastische Metapher', example: '„ihr Herz schlägt im Kassenschrank“', effect: 'Macht abstrakte politische Konflikte bildhaft, emotional und einprägsam.' },
        { device: 'Klimax (Steigerung)', example: '„gestern Schwäche, heute Zweideutigkeit, morgen Verrat“', effect: 'Erzeugt Dringlichkeit und zwingt die Leser zu einer klaren Entscheidung.' }
      ]
    },
    {
      id: 'eroerterung',
      operator: 'Erörtern',
      title: 'Erörterung (Pro / Contra + Urteil)',
      definition: 'Zu einer gegebenen These oder Problemstellung durch Abwägen von Pro- und Kontra-Argumenten ein begründetes Ergebnis formulieren.',
      vpHint: 'Oft 8–13 VP',
      steps: [
        {
          num: '1',
          name: 'Knappe Einleitung',
          mustHave: [
            'Problemfrage aus der Aufgabe kurz aufgreifen (1–2 Sätze)',
            'Noch KEIN endgültiges Urteil vorwegnehmen'
          ]
        },
        {
          num: '2',
          name: 'Pro-Argumente (mit konkreten Beispielen!)',
          mustHave: [
            'Mindestens 3 gewichtige Argumente für die eine Seite',
            'Jedes Argument nach dem Schema: Behauptung → Begründung → historisches Beispiel (z. B. Weimarer Koalition, Krisenjahr 1923, Paulskirchenverfassung)'
          ]
        },
        {
          num: '3',
          name: 'Contra-Argumente (Gegenseite stark machen)',
          mustHave: [
            'Mindestens 3 gewichtige Gegenargumente',
            'Konkrete Akteure, Parteien, Gesetze oder Ereignisse benennen (nicht „manche Gruppen“!)'
          ]
        },
        {
          num: '4',
          name: 'Abwägendes, begründetes Fazit',
          mustHave: [
            'Beide Seiten gegeneinander abwägen (welches Argument wiegt schwerer – und warum?)',
            'Wenn sinnvoll: nach Perspektiven differenzieren (z. B. kurzfristig/zeitgenössisch vs. langfristig/heute)',
            'Klare eigene Position beziehen (kein bloßes „beides stimmt irgendwie“)'
          ]
        }
      ],
      phrases: [
        { label: 'Überleitung Pro', text: 'Für die These, dass …, spricht zunächst, dass … Dies zeigt sich besonders am Beispiel …' },
        { label: 'Überleitung Contra', text: 'Dem lässt sich jedoch entgegenhalten, dass … Besonders deutlich wird dies bei …' },
        { label: 'Differenzierung', text: 'Während aus zeitgenössischer Sicht … überwiegt, zeigt sich aus langfristiger historischer Perspektive, dass …' },
        { label: 'Abwägendes Fazit', text: 'Wägt man beide Seiten gegeneinander ab, überwiegen letztlich die Argumente für …, da … Dennoch darf nicht übersehen werden, dass …' }
      ],
      killers: [
        'Ungenauigkeiten („ug“): „manche Bevölkerungsgruppen“, „viele Parteien“ ohne konkrete Namen!',
        'Nur ein Beispiel nennen (z. B. bei Weimar nur die NSDAP statt auch KPD, DNVP & Weimarer Koalition)',
        'Epochen/Verfassungen durcheinanderwerfen (z. B. Paulskirche 1849 vs. Kaiserreich 1871)',
        'Reines Aufzählen ohne echtes Abwägen im Fazit'
      ]
    },
    {
      id: 'statistik',
      operator: 'Vergleichen',
      title: 'Statistik beschreiben & vergleichen',
      definition: 'Gemeinsamkeiten, Ähnlichkeiten und Unterschiede kriterienorientiert herausarbeiten – beginnend mit einer formalen Beschreibung.',
      vpHint: 'Oft 6–8 VP',
      steps: [
        {
          num: '1',
          name: 'Formale Beschreibung (immer zuerst!)',
          mustHave: [
            'Titel der Statistik & Quelle (falls nicht angegeben: „aus unbekannter Quelle“ schreiben!)',
            'Darstellungsform (Tabelle, Säulendiagramm, Liniendiagramm)',
            'Betrachteter Zeitraum & Zeitabstände (z. B. ca. 1700–1850 in 50-Jahres-Schritten)',
            'Spalten/Achsen & Einheiten (absolute Zahlen in Mio. vs. relative Zahlen in % – und worauf beziehen sich die %?)'
          ]
        },
        {
          num: '2',
          name: 'Überblick / Gemeinsamer Grundtrend',
          mustHave: [
            'Was gilt für alle verglichenen Länder/Größen gemeinsam? (z. B. stetiges Wachstum in beiden Ländern)'
          ]
        },
        {
          num: '3',
          name: 'Systematischer Vergleich (Kriterien!)',
          mustHave: [
            'Absolute Werte direkt vergleichen (z. B. England 21,0 → 29,6 Mio. vs. Deutschland 5,5 → 16,3 Mio.)',
            'Relative Entwicklung / Wachstumsraten vergleichen (z. B. fast Verdreifachung in D vs. ca. +41% in ENG)',
            'Besondere Knicke/Sprünge benennen (z. B. leichter Rückgang der Zuwachsrate in England 1750–1800, Explosion in Deutschland 1800–1850)'
          ]
        },
        {
          num: '4',
          name: 'Kurzes Fazit (ganz am Schluss!)',
          mustHave: [
            'Zentrale Erkenntnis des Vergleichs in 2 Sätzen bündeln',
            'Niemals das Fazit vor den eigentlichen Vergleich ziehen!'
          ]
        }
      ],
      phrases: [
        { label: 'Formal', text: 'Die vorliegende Tabelle mit dem Titel „…“ (ohne Quellenangabe) stellt die Entwicklung von … im Zeitraum von … bis … in [Abständen] dar. Angegeben sind sowohl absolute Werte in [Einheit] als auch relative Zuwächse in Prozent im Vergleich zum vorherigen Zeitpunkt.' },
        { label: 'Gemeinsamkeit', text: 'Insgesamt lässt sich feststellen, dass in beiden Ländern ein kontinuierlicher Anstieg zu verzeichnen ist.' },
        { label: 'Unterschied', text: 'Auffällig ist jedoch, dass … deutlich dynamischer wächst als … Während sich … nahezu verdreifacht, steigt … lediglich um …' },
        { label: 'Abschluss-Fazit', text: 'Zusammenfassend zeigt der Vergleich, dass [Land A] zwar relativ betrachtet wesentlich stärker wuchs, [Land B] jedoch in absoluten Zahlen bis 1850 klar vorn blieb.' }
      ],
      killers: [
        '„Fazit vor Vergleich“: erst vergleichen, ganz am Ende zusammenfassen!',
        'Absolute Zahlen und prozentuales Wachstum verwechseln',
        'Falscher Bezugspunkt bei Prozenten (im Vergleich zum Vorwert vs. Ausgangsjahr prüfen!)',
        'Werte einfach stumpf Zeile für Zeile ablesen statt gezielt zu vergleichen'
      ]
    },
    {
      id: 'daten',
      operator: 'Benennen',
      title: 'Daten & Kurzaufgaben',
      definition: 'Begriffe, Daten oder historische Ereignisse ohne weitere Erläuterung präzise angeben.',
      vpHint: '2–3 VP (Schnelle, sichere Punkte!)',
      steps: [
        {
          num: '1',
          name: 'Prozess vs. Einzelereignis unterscheiden',
          mustHave: [
            'Langsame Prozesse / Epochenanfänge → Jahrzehnt angeben („1780er Jahre“, „1830er Jahre“)',
            'Schlüsselereignisse → genaues Datum („9.11.1918“)',
            'Historische Phasen → Zeitraum („1918 bis 1939“)'
          ]
        },
        {
          num: '2',
          name: 'Exaktes Fachverb wählen',
          mustHave: [
            'August 1919 = „Inkrafttreten“ (nicht „Beschließen“) der Weimarer Verfassung',
            '9.11.1918 = „Novemberrevolution / Ausrufung der Republik“'
          ]
        }
      ],
      phrases: [
        { label: 'Merksatz Industrialisierung', text: 'England: 1780er Jahre → Deutschland: 1830er Jahre (immer „-er Jahre“!).' },
        { label: 'Merksatz Weimar', text: '9.11.1918 Novemberrevolution · August 1919 Inkrafttreten der Verfassung · 1918–1939 Durchbruch & Scheitern junger Demokratien.' }
      ],
      killers: [
        '„1780“ statt „1780er Jahre“ (−0,5 VP verschenkt!)',
        'Unpräzise Verben wie „Beschließen“ statt „Inkrafttreten“',
        'Lange Romane schreiben bei „Benennen“ – kurz, knapp und präzise spart Zeit für die 19-VP-Aufgabe!'
      ]
    }
  ]
};
