import {
  loadState,
  saveState,
  addXP,
  getRank,
  RANKS,
  resetProgress,
  recordSprintQuestionResult,
  claimDailySprintBonus,
  updateSprintBestScore
} from './state.js';
import { SUBJECTS } from './data/registry.js';

let state = loadState();
let toastTimer = null;
let renderToken = 0;

const VALID_TABS = ['home', 'quellen', 'eroerterung', 'radar', 'sprint', 'tipps'];
const VALID_SUBJECTS = ['geschichte', 'sport'];

const SUBJECT_LOADERS = {
  geschichte: () => import('./modules/geschichte.js'),
  sport: () => import('./modules/sport.js')
};

const loadedSubjects = {};

async function loadSubjectModule(subjectId) {
  const id = VALID_SUBJECTS.includes(subjectId) ? subjectId : 'geschichte';
  if (!loadedSubjects[id]) {
    loadedSubjects[id] = await SUBJECT_LOADERS[id]();
  }
  return loadedSubjects[id];
}

function cleanupAll() {
  Object.values(loadedSubjects).forEach((mod) => {
    mod?.cleanup?.();
  });
}

function resetAllModuleSessions() {
  Object.values(loadedSubjects).forEach((mod) => {
    mod?.resetSessions?.();
  });
}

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

function applyNavConfig(navCfg) {
  if (!navCfg) return;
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
}

function updateHeaderStats() {
  const xpEl = document.getElementById('header-xp');
  const xpFillEl = document.getElementById('header-xp-fill');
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

  if (loadedSubjects[subjectObj.id]?.getNavBadges) {
    applyNavConfig(loadedSubjects[subjectObj.id].getNavBadges());
  }

  if (xpEl) xpEl.textContent = `${state.xp} XP`;
  if (xpFillEl) {
    const scale = Math.max(0, Math.min(1, (rank.pct || 0) / 100));
    xpFillEl.style.transform = `scaleX(${scale})`;
  }
  if (streakEl) streakEl.textContent = `${state.streak}d`;
  if (rankEl) rankEl.textContent = `Lv.${rank.level} · ${rank.title}`;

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
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function maybeNotifyLevelUp(prevLevel) {
  const nextRank = getRank(state.xp);
  if (nextRank.level > prevLevel) {
    setTimeout(() => {
      showToast(`Level Up! Lv.${nextRank.level}: ${nextRank.title}`);
    }, 350);
  }
}

function setSubject(subjectId) {
  if (!VALID_SUBJECTS.includes(subjectId) || subjectId === state.subject) return;
  cleanupAll();
  state.subject = subjectId;
  state.activeTab = 'home';
  saveState(state);
  history.pushState(null, '', `#${subjectId}/home`);
  showToast(subjectId === 'sport' ? 'Gewechselt zu Sport Theorie (Teil 1 & 2)' : 'Gewechselt zu Geschichte (J1)');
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
  const prevLevel = getRank(state.xp).level;
  const awarded = addXP(state, amount, missionKey);
  updateHeaderStats();
  maybeNotifyLevelUp(prevLevel);
  return awarded;
}

function recordSprintAnswer(subjectId, questionId, isCorrect) {
  const prevLevel = getRank(state.xp).level;
  const res = recordSprintQuestionResult(state, subjectId, questionId, isCorrect);
  updateHeaderStats();
  maybeNotifyLevelUp(prevLevel);
  return res;
}

function finishSprintRun(subjectId, score, total) {
  const prevLevel = getRank(state.xp).level;
  const isNewRecord = updateSprintBestScore(state, subjectId, score);
  const dailyBonusXP = claimDailySprintBonus(state, subjectId, score, total);
  updateHeaderStats();
  maybeNotifyLevelUp(prevLevel);
  return { isNewRecord, dailyBonusXP };
}

function setExamFilter(examId) {
  state.examFilter = examId;
  saveState(state);
  renderCurrentView();
}

function setSportPartFilter(partId) {
  state.sportPartFilter = partId;
  saveState(state);
  renderCurrentView();
}

function navigate(tab, options = {}) {
  if (!VALID_TABS.includes(tab)) tab = 'home';
  if (state.activeTab === 'sprint' && tab !== 'sprint') {
    cleanupAll();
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
    cleanupAll();
    resetAllModuleSessions();
    const prevSubject = state.subject;
    state = resetProgress();
    state.subject = prevSubject;
    saveState(state);
    showToast('Fortschritt wurde zurückgesetzt.');
    renderCurrentView();
  }
}

async function renderCurrentView(options = {}) {
  const token = ++renderToken;
  updateHeaderStats();
  const root = document.getElementById('app-root');
  if (!root) return;

  try {
    const mod = await loadSubjectModule(state.subject);
    if (token !== renderToken) return;

    applyNavConfig(mod.getNavBadges());

    const ctx = {
      state,
      t: (normal, simple) => (state.simpleMode && simple ? simple : normal),
      navigate,
      setExamFilter,
      setSportPartFilter,
      setSubject,
      toggleSimpleMode,
      awardXP,
      recordSprintAnswer,
      finishSprintRun,
      showToast,
      save: () => saveState(state),
      startQuickMix: () => navigate('sprint', { quickStart: true }),
      onReset: handleReset
    };

    mod.renderTab(state.activeTab, root, ctx, options);
  } catch (err) {
    if (token !== renderToken) return;
    console.error('Fehler beim Laden des Fachmoduls:', err);
    root.innerHTML = `
      <section class="paper-card" style="margin-top: 20px;">
        <h2>Inhalt konnte nicht geladen werden</h2>
        <p class="lead">Bitte prüfe deine Verbindung oder lade die Seite neu.</p>
      </section>
    `;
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

function registerServiceWorker() {
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration issues in restricted contexts
      });
    });
  }
}

