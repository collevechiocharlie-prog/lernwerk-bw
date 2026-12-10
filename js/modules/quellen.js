import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { shuffleChoiceObjects } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';

let activeSourceId = null;
let missionIndex = 0;
let stepSolved = false;
let stepFeedback = null;
let foundSegmentIds = new Set();
let wrongSegmentId = null;
let wrongChoiceIndices = new Set();
let shuffledChoiceMap = {};

function getFilteredSources(examFilter) {
  if (examFilter === 'all') return GESCHICHTE_DATA.sources;
  const filtered = GESCHICHTE_DATA.sources.filter((s) => s.examId === examFilter);
  return filtered.length ? filtered : GESCHICHTE_DATA.sources;
}

function resetMissionState() {
  missionIndex = 0;
  stepSolved = false;
  stepFeedback = null;
  foundSegmentIds = new Set();
  wrongSegmentId = null;
  wrongChoiceIndices = new Set();
  shuffledChoiceMap = {};
}

export function resetQuellenSession() {
  activeSourceId = null;
  resetMissionState();
}

export function renderQuellen(container, ctx) {
  const { state, t, awardXP, showToast } = ctx;
  const sources = getFilteredSources(state.examFilter);

  if (!activeSourceId || !sources.some((s) => s.id === activeSourceId)) {
    activeSourceId = sources[0].id;
    resetMissionState();
  }

  const source = sources.find((s) => s.id === activeSourceId);
  const mission = source.missions[missionIndex];
  const isAllDone = missionIndex >= source.missions.length;

  const choiceKey = `${source.id}:${missionIndex}`;
  let choiceOptions = [];
  if (!isAllDone && mission.type === 'choice') {
    if (!shuffledChoiceMap[choiceKey]) {
      shuffledChoiceMap[choiceKey] = shuffleChoiceObjects(mission.options);
    }
    choiceOptions = shuffledChoiceMap[choiceKey];
  }

  const rerender = (preferredSelector = null) => {
    preserveFocus(container, () => renderQuellen(container, ctx), preferredSelector);
  };

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operator: Analysieren (4 Arbeitsschritte)</div>
          <h1>Quellen-Detektiv</h1>
          <p class="lead">
            ${t(
              'Zerlege echte Klausurquellen & wahrscheinliche Prüfungsquellen Schritt für Schritt direkt am Originaltext.',
              'Tipp: Im Einfachen Modus siehst du unter jedem alten Satz eine kurze, moderne Übersetzung!'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs" role="tablist" aria-label="Quelle auswählen">
        ${sources
          .map(
            (s) => `
            <button
              type="button"
              role="tab"
              aria-selected="${s.id === activeSourceId ? 'true' : 'false'}"
              id="src-tab-${s.id}"
              class="filter-pill ${s.id === activeSourceId ? 'is-active' : ''}"
              data-source-id="${s.id}"
            >
              ${s.shortTab}${state.completedMissions.includes(`source:${s.id}`) ? ' ✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      <div class="source-workspace">
        <article class="source-paper" aria-label="Historische Textquelle">
          <span class="tag ${source.isPrognosis ? 'tag-prussian' : 'tag-crimson'}">${source.tag}</span>
          <h2 style="margin-top: 10px;">${source.title}</h2>
          <p class="source-citation">${source.citation}</p>

          ${
            !isAllDone && mission.type === 'highlight' && !stepSolved
              ? `<div class="feedback-box is-info" style="margin-top:0; margin-bottom:14px;">
                  <strong>Tippe unten auf den passenden Textabschnitt!</strong>
                </div>`
              : ''
          }

          <div class="source-segments">
            ${source.segments
              .map((seg) => {
                const isSelectable = !isAllDone && mission.type === 'highlight' && !stepSolved;
                const isFound = foundSegmentIds.has(seg.id);
                const isWrong = wrongSegmentId === seg.id;
                const classes = [
                  'source-segment',
                  isSelectable ? 'is-selectable' : '',
                  isFound ? 'is-found' : '',
                  isWrong ? 'is-wrong-flash' : ''
                ]
                  .filter(Boolean)
                  .join(' ');
                return `
                  <button
                    type="button"
                    id="seg-${seg.id}"
                    class="${classes}"
                    data-seg-id="${seg.id}"
                    ${isSelectable ? '' : 'disabled'}
                  >
                    <span class="seg-lines">${seg.lines}</span>
                    <span>
                      ${seg.text}
                      ${
                        state.simpleMode && seg.simple
                          ? `<span class="seg-simple-box">Klartext: ${seg.simple}</span>`
                          : ''
                      }
                    </span>
                  </button>`;
              })
              .join('')}
          </div>

          <div class="vocab-strip" aria-label="Worterklärungen">
            ${source.vocab
              .map((v) => `<span class="vocab-chip"><strong>${v.term}:</strong> ${v.meaning}</span>`)
              .join('')}
          </div>
        </article>

        <aside class="mission-panel" aria-label="Analyse-Auftrag">
          <div class="step-dots">
            ${source.missions
              .map((_, idx) => {
                let cls = 'step-dot';
                if (idx < missionIndex || isAllDone) cls += ' is-done';
                else if (idx === missionIndex) cls += ' is-current';
                return `<span class="${cls}"></span>`;
              })
              .join('')}
          </div>

          ${
            isAllDone
              ? `
                <span class="tag tag-sage">Quelle gemeistert ✓</span>
                <h2 style="margin-top:10px;">Alle Schritte gelöst!</h2>
                <p class="lead" style="font-size:0.92rem;">
                  ${t(
                    'Du hast Formalia, Belegstellen, Sprache, historischen Kontext und Kernaussage dieser Quelle sicher drauf.',
                    'Super gemacht! Du kennst jetzt alle wichtigen Stellen und Fakten zu dieser Quelle.'
                  )}
                </p>
                <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:18px;">
                  <button type="button" id="btn-source-replay" class="btn btn-secondary">Nochmal üben</button>
                  <button type="button" id="btn-source-guide" class="btn btn-ink">Satzbausteine</button>
                </div>
              `
              : `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="tag tag-prussian">${mission.step}</span>
                  <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">
                    ${missionIndex + 1} / ${source.missions.length}
                  </span>
                </div>
                <p class="mission-prompt">${t(mission.prompt, mission.simplePrompt)}</p>

                ${
                  mission.type === 'choice'
                    ? `
                      <div class="choice-list">
                        ${choiceOptions
                          .map((opt, idx) => {
                            let cls = 'choice-btn';
                            let disabled = false;
                            if (stepSolved) {
                              disabled = true;
                              if (opt.correct) cls += ' is-correct';
                              else if (wrongChoiceIndices.has(idx)) cls += ' is-wrong';
                            } else if (wrongChoiceIndices.has(idx)) {
                              disabled = true;
                              cls += ' is-wrong';
                            }
                            return `
                              <button
                                type="button"
                                id="src-choice-${idx}"
                                class="${cls}"
                                data-choice-idx="${idx}"
                                ${disabled ? 'disabled' : ''}
                              >${t(opt.text, opt.simpleText)}</button>`;
                          })
                          .join('')}
                      </div>
                    `
                    : `
                      <p style="font-size:0.86rem; color:var(--ink-secondary); margin:0 0 12px;">
                        ${t(
                          'Tippe auf den passenden Abschnitt in der Textquelle.',
                          'Scrolle kurz zum Text und tippe den passenden Abschnitt an.'
                        )}
                      </p>
                      ${
                        !stepSolved
                          ? `<button type="button" id="btn-show-hint" class="btn btn-secondary btn-sm">Tipp anzeigen</button>`
                          : ''
                      }
                    `
                }

                ${
                  stepFeedback
                    ? `<div class="feedback-box ${stepFeedback.type === 'success' ? 'is-success' : stepFeedback.type === 'info' ? 'is-info' : 'is-error'}" role="status" aria-live="polite">
                        ${stepFeedback.text}
                      </div>`
                    : ''
                }

                ${
                  stepSolved
                    ? `<div style="margin-top:16px;">
                        <button type="button" id="btn-next-mission" class="btn btn-primary" style="width:100%;">
                          ${missionIndex + 1 === source.missions.length ? 'Quelle abschließen (+60 XP)' : 'Nächster Schritt →'}
                        </button>
                      </div>`
                    : ''
                }
              `
          }
        </aside>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-source-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSourceId = btn.dataset.sourceId;
      resetMissionState();
      rerender(`#src-tab-${activeSourceId}`);
    });
  });

  if (isAllDone) {
    container.querySelector('#btn-source-replay').addEventListener('click', () => {
      resetMissionState();
      rerender('#src-choice-0');
    });
    container.querySelector('#btn-source-guide').addEventListener('click', () => {
      ctx.navigate('tipps');
    });
    return;
  }

  if (mission.type === 'choice') {
    container.querySelectorAll('[data-choice-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (stepSolved) return;
        const idx = Number(btn.dataset.choiceIdx);
        const opt = choiceOptions[idx];
        if (!opt) return;

        if (opt.correct) {
          stepSolved = true;
          stepFeedback = { type: 'success', text: t(opt.feedback, opt.simpleFeedback) };
        } else {
          wrongChoiceIndices.add(idx);
          stepFeedback = { type: 'error', text: t(opt.feedback, opt.simpleFeedback) };
        }
        rerender(opt.correct ? '#btn-next-mission' : null);
      });
    });
  } else if (mission.type === 'highlight') {
    container.querySelectorAll('[data-seg-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (stepSolved) return;
        const segId = btn.dataset.segId;
        if (segId === mission.targetSegmentId) {
          foundSegmentIds.add(segId);
          wrongSegmentId = null;
          stepSolved = true;
          stepFeedback = { type: 'success', text: t(mission.successFeedback, mission.simpleSuccess) };
        } else {
          wrongSegmentId = segId;
          stepFeedback = { type: 'error', text: `Noch nicht ganz. Tipp: ${mission.hint}` };
        }
        rerender(stepSolved ? '#btn-next-mission' : `#seg-${segId}`);
      });
    });

    const hintBtn = container.querySelector('#btn-show-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        stepFeedback = { type: 'info', text: `Tipp: ${mission.hint}` };
        rerender('#btn-show-hint');
      });
    }
  }

  const nextBtn = container.querySelector('#btn-next-mission');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      missionIndex += 1;
      stepSolved = false;
      stepFeedback = null;
      wrongSegmentId = null;
      wrongChoiceIndices = new Set();

      if (missionIndex >= source.missions.length) {
        const xp = awardXP(60, `source:${source.id}`);
        showToast(xp > 0 ? `Quelle gemeistert! +${xp} XP` : 'Quelle erfolgreich wiederholt!');
      }
      rerender('#src-choice-0');
    });
  }
}
