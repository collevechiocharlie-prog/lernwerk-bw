const STORAGE_KEY = 'lernwerk_bw_state_v1';

const DEFAULT_STATE = {
  subject: 'geschichte',
  examFilter: 'all',
  activeTab: 'home',
  simpleMode: false,
  xp: 0,
  streak: 1,
  lastStudyDate: null,
  completedMissions: [],
  checkedGuideItems: [],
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
  if (xp >= 900) return { title: '15-NP-Legende', next: null, pct: 100 };
  if (xp >= 550) return { title: 'Klausur-Stratege', next: 900, pct: Math.round(((xp - 550) / 350) * 100) };
  if (xp >= 260) return { title: 'Quellen-Detektiv', next: 550, pct: Math.round(((xp - 260) / 290) * 100) };
  if (xp >= 90) return { title: 'Operatoren-Kenner', next: 260, pct: Math.round(((xp - 90) / 170) * 100) };
  return { title: 'Einsteiger J1', next: 90, pct: Math.round((xp / 90) * 100) };
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...DEFAULT_STATE };
}