function getOrCreateRankModalRoot() {
  let modalRoot = document.getElementById('rank-modal-root');
  if (!modalRoot) {
    modalRoot = document.createElement('div');
    modalRoot.id = 'rank-modal-root';
    modalRoot.className = 'rank-modal-backdrop';
    modalRoot.hidden = true;
    document.body.appendChild(modalRoot);
  }
  return modalRoot;
}

function closeRankModal() {
  const modalRoot = document.getElementById('rank-modal-root');
  const rankBtn = document.getElementById('btn-rank-menu');
  if (modalRoot) {
    modalRoot.classList.remove('is-open');
    modalRoot.hidden = true;
    modalRoot.innerHTML = '';
  }
  if (rankBtn) {
    rankBtn.setAttribute('aria-expanded', 'false');
    rankBtn.focus();
  }
}

function openRankModal() {
  const modalRoot = getOrCreateRankModalRoot();
  const rankBtn = document.getElementById('btn-rank-menu');

  const rank = getRank(state.xp);
  const xpRemaining = rank.next !== null ? Math.max(0, rank.next - state.xp) : 0;

  modalRoot.innerHTML = `
    <div class="rank-modal" role="dialog" aria-modal="true" aria-labelledby="rank-modal-title">
      <div class="rank-modal-header">
        <div>
          <div class="eyebrow">Level- &amp; XP-System</div>
          <h2 id="rank-modal-title">Alle Ränge &amp; XP im Überblick</h2>
        </div>
        <button type="button" id="btn-rank-close" class="rank-modal-close" aria-label="Fenster schließen">×</button>
      </div>

      <div class="rank-modal-body">
        <div class="rank-summary-card">
          <div class="rank-summary-top">
            <strong>Aktuell: Lv.${rank.level} · ${rank.title}</strong>
            <span class="mono" style="color: var(--accent-deep); font-weight: 700;">${state.xp} XP</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="transform: scaleX(${rank.pct / 100});"></div>
          </div>
          <div style="font-size: 0.8rem; color: var(--ink-secondary);">
            ${
              rank.next !== null
                ? `Noch <strong class="mono">${xpRemaining} XP</strong> bis <strong>Lv.${rank.level + 1} · ${rank.nextTitle}</strong> (${rank.next} XP)`
                : 'Maximaler Rang erreicht – alle 10 Level gemeistert!'
            }
          </div>
        </div>

        <div>
          <div class="rank-section-title">So sammelst du XP</div>
          <div class="xp-guide-grid">
            <div class="xp-guide-item">
              <div>
                <strong>Sortier-Labor / Quellen</strong>
                <div style="font-size:0.75rem; color:var(--ink-muted);">Pro abgeschlossenem Spiel</div>
              </div>
              <span class="xp-guide-val mono">+50 / +60 XP</span>
            </div>
            <div class="xp-guide-item">
              <div>
                <strong>Erörterungs-Arena</strong>
                <div style="font-size:0.75rem; color:var(--ink-muted);">Argumente + Fazit gelöst</div>
              </div>
              <span class="xp-guide-val mono">+55 XP</span>
            </div>
            <div class="xp-guide-item">
              <div>
                <strong>Fehler-Radar</strong>
                <div style="font-size:0.75rem; color:var(--ink-muted);">Pro entschärfter Falle</div>
              </div>
              <span class="xp-guide-val mono">+25 XP</span>
            </div>
            <div class="xp-guide-item">
              <div>
                <strong>Theorie- / Daten-Sprint</strong>
                <div style="font-size:0.75rem; color:var(--ink-muted);">Erstlösung + Tagesbonus (≥50 %)</div>
              </div>
              <span class="xp-guide-val mono">+5 / +15 XP</span>
            </div>
          </div>
        </div>

        <div>
          <div class="rank-section-title">Alle ${RANKS.length} Ränge</div>
          <div class="rank-list">
            ${RANKS.map((r) => {
              const isCurrent = r.level === rank.level;
              const isUnlocked = state.xp >= r.minXp && !isCurrent;
              const statusClass = isCurrent ? 'is-current' : isUnlocked ? 'is-unlocked' : 'is-locked';
              const statusLabel = isCurrent ? 'Aktiv' : isUnlocked ? 'Erreicht ✓' : 'Gesperrt';
              return `
                <div class="rank-item ${statusClass}">
                  <span class="rank-lvl-badge mono">Lv.${r.level}</span>
                  <div class="rank-item-info">
                    <strong>${r.title}</strong>
                    <span>${r.desc}</span>
                  </div>
                  <div class="rank-item-xp">
                    <div class="mono" style="font-weight:700; color:var(--ink-primary);">${r.minXp} XP</div>
                    <div style="font-size:0.72rem;">${statusLabel}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  modalRoot.hidden = false;
  modalRoot.classList.add('is-open');
  if (rankBtn) rankBtn.setAttribute('aria-expanded', 'true');

  const closeBtn = document.getElementById('btn-rank-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeRankModal);
    closeBtn.focus();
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

  document.addEventListener('click', (e) => {
    if (e.target.closest('#btn-rank-menu, [data-open-rank-modal]')) {
      openRankModal();
      return;
    }
    const modalRoot = document.getElementById('rank-modal-root');
    if (modalRoot && e.target === modalRoot) {
      closeRankModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('rank-modal-root');
      if (modal && !modal.hidden) closeRankModal();
    }
  });

  window.addEventListener('hashchange', () => {
    cleanupAll();
    parseHash();
    renderCurrentView();
  });

  registerServiceWorker();
  renderCurrentView();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
