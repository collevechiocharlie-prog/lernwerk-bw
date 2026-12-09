import { loadState, saveState, addXP, getRank, resetProgress } from './state.js';
import { SUBJECTS } from './data/registry.js';
import { renderHome } from './modules/home.js';
import { renderQuellen } from './modules/quellen.js';
import { renderEroerterung } from './modules/eroerterung.js';
import { renderSprint, cleanupSprint } from './modules/sprint.js';
import { renderRadar } from './modules/radar.js';
import { renderTipps } from './modules/tipps.js';
import {
  renderSportHome,
  renderSportSort,
  renderSportArena,
  renderSportRadar,
  renderSportSprint,
  renderSportTipps,
  cleanupSportSprint
} from './modules/sport.js';

let state = loadState();
let toastTimer = null;

const VALID_TABS = ['home', 'quellen', 'eroerterung', 'radar', 'sprint', 'tipps'];
const VALID_SUBJECTS = ['geschichte', 'sport'];

const NAV_CONFIG = {
  geschichte: {
    quellen: { desktop: 'Quellen-Detektiv', badge: '5', mobile: 'Quellen' },
    eroerterung: { desktop: 'Argument-Arena', badge: '7', mobile: 'Arena' },
    radar: { desktop: 'Fehler-Radar', badge: '15', mobile: 'Fallen' },
    sprint: { desktop: 'Daten-Sprint', badge: '40', mobile: 'Sprint' },
    tipps: { desktop: 'Schreib-Tipps', badge: 'Guide', mobile: 'Tipps' }
  },
  sport: {
    quellen: { desktop: 'Sortier-Labor', badge: '4', mobile: 'Sortieren' },
    eroerterung: { desktop: 'Erörterungs-Arena', badge: '2', mobile: 'Arena' },
    radar: { desktop: 'Fehler-Radar', badge: '8', mobile: 'Fallen' },
    sprint: { desktop: 'Theorie-Sprint', badge: '22', mobile: 'Sprint' },
    tipps: { desktop: 'Schreib-Tipps', badge: 'Guide', mobile: 'Tipps' }
  }
};

