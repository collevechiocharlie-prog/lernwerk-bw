import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { shuffle } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';
import { createSprintController } from '../components/sprintEngine.js';

let activeMode = 'quiz'; // 'quiz' | 'timeline'
let timelineOrder = [];
let timelineChecked = false;

const sprintCtrl = createSprintController({
  subjectId: 'geschichte',
  eyebrow: 'Operator: Benennen · Daten, Lernzettel & Prognosen',
  title: 'Daten-Sprint & Zeitstrahl',
  leadNormal: (n) =>
    `Trainiere alle ${n} Fragen (Lernzettel Klausur 1, echte Klausuren & Prognosen) – entspannt, in der Bus-Runde oder auf Zeit.`,
  leadSimple: (n) =>
    `${n} kurze Fragen (inkl. komplettem Lernzettel J1.1!) + ${GESCHICHTE_DATA.timelineEvents.length}er-Zeitstrahl zum Sortieren.`,
  menuHintNormal:
    'Deckt deinen gesamten Lernzettel (Moderne, Doppelrevolution, 3 Phasen, Adam Smith, 1815–1849, Reichsgründung 1871, Wahlrecht & Statistik-Methoden) sowie J1.2 komplett ab.',
  menuHintSimple:
    'Kurz-Runde (8 Fragen) ist perfekt für 3 Minuten im Bus. Oder wähle oben gezielt „Lernzettel J1.1“!',
  pools: [
    { id: 'all', label: 'Alle (Mix)' },
    { id: 'lernzettel', label: 'Lernzettel J1.1 (Neu!)' },
    { id: 'real', label: 'Echte Klausuren' },
    { id: 'prognosis', label: 'Klausur-Prognose' }
  ],
  getAllQuestions: () => GESCHICHTE_DATA.sprintQuestions,
  filterPool: (all, state, poolId) => {
    let pool = state.examFilter === 'all' ? all : all.filter((q) => q.examId === state.examFilter);
    if (poolId === 'lernzettel') pool = pool.filter((q) => q.isLernzettel);
    if (poolId === 'real') pool = pool.filter((q) => !q.isPrognosis && !q.isLernzettel);
    if (poolId === 'prognosis') pool = pool.filter((q) => q.isPrognosis);
    return pool.length ? pool : all;
  },
  getTagClass: (q) => (q.isPrognosis ? 'tag-ochre' : 'tag-prussian')
});

function initTimeline() {
  const mixed = shuffle(GESCHICHTE_DATA.timelineEvents);
  if (mixed.length >= 2 && mixed.every((item, idx) => item.order === idx + 1)) {
    [mixed[0], mixed[1]] = [mixed[1], mixed[0]];
  }
  timelineOrder = mixed;
  timelineChecked = false;
}

export function cleanupSprint() {
  sprintCtrl.cleanup();
}

export function resetSprintSession() {
  activeMode = 'quiz';
  timelineOrder = [];
  timelineChecked = false;
  sprintCtrl.resetSession();
}

