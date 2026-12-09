import { GESCHICHTE_DATA } from '../data/geschichte.js';

let activeMode = 'quiz'; // 'quiz' | 'timeline'
let poolFilter = 'all'; // 'all' | 'real' | 'prognosis'
let timedMode = false;
let quizRunning = false;
let quizDeck = [];
let qIndex = 0;
let score = 0;
let answeredIdx = null;
let timeLeft = 60;
let timerHandle = null;

let timelineOrder = [];
let timelineChecked = false;

function stopTimer() {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initTimeline() {
  let mixed = shuffle(GESCHICHTE_DATA.timelineEvents);
  if (mixed.every((item, idx) => item.order === idx + 1)) {
    [mixed[0], mixed[1]] = [mixed[1], mixed[0]];
  }
  timelineOrder = mixed;
  timelineChecked = false;
}

export function cleanupSprint() {
  stopTimer();
}

export function renderSprint(container, ctx, forceQuickStart = false) {
  const { state, t, awardXP, showToast, save } = ctx;

  if (timelineOrder.length === 0) initTimeline();

  function getFilteredPool() {
    let pool =
      state.examFilter === 'all'
        ? GESCHICHTE_DATA.sprintQuestions
        : GESCHICHTE_DATA.sprintQuestions.filter((q) => q.examId === state.examFilter);

    if (poolFilter === 'lernzettel') pool = pool.filter((q) => q.isLernzettel);
    if (poolFilter === 'real') pool = pool.filter((q) => !q.isPrognosis && !q.isLernzettel);
    if (poolFilter === 'prognosis') pool = pool.filter((q) => q.isPrognosis);

    return pool.length ? pool : GESCHICHTE_DATA.sprintQuestions;
  }

  function startQuiz(useTimer, maxQuestions = null) {
    stopTimer();
    timedMode = useTimer;
    const shuffled = shuffle(getFilteredPool());
    quizDeck = maxQuestions ? shuffled.slice(0, maxQuestions) : shuffled;
    qIndex = 0;
    score = 0;
    answeredIdx = null;
    quizRunning = true;
    timeLeft = 60;

    if (timedMode) {
      timerHandle = setInterval(() => {
        timeLeft -= 1;
        const el = document.querySelector('#sprint-timer-display');
        if (el) el.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) {
          stopTimer();
          qIndex = quizDeck.length;
          finishQuiz();
          rerender();
        }
      }, 1000);
    }
    rerender();
  }

  function finishQuiz() {
    stopTimer();
    if (score > state.sprintBestScore) {
      state.sprintBestScore = score;
      save();
    }
    const gained = score * 5;
    if (gained > 0) {
      awardXP(gained, null);
      showToast(`Sprint beendet: ${score}/${quizDeck.length} richtig (+${gained} XP)`);
    }
  }

  if (forceQuickStart) {
    activeMode = 'quiz';
    poolFilter = 'all';
    startQuiz(false, 8);
    return;
  }

  function rerender() {
    renderSprint(container, ctx, false);
  }

  const finished = quizRunning && qIndex >= quizDeck.length;
  const currentQ = quizRunning && !finished ? quizDeck[qIndex] : null;
  const currentPoolSize = getFilteredPool().length;

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operator: Benennen · Daten, Lernzettel &amp; Prognosen</div>
          <h1>Daten-Sprint &amp; Zeitstrahl</h1>
          <p class="lead">
            ${t(
              'Trainiere alle 40 Fragen (Lernzettel Klausur 1, echte Klausuren & Prognosen) – entspannt, in der Bus-Runde oder auf Zeit.',
              '40 kurze Fragen (inkl. komplettem Lernzettel J1.1!) + Zeitstrahl zum Sortieren.'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs">
        <button type="button" id="sprint-mode-quiz" class="filter-pill ${activeMode === 'quiz' ? 'is-active' : ''}" data-smode="quiz">
          Fakten-Quiz (Rekord: ${state.sprintBestScore})
        </button>
        <button type="button" id="sprint-mode-timeline" class="filter-pill ${activeMode === 'timeline' ? 'is-active' : ''}" data-smode="timeline">
          Zeitstrahl (12 Ereignisse) ${state.timelineSolved ? '✓' : ''}
        </button>
      </div>

      ${
        activeMode === 'quiz'
          ? !quizRunning
            ? `
              <section class="paper-card">
                <div class="subtabs" style="margin-bottom:14px;">
                  <button type="button" id="pool-all" class="filter-pill ${poolFilter === 'all' ? 'is-active' : ''}" data-pool="all">Alle (Mix)</button>
                  <button type="button" id="pool-lernzettel" class="filter-pill ${poolFilter === 'lernzettel' ? 'is-active' : ''}" data-pool="lernzettel">Lernzettel J1.1 (Neu!)</button>
                  <button type="button" id="pool-real" class="filter-pill ${poolFilter === 'real' ? 'is-active' : ''}" data-pool="real">Echte Klausuren</button>
                  <button type="button" id="pool-prognosis" class="filter-pill ${poolFilter === 'prognosis' ? 'is-active' : ''}" data-pool="prognosis">Klausur-Prognose</button>
                </div>

                <h2>Wähle dein Tempo (${currentPoolSize} Fragen bereit)</h2>
                <p class="lead" style="font-size:0.9rem; margin-bottom:20px;">
                  ${t(
                    'Deckt deinen gesamten Lernzettel (Moderne, Doppelrevolution, 3 Phasen, Adam Smith, 1815–1849, Reichsgründung 1871, Wahlrecht & Statistik-Methoden) sowie J1.2 komplett ab.',
                    'Kurz-Runde (8 Fragen) ist perfekt für 3 Minuten im Bus. Oder wähle oben gezielt „Lernzettel J1.1“!'
                  )}
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:10px;">
                  <button type="button" id="btn-start-bus" class="btn btn-primary">
                    Bus-Runde (8 Fragen, ohne Uhr)
                  </button>
                  <button type="button" id="btn-start-relaxed" class="btn btn-secondary">
                    Alle ${currentPoolSize} Fragen entspannt
                  </button>
                  <button type="button" id="btn-start-timed" class="btn btn-ink">
                    60-Sekunden-Sprint
                  </button>
                </div>
              </section>
            `
            : finished
            ? `
              <section class="paper-card">
                <span class="tag tag-sage">Runde abgeschlossen</span>
                <h2 style="margin-top:10px;">${score} von ${quizDeck.length} richtig!</h2>
                <p class="lead" style="font-size:0.92rem; margin-bottom:18px;">
                  ${
                    score === quizDeck.length
                      ? 'Makellos! Das sitzt wie eine Eins.'
                      : 'Starke Runde! Noch ein kurzer Durchgang und du knackst die 100 %.'
                  }
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:10px;">
                  <button type="button" id="btn-replay-bus" class="btn btn-primary">Noch eine Bus-Runde (8)</button>
                  <button type="button" id="btn-replay-all" class="btn btn-secondary">Alle Fragen</button>
                  <button type="button" id="btn-back-menu" class="btn btn-secondary">Auswahl ändern</button>
                </div>
              </section>
            `
            : `
              <section class="paper-card">
                <div class="sprint-header">
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span class="tag ${currentQ.isPrognosis ? 'tag-ochre' : 'tag-prussian'}">${currentQ.category}</span>
                    <span class="mono" style="font-size:0.82rem; color:var(--ink-muted);">Frage ${qIndex + 1} / ${quizDeck.length}</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="tag tag-sage">Punkte: ${score}</span>
                    ${timedMode ? `<span id="sprint-timer-display" class="timer-pill">${timeLeft}s</span>` : ''}
                  </div>
                </div>

                <h2 style="margin-bottom:18px;">${t(currentQ.question, currentQ.simpleQuestion)}</h2>

                <div class="choice-list">
                  ${currentQ.options
                    .map((opt, idx) => {
                      let cls = 'choice-btn';
                      if (answeredIdx !== null) {
                        if (idx === currentQ.answer) cls += ' is-correct';
                        else if (idx === answeredIdx) cls += ' is-wrong';
                      }
                      return `<button type="button" id="sprint-opt-${idx}" class="${cls}" data-qopt="${idx}" ${answeredIdx !== null ? 'disabled' : ''}>${opt}</button>`;
                    })
                    .join('')}
                </div>

                ${
                  answeredIdx !== null
                    ? `
                      <div class="feedback-box ${answeredIdx === currentQ.answer ? 'is-success' : 'is-error'}">
                        <strong>${answeredIdx === currentQ.answer ? 'Richtig!' : 'Nicht ganz:'}</strong>
                        ${t(currentQ.explanation, currentQ.simpleExplanation)}
                      </div>
                      <button type="button" id="btn-sprint-next" class="btn btn-primary" style="margin-top:16px; width:100%;">
                        ${qIndex + 1 === quizDeck.length ? 'Ergebnis anzeigen' : 'Nächste Frage →'}
                      </button>
                    `
                    : ''
                }
              </section>
            `
          : `
            <section class="paper-card">
              <div class="sprint-header">
                <div>
                  <h2>Zeitstrahl-Sortierer (1780er → 1933)</h2>
                  <p class="lead" style="font-size:0.86rem; margin-top:4px;">
                    ${t(
                      'Bringe alle 10 Schlüsselereignisse in die richtige chronologische Reihenfolge (frühestes oben).',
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
                          <button type="button" class="icon-btn" data-move-up="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Nach oben">↑</button>
                          <button type="button" class="icon-btn" data-move-down="${idx}" ${idx === timelineOrder.length - 1 ? 'disabled' : ''} aria-label="Nach unten">↓</button>
                        </div>
                      </div>`;
                  })
                  .join('')}
              </div>

              <div style="margin-top:18px; display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
                <button type="button" id="btn-timeline-check" class="btn btn-primary">Reihenfolge prüfen</button>
                ${
                  timelineChecked
                    ? `<span class="tag ${timelineOrder.every((e, i) => e.order === i + 1) ? 'tag-sage' : 'tag-ochre'}">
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
      stopTimer();
      activeMode = btn.dataset.smode;
      rerender();
    });
  });

  if (activeMode === 'quiz') {
    container.querySelectorAll('[data-pool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        poolFilter = btn.dataset.pool;
        rerender();
      });
    });

    const startBus = container.querySelector('#btn-start-bus') || container.querySelector('#btn-replay-bus');
    const startRelaxed = container.querySelector('#btn-start-relaxed') || container.querySelector('#btn-replay-all');
    const startTimed = container.querySelector('#btn-start-timed');
    const backMenu = container.querySelector('#btn-back-menu');

    if (startBus) startBus.addEventListener('click', () => startQuiz(false, 8));
    if (startRelaxed) startRelaxed.addEventListener('click', () => startQuiz(false, null));
    if (startTimed) startTimed.addEventListener('click', () => startQuiz(true, null));
    if (backMenu) {
      backMenu.addEventListener('click', () => {
        quizRunning = false;
        rerender();
      });
    }

    container.querySelectorAll('[data-qopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.qopt);
        answeredIdx = idx;
        if (idx === currentQ.answer) score += 1;
        rerender();
      });
    });

    const nextBtn = container.querySelector('#btn-sprint-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        qIndex += 1;
        answeredIdx = null;
        if (qIndex >= quizDeck.length) finishQuiz();
        rerender();
      });
    }
  } else {
    container.querySelector('#btn-timeline-shuffle').addEventListener('click', () => {
      initTimeline();
      rerender();
    });

    container.querySelectorAll('[data-move-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveUp);
        if (i > 0) {
          [timelineOrder[i - 1], timelineOrder[i]] = [timelineOrder[i], timelineOrder[i - 1]];
          timelineChecked = false;
          rerender();
        }
      });
    });

    container.querySelectorAll('[data-move-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveDown);
        if (i < timelineOrder.length - 1) {
          [timelineOrder[i + 1], timelineOrder[i]] = [timelineOrder[i], timelineOrder[i + 1]];
          timelineChecked = false;
          rerender();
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
      rerender();
    });
  }
}