function showToast(message) {
  const toast = document.getElementById('app-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2800);
}

function updateHeaderStats() {
  const xpEl = document.getElementById('header-xp');
  const streakEl = document.getElementById('header-streak');
  const rankEl = document.getElementById('header-rank');
  const simpleBtn = document.getElementById('btn-simple-toggle');
  const simpleLabel = document.getElementById('simple-toggle-label');
  const subtitleEl = document.getElementById('brand-subtitle');
  const rank = getRank(state.xp);

  const subjectObj = SUBJECTS.find((s) => s.id === state.subject) || SUBJECTS[0];
  document.body.dataset.subject = subjectObj.id;
  if (subtitleEl) subtitleEl.textContent = subjectObj.subtitle;

  document.querySelectorAll('.subject-pill').forEach((btn) => {
    const active = btn.dataset.subject === subjectObj.id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Update desktop & mobile nav labels for current subject
  const navCfg = NAV_CONFIG[subjectObj.id] || NAV_CONFIG.geschichte;
  Object.entries(navCfg).forEach(([tabKey, cfg]) => {
    const deskBtn = document.getElementById(`tab-${tabKey}`);
    if (deskBtn) {
      const lbl = deskBtn.querySelector('.tab-label');
      const bdg = deskBtn.querySelector('.tab-badge');
      if (lbl) lbl.textContent = cfg.desktop;
      if (bdg) bdg.textContent = cfg.badge;
    }
    const mobBtn = document.getElementById(`mob-${tabKey}`);
    if (mobBtn) {
      const mlbl = mobBtn.querySelector('.mob-label');
      if (mlbl) mlbl.textContent = cfg.mobile;
    }
  });

  if (xpEl) xpEl.textContent = `${state.xp} XP`;
  if (streakEl) streakEl.textContent = `${state.streak}d`;
  if (rankEl) rankEl.textContent = rank.title;

  document.body.classList.toggle('is-simple-mode', Boolean(state.simpleMode));
  if (simpleBtn) {
    simpleBtn.classList.toggle('is-on', Boolean(state.simpleMode));
    simpleBtn.setAttribute('aria-pressed', state.simpleMode ? 'true' : 'false');
  }
  if (simpleLabel) {
    simpleLabel.textContent = state.simpleMode ? 'Einfach: An' : 'Einfach: Aus';
  }

  document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach((btn) => {
    const isActive = btn.dataset.tab === state.activeTab;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

function setSubject(subjectId) {
  if (!VALID_SUBJECTS.includes(subjectId) || subjectId === state.subject) return;
  cleanupSprint();
  cleanupSportSprint();
  state.subject = subjectId;
  state.activeTab = 'home';
  saveState(state);
  history.pushState(null, '', `#${subjectId}/home`);
  showToast(subjectId === 'sport' ? 'Gewechselt zu Sport Theorie (Teil 1)' : 'Gewechselt zu Geschichte (J1)');
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSimpleMode() {
  state.simpleMode = !state.simpleMode;
  saveState(state);
  showToast(
    state.simpleMode
      ? 'Einfache Sprache AN (kurze Sätze für unterwegs!)'
      : 'Normale Klausursprache wieder aktiv.'
  );
  renderCurrentView();
}

function awardXP(amount, missionKey = null) {
  const awarded = addXP(state, amount, missionKey);
  updateHeaderStats();
  return awarded;
}

function setExamFilter(examId) {
  state.examFilter = examId;
  saveState(state);
  renderCurrentView();
}

function navigate(tab, options = {}) {
  if (!VALID_TABS.includes(tab)) tab = 'home';
  if (state.activeTab === 'sprint' && tab !== 'sprint') {
    cleanupSprint();
    cleanupSportSprint();
  }
  state.activeTab = tab;
  saveState(state);
  const nextHash = `#${state.subject}/${tab}`;
  if (window.location.hash !== nextHash) {
    history.pushState(null, '', nextHash);
  }
  renderCurrentView(options);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleReset() {
  if (window.confirm('Möchtest du deinen gesamten XP-Fortschritt und alle Häkchen zurücksetzen?')) {
    cleanupSprint();
    cleanupSportSprint();
    const prevSubject = state.subject;
    state = resetProgress();
    state.subject = prevSubject;
    saveState(state);
    showToast('Fortschritt wurde zurückgesetzt.');
    renderCurrentView();
  }
}

function renderCurrentView(options = {}) {
  updateHeaderStats();
  const root = document.getElementById('app-root');
  if (!root) return;

  const ctx = {
    state,
    t: (normal, simple) => (state.simpleMode && simple ? simple : normal),
    navigate,
    setExamFilter,
    setSubject,
    toggleSimpleMode,
    awardXP,
    showToast,
    save: () => saveState(state),
    startQuickMix: () => navigate('sprint', { quickStart: true }),
    onReset: handleReset
  };

  if (state.subject === 'sport') {
    switch (state.activeTab) {
      case 'quellen':
        renderSportSort(root, ctx);
        break;
      case 'eroerterung':
        renderSportArena(root, ctx);
        break;
      case 'radar':
        renderSportRadar(root, ctx);
        break;
      case 'sprint':
        renderSportSprint(root, ctx, Boolean(options.quickStart));
        break;
      case 'tipps':
        renderSportTipps(root, ctx);
        break;
      case 'home':
      default:
        renderSportHome(root, ctx);
        break;
    }
    return;
  }

  switch (state.activeTab) {
    case 'quellen':
      renderQuellen(root, ctx);
      break;
    case 'eroerterung':
      renderEroerterung(root, ctx);
      break;
    case 'radar':
      renderRadar(root, ctx);
      break;
    case 'sprint':
      renderSprint(root, ctx, Boolean(options.quickStart));
      break;
    case 'tipps':
      renderTipps(root, ctx);
      break;
    case 'home':
    default:
      renderHome(root, ctx);
      break;
  }
}

function parseHash() {
  const raw = window.location.hash.replace('#', '');
  if (!raw) return;
  if (raw.includes('/')) {
    const [subj, tab] = raw.split('/');
    if (VALID_SUBJECTS.includes(subj)) state.subject = subj;
    if (VALID_TABS.includes(tab)) state.activeTab = tab;
  } else if (VALID_TABS.includes(raw)) {
    state.activeTab = raw;
  } else if (VALID_SUBJECTS.includes(raw)) {
    state.subject = raw;
    state.activeTab = 'home';
  }
}

function init() {
  if (!VALID_SUBJECTS.includes(state.subject)) state.subject = 'geschichte';
  parseHash();

  document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.tab));
  });

  document.querySelectorAll('.subject-pill').forEach((btn) => {
    btn.addEventListener('click', () => setSubject(btn.dataset.subject));
  });

  const brandBtn = document.getElementById('brand-home-btn');
  if (brandBtn) {
    brandBtn.addEventListener('click', () => navigate('home'));
  }

  const simpleBtn = document.getElementById('btn-simple-toggle');
  if (simpleBtn) {
    simpleBtn.addEventListener('click', toggleSimpleMode);
  }

  window.addEventListener('hashchange', () => {
    cleanupSprint();
    cleanupSportSprint();
    parseHash();
    renderCurrentView();
  });

  saveState(state);
  renderCurrentView();
}

document.addEventListener('DOMContentLoaded', init);
