import { shuffle, withShuffledOptions } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';

export function createSprintController(config) {
  let poolId = 'all';
  let timed = false;
  let running = false;
  let reviewMode = false;
  let deck = [];
  let idx = 0;
  let score = 0;
  let ans = null;
  let timeLeft = 60;
  let timer = null;
  let missedInRun = [];
  let runMasteryXP = 0;
  let runDailyBonus = 0;
  let isNewRecord = false;

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function resetSession() {
    stopTimer();
    poolId = 'all';
    timed = false;
    running = false;
    reviewMode = false;
    deck = [];
    idx = 0;
    score = 0;
    ans = null;
    timeLeft = 60;
    missedInRun = [];
    runMasteryXP = 0;
    runDailyBonus = 0;
    isNewRecord = false;
  }

  function getPool(state) {
    const all = config.getAllQuestions();
    const filtered = config.filterPool(all, state, poolId);
    return filtered.length ? filtered : all;
  }

  function getWeakDeck(state) {
    const all = config.getAllQuestions();
    const weakIds = state.weakQuestions?.[config.subjectId] || [];
    return all.filter((q) => weakIds.includes(q.id));
  }

  function finishQuiz(ctx) {
    stopTimer();
    const summary = ctx.finishSprintRun(config.subjectId, score, deck.length);
    runDailyBonus = summary.dailyBonusXP;
    isNewRecord = summary.isNewRecord;
    const totalXP = runMasteryXP + runDailyBonus;

    if (totalXP > 0) {
      ctx.showToast(`Sprint: ${score}/${deck.length} richtig (+${totalXP} XP)`);
    } else if (deck.length > 0) {
      ctx.showToast(`Sprint: ${score}/${deck.length} richtig`);
    }
  }

  function startQuiz(container, ctx, rerender, opts = {}) {
    const { useTimer = false, maxQ = null, customDeck = null, isReview = false } = opts;
    stopTimer();
    timed = useTimer;
    reviewMode = isReview;

    const source = customDeck && customDeck.length ? customDeck : getPool(ctx.state);
    const mixed = shuffle(source).map(withShuffledOptions);
    deck = maxQ ? mixed.slice(0, maxQ) : mixed;
    idx = 0;
    score = 0;
    ans = null;
    timeLeft = 60;
    missedInRun = [];
    runMasteryXP = 0;
    runDailyBonus = 0;
    isNewRecord = false;
    running = deck.length > 0;

    if (timed && running) {
      timer = setInterval(() => {
        if (!container.isConnected) {
          stopTimer();
          return;
        }
        timeLeft -= 1;
        const el = container.querySelector('#sprint-timer-display');
        if (el) el.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) {
          stopTimer();
          idx = deck.length;
          finishQuiz(ctx);
          preserveFocus(container, rerender, '#btn-sprint-retry-wrong');
        }
      }, 1000);
    }

    preserveFocus(container, rerender, '#sprint-opt-0');
  }

  function startQuickBus(container, ctx, rerender) {
    poolId = 'all';
    startQuiz(container, ctx, rerender, { useTimer: false, maxQ: 8 });
  }

  function renderQuizHTML(ctx) {
    const { state, t } = ctx;
    const allQuestions = config.getAllQuestions();
    const currentPool = getPool(state);
    const weakDeck = getWeakDeck(state);
    const masteredPrefix = `${config.subjectId}:`;
    const validIds = new Set(allQuestions.map((q) => q.id));
    const masteredCount = (state.solvedSprintQuestions || []).filter(
      (k) => k.startsWith(masteredPrefix) && validIds.has(k.slice(masteredPrefix.length))
    ).length;
    const bestScore = state.sprintBestScores?.[config.subjectId] || 0;

    const finished = running && idx >= deck.length;
    const currentQ = running && !finished ? deck[idx] : null;
    const totalRunXP = runMasteryXP + runDailyBonus;

    if (!running) {
      const hintText =
        typeof config.menuHintNormal === 'function'
          ? config.menuHintNormal(currentPool.length)
          : config.menuHintNormal;
      const simpleHintText =
        typeof config.menuHintSimple === 'function'
          ? config.menuHintSimple(currentPool.length)
          : config.menuHintSimple;

      return `
        <section class="paper-card">
          <div class="subtabs" style="margin-bottom:14px;" role="tablist" aria-label="Fragenpool wählen">
            ${config.pools
              .map(
                (p) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${poolId === p.id ? 'true' : 'false'}"
                  id="pool-${config.subjectId}-${p.id}"
                  class="filter-pill ${poolId === p.id ? 'is-active' : ''}"
                  data-pool="${p.id}"
                >${p.label}</button>`
              )
              .join('')}
          </div>

          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="tag tag-sage">${masteredCount} / ${allQuestions.length} Fragen gemeistert</span>
            <span class="tag tag-neutral">Rekord: ${bestScore}</span>
          </div>

          <h2>Wähle dein Tempo (${currentPool.length} Fragen bereit)</h2>
          <p class="lead" style="font-size:0.9rem; margin-bottom:20px;">
            ${t(hintText, simpleHintText)}
          </p>

          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button type="button" id="btn-start-bus" class="btn btn-primary">
              Bus-Runde (8 Fragen, ohne Uhr)
            </button>
            <button type="button" id="btn-start-relaxed" class="btn btn-secondary">
              Alle ${currentPool.length} Fragen entspannt
            </button>
            <button type="button" id="btn-start-timed" class="btn btn-ink">
              60-Sekunden-Sprint
            </button>
            ${
              weakDeck.length > 0
                ? `<button type="button" id="btn-sprint-weak" class="btn btn-ochre">
                    Schwächen-Training (${weakDeck.length} offene Fehler)
                  </button>`
                : ''
            }
          </div>
        </section>
      `;
    }

    if (finished) {
      return `
        <section class="paper-card">
          <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
            <span class="tag tag-sage">Runde abgeschlossen</span>
            ${isNewRecord ? `<span class="tag tag-ochre">Neuer Rekord: ${score}!</span>` : ''}
            ${totalRunXP > 0 ? `<span class="tag tag-prussian">+${totalRunXP} XP verdient</span>` : ''}
          </div>
          <h2 style="margin-top:10px;">${score} von ${deck.length} richtig!</h2>
          <p class="lead" style="font-size:0.92rem; margin-bottom:18px;">
            ${
              score === deck.length
                ? 'Makellos! Das sitzt wie eine Eins.'
                : missedInRun.length > 0
                ? `Du hattest ${missedInRun.length} unsichere ${missedInRun.length === 1 ? 'Frage' : 'Fragen'} – wiederhole sie direkt, bis sie sitzen!`
                : 'Starke Runde! Noch ein kurzer Durchgang und du knackst die 100 %.'
            }
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            ${
              missedInRun.length > 0
                ? `<button type="button" id="btn-sprint-retry-wrong" class="btn btn-ochre">
                    Falsche Fragen wiederholen (${missedInRun.length})
                  </button>`
                : ''
            }
            <button type="button" id="btn-replay-bus" class="btn btn-primary">Noch eine Bus-Runde (8)</button>
            <button type="button" id="btn-replay-all" class="btn btn-secondary">Alle Fragen</button>
            <button type="button" id="btn-back-menu" class="btn btn-secondary">Auswahl ändern</button>
          </div>
        </section>
      `;
    }

    const tagClass = config.getTagClass ? config.getTagClass(currentQ) : 'tag-prussian';
    return `
      <section class="paper-card">
        <div class="sprint-header">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${reviewMode ? `<span class="tag tag-ochre">Fehler-Wiederholung</span>` : ''}
            <span class="tag ${tagClass}">${currentQ.category}</span>
            <span class="mono" style="font-size:0.82rem; color:var(--ink-muted);">Frage ${idx + 1} / ${deck.length}</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="tag tag-sage">Punkte: ${score}</span>
            ${timed ? `<span id="sprint-timer-display" class="timer-pill">${timeLeft}s</span>` : ''}
          </div>
        </div>

        <h2 style="margin-bottom:18px;">${t(currentQ.question, currentQ.simpleQuestion)}</h2>

        <div class="choice-list">
          ${currentQ.options
            .map((opt, optIdx) => {
              let cls = 'choice-btn';
              if (ans !== null) {
                if (optIdx === currentQ.answer) cls += ' is-correct';
                else if (optIdx === ans) cls += ' is-wrong';
              }
              return `
                <button
                  type="button"
                  id="sprint-opt-${optIdx}"
                  class="${cls}"
                  data-qopt="${optIdx}"
                  ${ans !== null ? 'disabled' : ''}
                >${opt}</button>`;
            })
            .join('')}
        </div>

        ${
          ans !== null
            ? `
              <div class="feedback-box ${ans === currentQ.answer ? 'is-success' : 'is-error'}" role="status" aria-live="polite">
                <strong>${ans === currentQ.answer ? 'Richtig!' : 'Nicht ganz:'}</strong>
                ${t(currentQ.explanation, currentQ.simpleExplanation)}
              </div>
              <button type="button" id="btn-sprint-next" class="btn btn-primary" style="margin-top:16px; width:100%;">
                ${idx + 1 === deck.length ? 'Ergebnis anzeigen' : 'Nächste Frage →'}
              </button>
            `
            : ''
        }
      </section>
    `;
  }

  function bindQuizEvents(container, ctx, rerender) {
    const { state } = ctx;
    const allQuestions = config.getAllQuestions();
    const finished = running && idx >= deck.length;
    const currentQ = running && !finished ? deck[idx] : null;

    container.querySelectorAll('[data-pool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        poolId = btn.dataset.pool;
        preserveFocus(container, rerender, `#pool-${config.subjectId}-${poolId}`);
      });
    });

    const startBus = container.querySelector('#btn-start-bus') || container.querySelector('#btn-replay-bus');
    const startRelaxed = container.querySelector('#btn-start-relaxed') || container.querySelector('#btn-replay-all');
    const startTimed = container.querySelector('#btn-start-timed');
    const startWeak = container.querySelector('#btn-sprint-weak');
    const retryWrong = container.querySelector('#btn-sprint-retry-wrong');
    const backMenu = container.querySelector('#btn-back-menu');

    if (startBus) {
      startBus.addEventListener('click', () =>
        startQuiz(container, ctx, rerender, { useTimer: false, maxQ: 8 })
      );
    }
    if (startRelaxed) {
      startRelaxed.addEventListener('click', () =>
        startQuiz(container, ctx, rerender, { useTimer: false, maxQ: null })
      );
    }
    if (startTimed) {
      startTimed.addEventListener('click', () =>
        startQuiz(container, ctx, rerender, { useTimer: true, maxQ: null })
      );
    }
    if (startWeak) {
      startWeak.addEventListener('click', () => {
        const weakDeck = getWeakDeck(state);
        startQuiz(container, ctx, rerender, { useTimer: false, customDeck: weakDeck, isReview: true });
      });
    }
    if (retryWrong) {
      retryWrong.addEventListener('click', () => {
        const reviewCopy = [...missedInRun];
        startQuiz(container, ctx, rerender, { useTimer: false, customDeck: reviewCopy, isReview: true });
      });
    }
    if (backMenu) {
      backMenu.addEventListener('click', () => {
        running = false;
        preserveFocus(container, rerender, '#btn-start-bus');
      });
    }

    container.querySelectorAll('[data-qopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ans !== null || !currentQ) return;
        const chosenIdx = Number(btn.dataset.qopt);
        ans = chosenIdx;
        const isCorrect = chosenIdx === currentQ.answer;
        const res = ctx.recordSprintAnswer(config.subjectId, currentQ.id, isCorrect);
        runMasteryXP += res.xpAwarded;

        if (isCorrect) {
          score += 1;
        } else {
          const rawQ = allQuestions.find((q) => q.id === currentQ.id) || currentQ;
          if (!missedInRun.some((m) => m.id === rawQ.id)) {
            missedInRun.push(rawQ);
          }
        }
        preserveFocus(container, rerender, '#btn-sprint-next');
      });
    });

    const nextBtn = container.querySelector('#btn-sprint-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        idx += 1;
        ans = null;
        if (idx >= deck.length) {
          finishQuiz(ctx);
          preserveFocus(container, rerender, missedInRun.length > 0 ? '#btn-sprint-retry-wrong' : '#btn-replay-bus');
        } else {
          preserveFocus(container, rerender, '#sprint-opt-0');
        }
      });
    }
  }

  function renderFullPage(container, ctx, forceQuickStart = false) {
    const rerender = () => renderFullPage(container, ctx, false);

    if (forceQuickStart) {
      startQuickBus(container, ctx, rerender);
      return;
    }

    const { t } = ctx;
    const allCount = config.getAllQuestions().length;
    const leadText =
      typeof config.leadNormal === 'function' ? config.leadNormal(allCount) : config.leadNormal;
    const simpleLeadText =
      typeof config.leadSimple === 'function' ? config.leadSimple(allCount) : config.leadSimple;

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div>
            <div class="eyebrow">${config.eyebrow}</div>
            <h1>${config.title}</h1>
            <p class="lead">${t(leadText, simpleLeadText)}</p>
          </div>
        </div>
        ${renderQuizHTML(ctx)}
      </div>
    `;

    bindQuizEvents(container, ctx, rerender);
  }

  return {
    renderQuizHTML,
    bindQuizEvents,
    renderFullPage,
    startQuickBus,
    cleanup: stopTimer,
    resetSession
  };
}
