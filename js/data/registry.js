export const SUBJECTS = [
  {
    id: 'geschichte',
    name: 'Geschichte',
    level: 'G9 · J1 Basisfach',
    curriculum: 'Bildungsplan BW',
    accent: 'crimson',
    status: 'active',
    examCount: 2,
    description: 'Industrialisierung, Revolution 1848/49, Novemberrevolution 1918 & Weimarer Republik',
    exams: [
      { id: 'all', label: 'Alle Klausuren (J1.1 & J1.2)', short: 'Alle J1' },
      { id: 'j1_1', label: 'Klausur J1.1 · Industrialisierung & 1848/49', short: 'J1.1 (1848)' },
      { id: 'j1_2', label: 'Klausur J1.2 · 1918/19 & Weimarer Republik', short: 'J1.2 (Weimar)' }
    ]
  },
  {
    id: 'coming_soon',
    name: 'Weitere Fächer',
    level: 'Über Google Drive',
    curriculum: 'Erweiterbar',
    accent: 'slate',
    status: 'upcoming',
    examCount: 0,
    description: 'Lade weitere Klausuren (Mathe, Deutsch, Bio, Englisch …) in deinen Drive-Ordner hoch.'
  }
];
