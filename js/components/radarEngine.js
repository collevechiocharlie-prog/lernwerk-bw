import { shuffleChoiceObjects } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';

export function createRadarController(config) {
  let currentIdx = 0;
  let chosenOpt = null;
  let shuffledMap = {};

  function resetSession() {
    currentIdx = 0;
    chosenOpt = null;
    shuffledMap = {};
  }

  function render(container, ctx) {
    const { state, t, awardXP, showToast } = ctx;
    const items = config.getItems(state);
    if (!items.length) return;

    if (currentIdx >= items.length) currentIdx = 0;
    const item = items[currentIdx];

    if (!shuffledMap[item.id]) {
      shuffledMap[item.id] = shuffleChoiceObjects(item.options);
    }
    const shuffledOpts = shuffledMap[item.id];
    const missionKey = (id) => `${config.missionPrefix}:${id}`;
    const masteredCount = items.filter((m) => state.completedMissions.includes(missionKey(m.id))).length;
    const answered = chosenOpt !== null;
    const isCorrect = answered && Boolean(shuffledOpts[chosenOpt]?.correct);

    const rerender = (preferredSelector = null) => {
      preserveFocus(container, () => render(container, ctx), preferredSelector);
    };

    const leadText =
      typeof config.leadNormal === 'function' ? config.leadNormal(items.length) : config.leadNormal;
    const simpleLeadText =
      typeof config.leadSimple === 'function' ? config.leadSimple(items.length) : config.leadSimple;

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div>
            <div class="eyebrow">${config.eyebrow}</div>
            <h1>${config.title}</h1>
            <p class="lead">${t(leadText, simpleLeadText)}</p>
          </div>
          <span class="tag tag-ochre">${masteredCount} / ${items.length} entschärft</span>
        </div>

        <div class="subtabs" role="tablist" aria-label="Fall auswählen">
          ${items
            .map(
              (m, i) => `
              <button
                type="button"
                role="tab"
                aria-selected="${i === currentIdx ? 'true' : 'false'}"
                id="radar-pill-${m.id}"
                class="filter-pill ${i === currentIdx ? 'is-active' : ''}"
                data-ridx="${i}"
              >
                #${i + 1} ${state.completedMissions.includes(missionKey(m.id)) ? '✓' : ''}
              </button>`
            )
            .join('')}
        </div>

        <section class="paper-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span class="tag ${config.badgeTagClass}">${item.badge}</span>
            <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Fall ${currentIdx + 1} / ${items.length}</span>
          </div>

          <h2 style="margin-top:10px;">${item.title}</h2>

          <div class="snippet-box" aria-label="Beispiel-Klausurausschnitt">${item.snippet}</div>

          <p style="font-weight:600; margin:0 0 12px;">${t(item.question, item.simpleQuestion)}</p>

          <div class="choice-list">
            ${shuffledOpts
              .map((opt, idx) => {
                let cls = 'choice-btn';
                if (answered) {
                  if (opt.correct) cls += ' is-correct';
                  else if (idx === chosenOpt) cls += ' is-wrong';
                }
                return `
                  <button
                    type="button"
                    id="radar-opt-${idx}"
                    class="${cls}"
                    data-ropt="${idx}"
                    ${answered ? 'disabled' : ''}
                  >${opt.text}</button>`;
              })
              .join('')}
          </div>

          ${
            answered
              ? `
                <div class="feedback-box ${isCorrect ? 'is-success' : 'is-error'}" role="status" aria-live="polite">
                  <strong>${isCorrect ? 'Falle erkannt!' : 'Merksatz:'}</strong>
                  ${t(item.takeaway, item.simpleTakeaway)}
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
                  ${
                    !isCorrect
                      ? `<button type="button" id="btn-radar-retry" class="btn btn-ochre" style="flex:1 1 200px;">
                          Nochmal versuchen (neu gemischt)
                        </button>`
                      : ''
                  }
                  <button type="button" id="btn-radar-next" class="btn btn-primary" style="flex:1 1 200px;">
                    ${currentIdx + 1 < items.length ? 'Nächste Falle →' : 'Zurück zu Fall #1'}
                  </button>
                </div>
              `
              : ''
          }
        </section>
      </div>
    `;

    container.querySelectorAll('[data-ridx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentIdx = Number(btn.dataset.ridx);
        chosenOpt = null;
        rerender(`#radar-pill-${items[currentIdx].id}`);
      });
    });

    container.querySelectorAll('[data-ropt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (chosenOpt !== null) return;
        const idx = Number(btn.dataset.ropt);
        chosenOpt = idx;
        const ok = Boolean(shuffledOpts[idx]?.correct);
        if (ok) {
          const xp = awardXP(25, missionKey(item.id));
          if (xp > 0) showToast(`${config.toastSolved} +${xp} XP`);
        }
        rerender(ok ? '#btn-radar-next' : '#btn-radar-retry');
      });
    });

    const retryBtn = container.querySelector('#btn-radar-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        delete shuffledMap[item.id];
        chosenOpt = null;
        rerender('#radar-opt-0');
      });
    }

    const nextBtn = container.querySelector('#btn-radar-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIdx = (currentIdx + 1) % items.length;
        chosenOpt = null;
        rerender('#radar-opt-0');
      });
    }
  }

  return { render, resetSession };
}
