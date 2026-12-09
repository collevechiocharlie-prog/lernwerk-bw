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
    level: 'J1 · Teil 1 (5 Handouts)',
    subtitle: 'Sport Theorie · Teil 1',
    curriculum: 'Bildungsplan BW',
    accent: 'prussian',
    status: 'active',
    topics: [
      { id: 'all', label: 'Alle Themen (Teil 1)' },
      { id: 'grundlagen', label: 'Begriff, Spiel, Bewegung & Struktur' },
      { id: 'gesellschaft', label: 'Gesellschaft, Jugend & Motivation' }
    ]
  }
];
