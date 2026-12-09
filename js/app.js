import { loadState, saveState, addXP, getRank, resetProgress } from './state.js';
import { renderHome } from './modules/home.js';
import { renderQuellen } from './modules/quellen.js';
import { renderEroerterung } from './modules/eroerterung.js';
import { renderSprint, cleanupSprint } from './modules/sprint.js';
import { renderRadar } from './modules/radar.js';
import { renderTipps } from './modules/tipps.js';

let state = loadState();
let toastTimer = null;

const VALID_TABS = ['home', 'quellen', 'eroerterung', 'radar', 'sprint', 'tipps'];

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
  const rank = getRank(state.xp);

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

function toggleSimpleMode() {
  state.simpleMode = !state.simpleMode;
  saveState(state);
  showToast(
    state.simpleMode
      ? 'Einfache Sprache AN (kurze Sätze & Übersetzungen für unterwegs!)'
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
  }
  state.activeTab = tab;
  saveState(state);
  if (window.location.hash !== `#${tab}`) {
    history.pushState(null, '', `#${tab}`);
  }
  renderCurrentView(options);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleReset() {
  if (window.confirm('Möchtest du deinen gesamten XP-Fortschritt und alle Häkchen zurücksetzen?')) {
    cleanupSprint();
    state = resetProgress();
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
    toggleSimpleMode,
    awardXP,
    showToast,
    save: () => saveState(state),
    startQuickMix: () => navigate('sprint', { quickStart: true }),
    onReset: handleReset
  };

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

function init() {
  const hashTab = window.location.hash.replace('#', '');
  if (VALID_TABS.includes(hashTab)) {
    state.activeTab = hashTab;
  }

  document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.tab));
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
    const nextTab = window.location.hash.replace('#', '');
    if (VALID_TABS.includes(nextTab) && nextTab !== state.activeTab) {
      if (state.activeTab === 'sprint') cleanupSprint();
      state.activeTab = nextTab;
      renderCurrentView();
    }
  });

  saveState(state);
  renderCurrentView();
}

document.addEventListener('DOMContentLoaded', init);