export function renderSprint(container, ctx, forceQuickStart = false) {
  const { state, t, awardXP, showToast, save } = ctx;

  if (timelineOrder.length === 0) initTimeline();

  const rerender = (preferredSelector = null) => {
    preserveFocus(container, () => renderSprint(container, ctx, false), preferredSelector);
  };

  if (forceQuickStart) {
    activeMode = 'quiz';
    sprintCtrl.startQuickBus(container, ctx, () => renderSprint(container, ctx, false));
    return;
  }

  const bestScore = state.sprintBestScores?.geschichte || 0;
  const totalQuestions = GESCHICHTE_DATA.sprintQuestions.length;
  const timelineCount = GESCHICHTE_DATA.timelineEvents.length;

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operator: Benennen · Daten, Lernzettel &amp; Prognosen</div>
          <h1>Daten-Sprint &amp; Zeitstrahl</h1>
          <p class="lead">
            ${t(
              `Trainiere alle ${totalQuestions} Fragen (Lernzettel Klausur 1, echte Klausuren & Prognosen) – entspannt, in der Bus-Runde oder auf Zeit.`,
              `${totalQuestions} kurze Fragen (inkl. komplettem Lernzettel J1.1!) + ${timelineCount}er-Zeitstrahl zum Sortieren.`
            )}
          </p>
        </div>
      </div>

      <div class="subtabs" role="tablist" aria-label="Sprint-Modus wählen">
        <button
          type="button"
          role="tab"
          aria-selected="${activeMode === 'quiz' ? 'true' : 'false'}"
          id="sprint-mode-quiz"
          class="filter-pill ${activeMode === 'quiz' ? 'is-active' : ''}"
          data-smode="quiz"
        >
          Fakten-Quiz (Rekord: ${bestScore})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="${activeMode === 'timeline' ? 'true' : 'false'}"
          id="sprint-mode-timeline"
          class="filter-pill ${activeMode === 'timeline' ? 'is-active' : ''}"
          data-smode="timeline"
        >
          Zeitstrahl (${timelineCount} Ereignisse) ${state.timelineSolved ? '✓' : ''}
        </button>
      </div>

      ${
        activeMode === 'quiz'
          ? sprintCtrl.renderQuizHTML(ctx)
          : `
            <section class="paper-card">
              <div class="sprint-header">
                <div>
                  <h2>Zeitstrahl-Sortierer (1780er → 1933)</h2>
                  <p class="lead" style="font-size:0.86rem; margin-top:4px;">
                    ${t(
                      `Bringe alle ${timelineCount} Schlüsselereignisse in die richtige chronologische Reihenfolge (frühestes oben).`,
                      'Sortiere mit ↑ und ↓ von alt (oben) nach neu (unten).'
                    )}
                  </p>
                </div>
                <button type="button" id="btn-timeline-shuffle" class="btn btn-secondary btn-sm">Neu mischen</button>
              </div>

              <div class="timeline-list">
                ${timelineOrder
                  .map((ev, idx) => {
                    const isRight = timelineChecked && ev.order === idx + 1;
                    const isWrong = timelineChecked && ev.order !== idx + 1;
                    return `
                      <div class="timeline-row ${isRight ? 'is-right' : ''} ${isWrong ? 'is-wrong' : ''}">
                        <div>
                          <strong style="font-size:0.94rem;">${idx + 1}. ${ev.label}</strong>
                          ${
                            timelineChecked
                              ? `<div class="mono" style="font-size:0.78rem; color:var(--ink-secondary); margin-top:2px;">${ev.year} ${isRight ? '✓' : `(Platz ${ev.order})`}</div>`
                              : ''
                          }
                        </div>
                        <div class="timeline-controls">
                          <button type="button" id="tl-up-${idx}" class="icon-btn" data-move-up="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Nach oben">↑</button>
                          <button type="button" id="tl-down-${idx}" class="icon-btn" data-move-down="${idx}" ${idx === timelineOrder.length - 1 ? 'disabled' : ''} aria-label="Nach unten">↓</button>
                        </div>
                      </div>`;
                  })
                  .join('')}
              </div>

              <div style="margin-top:18px; display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                <button type="button" id="btn-timeline-check" class="btn btn-primary">Reihenfolge prüfen</button>
                ${
                  timelineChecked
                    ? `<span class="tag ${timelineOrder.every((e, i) => e.order === i + 1) ? 'tag-sage' : 'tag-ochre'}" role="status" aria-live="polite">
                        ${timelineOrder.filter((e, i) => e.order === i + 1).length} / ${timelineOrder.length} richtig
                      </span>`
                    : ''
                }
              </div>
            </section>
          `
      }
    </div>
  `;

  container.querySelectorAll('[data-smode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sprintCtrl.cleanup();
      activeMode = btn.dataset.smode;
      rerender(`#sprint-mode-${activeMode}`);
    });
  });

  if (activeMode === 'quiz') {
    sprintCtrl.bindQuizEvents(container, ctx, () => renderSprint(container, ctx, false));
  } else {
    container.querySelector('#btn-timeline-shuffle').addEventListener('click', () => {
      initTimeline();
      rerender('#btn-timeline-shuffle');
    });

    container.querySelectorAll('[data-move-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveUp);
        if (i > 0) {
          [timelineOrder[i - 1], timelineOrder[i]] = [timelineOrder[i], timelineOrder[i - 1]];
          timelineChecked = false;
          const nextIdx = i - 1;
          rerender(nextIdx > 0 ? `#tl-up-${nextIdx}` : `#tl-down-${nextIdx}`);
        }
      });
    });

    container.querySelectorAll('[data-move-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveDown);
        if (i < timelineOrder.length - 1) {
          [timelineOrder[i + 1], timelineOrder[i]] = [timelineOrder[i], timelineOrder[i + 1]];
          timelineChecked = false;
          const nextIdx = i + 1;
          rerender(nextIdx < timelineOrder.length - 1 ? `#tl-down-${nextIdx}` : `#tl-up-${nextIdx}`);
        }
      });
    });

    container.querySelector('#btn-timeline-check').addEventListener('click', () => {
      timelineChecked = true;
      const allCorrect = timelineOrder.every((ev, idx) => ev.order === idx + 1);
      if (allCorrect) {
        state.timelineSolved = true;
        save();
        const xp = awardXP(45, 'timeline:j1');
        showToast(xp > 0 ? `Perfekter Zeitstrahl! +${xp} XP` : 'Zeitstrahl fehlerfrei gelöst!');
      }
      rerender('#btn-timeline-check');
    });
  }
}
