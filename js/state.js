const STORAGE_KEY = 'lernwerk_bw_state_v1';

const DEFAULT_STATE = {
  subject: 'geschichte',
  examFilter: 'all',
  activeTab: 'home',
  xp: 0,
  streak: 1,
  lastStudyDate: null,
  completedMissions: [], // e.g. 'source:verbruderung_1849', 'ero:rev_1848', 'stat:m1', 'weimar:parties', 'radar:m1'
  checkedGuideItems: [], // e.g. 'quellenanalyse:1:0'
  sprintBestScore: 0,
  timelineSolved: false
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastStudyDate !== today) {
      if (state.lastStudyDate) {
        const prev = new Date(state.lastStudyDate);
        const now = new Date(today);
        const diffDays = Math.round((now - prev) / (1000 * 60 * 60 * 24));
        state.streak = diffDays === 1 ? state.streak + 1 : diffDays > 1 ? 1 : state.streak;
      }
      state.lastStudyDate = today;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function addXP(state, amount, missionKey = null) {
  let awarded = 0;
  if (missionKey) {
    if (!state.completedMissions.includes(missionKey)) {
      state.completedMissions.push(missionKey);
      state.xp += amount;
      awarded = amount;
    }
  } else {
    state.xp += amount;
    awarded = amount;
  }
  saveState(state);
  return awarded;
}

export function getRank(xp) {
  if (xp >= 700) return { title: '15-NP-Legende', next: null, pct: 100 };
  if (xp >= 450) return { title: 'Klausur-Stratege', next: 700, pct: Math.round(((xp - 450) / 250) * 100) };
  if (xp >= 220) return { title: 'Quellen-Detektiv', next: 450, pct: Math.round(((xp - 220) / 230) * 100) };
  if (xp >= 80) return { title: 'Operatoren-Kenner', next: 220, pct: Math.round(((xp - 80) / 140) * 100) };
  return { title: 'Einsteiger J1', next: 80, pct: Math.round((xp / 80) * 100) };
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...DEFAULT_STATE };
}
