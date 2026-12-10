export const SUBJECTS = [
  {
    id: 'geschichte',
    name: 'Geschichte',
    shortName: 'Geschichte',
    level: 'G9 · J1 Basisfach',
    subtitle: 'Geschichte · G9 J1',
    curriculum: 'Bildungsplan BW',
    accent: 'crimson',
    status: 'active',
    exams: [
      { id: 'all', label: 'Alle Klausuren (J1.1 & J1.2)', short: 'Alle J1' },
      { id: 'j1_1', label: 'Klausur J1.1 · Moderne, 1848 & 1871', short: 'J1.1' },
      { id: 'j1_2', label: 'Klausur J1.2 · 1918/19 & Weimar', short: 'J1.2' }
    ]
  },
  {
    id: 'sport',
    name: 'Sport Theorie',
    shortName: 'Sport',
    level: 'J1 · Teil 1 & 2 (10 Handouts)',
    subtitle: 'Sport Theorie · Teil 1 & 2',
    curriculum: 'Bildungsplan BW',
    accent: 'prussian',
    status: 'active',
    parts: [
      { id: 'all', label: 'Alle Teile (10 Handouts)', short: 'Alle' },
      { id: 'teil1', label: 'Teil 1 · Sport & Gesellschaft (5)', short: 'Teil 1' },
      { id: 'teil2', label: 'Teil 2 · Sportbiologie & Verletzungen (5)', short: 'Teil 2' }
    ],
    topics: [
      { id: 'all', label: 'Alle Themen (Teil 1 & 2)' },
      { id: 'teil1', label: 'Teil 1: Grundlagen & Gesellschaft' },
      { id: 'anatomie', label: 'Teil 2: Bewegungsapparat & Muskeln' },
      { id: 'kreislauf', label: 'Teil 2: Atmung & Herz-Kreislauf' },
      { id: 'verletzungen', label: 'Teil 2: Verletzungen & Prävention' }
    ]
  }
];
