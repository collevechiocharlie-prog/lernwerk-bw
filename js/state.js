const STORAGE_KEY = 'lernwerk_bw_state_v1';

function createDefaultState() {
  return {
    subject: 'geschichte',
    examFilter: 'all',
    activeTab: 'home',
    simpleMode: false,
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    completedMissions: [],
    checkedGuideItems: [],
    sprintBestScore: 0,
    sprintBestScores: { geschichte: 0, sport: 0 },
    solvedSprintQuestions: [],
    dailySprintBonusDates: {},
    weakQuestions: { geschichte: [], sport: [] },
    timelineSolved: false
  };
}

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKeyUTC(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [y, m, d] = key.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function diffCalendarDays(fromKey, toKey) {
  const utc1 = parseDateKeyUTC(fromKey);
  const utc2 = parseDateKeyUTC(toKey);
  if (utc1 === null || utc2 === null) return null;
  return Math.round((utc2 - utc1) / (1000 * 60 * 60 * 24));
}

function cloneStringArray(val) {
  return Array.isArray(val) ? [...val] : [];
}

export function loadState() {
  const fresh = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fresh;

    const legacyBest = Number(parsed.sprintBestScore) || 0;
    const parsedBestScores =
      parsed.sprintBestScores && typeof parsed.sprintBestScores === 'object'
        ? parsed.sprintBestScores
        : {};

    const geschichteBest = Math.max(legacyBest, Number(parsedBestScores.geschichte) || 0);
    const sportBest = Number(parsedBestScores.sport) || 0;

    const parsedWeak =
      parsed.weakQuestions && typeof parsed.weakQuestions === 'object' ? parsed.weakQuestions : {};

    const parsedBonusDates =
      parsed.dailySprintBonusDates && typeof parsed.dailySprintBonusDates === 'object'
        ? { ...parsed.dailySprintBonusDates }
        : {};

    const state = {
      ...fresh,
      ...parsed,
      completedMissions: cloneStringArray(parsed.completedMissions),
      checkedGuideItems: cloneStringArray(parsed.checkedGuideItems),
      solvedSprintQuestions: cloneStringArray(parsed.solvedSprintQuestions),
      sprintBestScores: {
        geschichte: geschichteBest,
        sport: sportBest
      },
      sprintBestScore: geschichteBest,
      dailySprintBonusDates: parsedBonusDates,
      weakQuestions: {
        geschichte: cloneStringArray(parsedWeak.geschichte),
        sport: cloneStringArray(parsedWeak.sport)
      }
    };

    if (state.lastStudyDate) {
      const gap = diffCalendarDays(state.lastStudyDate, getLocalDateKey());
      if (gap === null || gap > 1) {
        state.streak = 0;
      }
    }

    return state;
  } catch {
    return fresh;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordStudyActivity(state) {
  const today = getLocalDateKey();
  if (state.lastStudyDate !== today) {
    const diff = diffCalendarDays(state.lastStudyDate, today);
    if (diff === 1) {
      state.streak = (state.streak || 0) + 1;
    } else if (diff === null || diff > 1) {
      state.streak = 1;
    }
    state.lastStudyDate = today;
  } else if (!state.streak) {
    state.streak = 1;
  }
}

export function addXP(state, amount, missionKey = null) {
  let awarded = 0;
  recordStudyActivity(state);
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

export function recordSprintQuestionResult(state, subject, questionId, isCorrect) {
  if (!state.weakQuestions || typeof state.weakQuestions !== 'object') {
    state.weakQuestions = { geschichte: [], sport: [] };
  }
  if (!Array.isArray(state.weakQuestions[subject])) {
    state.weakQuestions[subject] = [];
  }
  if (!Array.isArray(state.solvedSprintQuestions)) {
    state.solvedSprintQuestions = [];
  }

  recordStudyActivity(state);

  if (isCorrect) {
    state.weakQuestions[subject] = state.weakQuestions[subject].filter((id) => id !== questionId);
    const masterKey = `${subject}:${questionId}`;
    if (!state.solvedSprintQuestions.includes(masterKey)) {
      state.solvedSprintQuestions.push(masterKey);
      state.xp += 5;
      saveState(state);
      return { xpAwarded: 5, newlyMastered: true };
    }
    saveState(state);
    return { xpAwarded: 0, newlyMastered: false };
  }

  if (!state.weakQuestions[subject].includes(questionId)) {
    state.weakQuestions[subject].push(questionId);
  }
  saveState(state);
  return { xpAwarded: 0, newlyMastered: false };
}

export function claimDailySprintBonus(state, subject, score, total) {
  if (!state.dailySprintBonusDates || typeof state.dailySprintBonusDates !== 'object') {
    state.dailySprintBonusDates = {};
  }
  if (total > 0 && score > 0 && score * 2 >= total) {
    const today = getLocalDateKey();
    if (state.dailySprintBonusDates[subject] !== today) {
      state.dailySprintBonusDates[subject] = today;
      state.xp += 15;
      recordStudyActivity(state);
      saveState(state);
      return 15;
    }
  }
  return 0;
}

export function updateSprintBestScore(state, subject, score) {
  if (!state.sprintBestScores || typeof state.sprintBestScores !== 'object') {
    state.sprintBestScores = { geschichte: state.sprintBestScore || 0, sport: 0 };
  }
  if (score > (state.sprintBestScores[subject] || 0)) {
    state.sprintBestScores[subject] = score;
    state.sprintBestScore = state.sprintBestScores.geschichte || 0;
    saveState(state);
    return true;
  }
  return false;
}

export function getRank(xp) {
  if (xp >= 900) return { title: '15-NP-Legende', next: null, pct: 100 };
  if (xp >= 550) return { title: 'Klausur-Stratege', next: 900, pct: Math.round(((xp - 550) / 350) * 100) };
  if (xp >= 260) return { title: 'Analyse-Profi', next: 550, pct: Math.round(((xp - 260) / 290) * 100) };
  if (xp >= 90) return { title: 'Operatoren-Kenner', next: 260, pct: Math.round(((xp - 90) / 170) * 100) };
  return { title: 'Einsteiger J1', next: 90, pct: Math.round((xp / 90) * 100) };
}

export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return createDefaultState();
}
