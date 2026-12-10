import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { shuffleChoiceObjects } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';
import { createArenaSessionStore, buildArenaCardHTML, bindArenaCardEvents } from '../components/arenaEngine.js';

let activeSubView = 'rev_1848';

const arenaStore = createArenaSessionStore();

let statCheckIdx = 0;
let statFeedback = null;
let statSolved = false;
let statWrongIndices = new Set();
let statShuffledMap = {};

let partyAnswers = {};

export function resetEroSession() {
  activeSubView = 'rev_1848';
  arenaStore.resetAll();
  statCheckIdx = 0;
  statFeedback = null;
  statSolved = false;
  statWrongIndices = new Set();
  statShuffledMap = {};
  partyAnswers = {};
}

export function renderEroerterung(container, ctx) {
  const { state, t } = ctx;

  const rerender = (preferredSelector = null) => {
    preserveFocus(container, () => renderEroerterung(container, ctx), preferredSelector);
  };

  const j11Eros = GESCHICHTE_DATA.eroerterungen
    .filter((e) => e.examId === 'j1_1')
    .map((e) => ({ id: e.id, examId: e.examId, label: e.shortTab, key: `ero:${e.id}` }));

  const j12Eros = GESCHICHTE_DATA.eroerterungen
    .filter((e) => e.examId === 'j1_2')
    .map((e) => ({ id: e.id, examId: e.examId, label: e.shortTab, key: `ero:${e.id}` }));

  const tabs = [
    ...j11Eros,
    { id: 'statistik', examId: 'j1_1', label: 'Statistik-Labor M1 (7 VP)', key: 'stat:m1' },
    ...j12Eros,
    { id: 'spectrum', examId: 'j1_2', label: `Weimarer Parteien (${GESCHICHTE_DATA.weimarParties.length})`, key: 'weimar:parties' }
  ].filter((tab) => state.examFilter === 'all' || tab.examId === state.examFilter);

  if (!tabs.some((tab) => tab.id === activeSubView)) {
    activeSubView = tabs[0].id;
  }

  let bodyHTML = '';
  if (activeSubView === 'statistik') {
    bodyHTML = buildStatistikHTML(t);
  } else if (activeSubView === 'spectrum') {
    bodyHTML = buildSpectrumHTML(t);
  } else {
    const ero = GESCHICHTE_DATA.eroerterungen.find((e) => e.id === activeSubView);
    bodyHTML = buildArenaCardHTML(ero, arenaStore, ctx, {
      tagHTML: `<span class="tag ${ero.isPrognosis ? 'tag-ochre' : 'tag-prussian'}">
        ${ero.isPrognosis ? `Klausur-Prognose · ca. ${ero.vp} VP` : `Echte Klausur · ${ero.vp} VP`}
      </span>`
    });
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operatoren: Erörtern &amp; Vergleichen</div>
          <h1>Argument-Arena &amp; Statistik</h1>
          <p class="lead">
            ${t(
              'Trainiere echte Klausur-Erörterungen, wahrscheinliche Prüfungsfragen, Statistik M1 und das Weimarer Parteienspektrum.',
              'Sortiere Argumente auf die Waage – einfach tippen, sofort Feedback bekommen!'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs" role="tablist" aria-label="Modus wählen">
        ${tabs
          .map(
            (tab) => `
            <button
              type="button"
              role="tab"
              aria-selected="${activeSubView === tab.id ? 'true' : 'false'}"
              id="arena-tab-${tab.id}"
              class="filter-pill ${activeSubView === tab.id ? 'is-active' : ''}"
              data-subview="${tab.id}"
            >
              ${tab.label}${state.completedMissions.includes(tab.key) ? ' ✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      ${bodyHTML}
    </div>
  `;

  container.querySelectorAll('[data-subview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubView = btn.dataset.subview;
      rerender(`#arena-tab-${activeSubView}`);
    });
  });

  if (activeSubView === 'statistik') {
    bindStatistikEvents(container, ctx, rerender);
  } else if (activeSubView === 'spectrum') {
    bindSpectrumEvents(container, ctx, rerender);
  } else {
    const ero = GESCHICHTE_DATA.eroerterungen.find((e) => e.id === activeSubView);
    bindArenaCardEvents(container, ero, arenaStore, ctx, () => renderEroerterung(container, ctx), {
      missionPrefix: 'ero',
      toastSolved: 'Erörterung gemeistert!'
    });
  }
}

/* ---------- STATISTIK-LABOR (M1) ---------- */
function getStatCheckOptions(check) {
  if (!statShuffledMap[statCheckIdx]) {
    statShuffledMap[statCheckIdx] = shuffleChoiceObjects(check.options);
  }
  return statShuffledMap[statCheckIdx];
}

function buildStatistikHTML(t) {
  const stat = GESCHICHTE_DATA.statistik;
  const maxPop = 32;
  const allChecksDone = statCheckIdx >= stat.quickChecks.length;
  const check = !allChecksDone ? stat.quickChecks[statCheckIdx] : null;
  const checkOptions = check ? getStatCheckOptions(check) : [];

  return `
    <section class="paper-card">
      <span class="tag tag-prussian">Echte Klausur J1.1 · Aufgabe 2 · 7 VP</span>
      <h2 style="margin-top:8px;">${stat.title}</h2>
      <p class="lead" style="font-size:0.88rem; margin-bottom:16px;">
        ${t(
          'Vergleiche absolute Zahlen (Mio.) und relative Zuwächse (%) – und merke dir die richtige Reihenfolge (niemals „Fazit vor Vergleich“!).',
          'Vergleiche die Gesamt-Zahlen (Mio.) und die Prozent-Zuwächse. Fazit immer erst ganz am Ende!'
        )}
      </p>

      <div class="chart-legend">
        <span><span class="legend-dot" style="background:var(--prussian);"></span>England (Mio.)</span>
        <span><span class="legend-dot" style="background:var(--crimson);"></span>Deutschland (Mio.)</span>
      </div>

      <div class="bar-chart" aria-label="Balkendiagramm Bevölkerungsentwicklung">
        ${stat.rows
          .map((r) => {
            const engH = Math.round((r.engAbs / maxPop) * 100);
            const gerH = Math.round((r.gerAbs / maxPop) * 100);
            return `
              <div class="bar-group">
                <div class="bar-pair">
                  <div class="bar-col bar-col--eng" style="height:${engH}%;">
                    <span class="bar-val">${r.engAbs.toFixed(1)}</span>
                  </div>
                  <div class="bar-col bar-col--ger" style="height:${gerH}%;">
                    <span class="bar-val">${r.gerAbs.toFixed(1)}</span>
                  </div>
                </div>
                <span class="bar-label">${r.year}</span>
              </div>`;
          })
          .join('')}
      </div>

      <div class="stat-table-wrap">
        <table class="stat-table">
          <thead>
            <tr>
              <th>Jahr</th>
              <th>ENG Mio.</th>
              <th>ENG %</th>
              <th>DE Mio.</th>
              <th>DE %</th>
            </tr>
          </thead>
          <tbody>
            ${stat.rows
              .map(
                (r) => `
                <tr>
                  <td>${r.year}</td>
                  <td class="mono">${r.engAbs.toFixed(1)}</td>
                  <td class="mono">${r.engPct !== null ? `+${r.engPct.toFixed(1)}%` : '—'}</td>
                  <td class="mono">${r.gerAbs.toFixed(1)}</td>
                  <td class="mono">${r.gerPct !== null ? `+${r.gerPct.toFixed(1)}%` : '—'}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="sort-deck" style="margin-top:20px;">
        ${
          allChecksDone
            ? `
              <span class="tag tag-sage">Statistik-Check gemeistert ✓</span>
              <h3 style="margin-top:8px;">Dein 4-Schritte-Bauplan für volle 7 VP:</h3>
              <div style="display:grid; gap:10px; margin-top:12px;">
                ${stat.structureOrder
                  .map(
                    (st) => `
                    <div class="sorted-item" style="margin:0;">
                      <strong>${st.label}:</strong> ${t(st.desc, st.simpleDesc)}
                    </div>`
                  )
                  .join('')}
              </div>
              <button type="button" id="btn-stat-replay" class="btn btn-secondary btn-sm" style="margin-top:14px;">Quiz wiederholen</button>
            `
            : `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span class="tag tag-crimson">Zahlen-Check ${statCheckIdx + 1} / ${stat.quickChecks.length}</span>
              </div>
              <h3 style="margin-bottom:14px;">${t(check.question, check.simpleQuestion)}</h3>
              <div class="choice-list">
                ${checkOptions
                  .map((opt, idx) => {
                    let cls = 'choice-btn';
                    let disabled = false;
                    if (statSolved) {
                      disabled = true;
                      if (opt.correct) cls += ' is-correct';
                      else if (statWrongIndices.has(idx)) cls += ' is-wrong';
                    } else if (statWrongIndices.has(idx)) {
                      disabled = true;
                      cls += ' is-wrong';
                    }
                    return `
                      <button
                        type="button"
                        id="stat-opt-${idx}"
                        class="${cls}"
                        data-stat-opt="${idx}"
                        ${disabled ? 'disabled' : ''}
                      >${opt.text}</button>`;
                  })
                  .join('')}
              </div>
              ${
                statFeedback
                  ? `<div class="feedback-box ${statFeedback.ok ? 'is-success' : 'is-error'}" role="status" aria-live="polite">${statFeedback.msg}</div>`
                  : ''
              }
              ${
                statSolved
                  ? `<button type="button" id="btn-stat-next" class="btn btn-primary" style="margin-top:14px; width:100%;">
                      ${statCheckIdx + 1 === stat.quickChecks.length ? 'Abschließen & Bauplan zeigen (+45 XP)' : 'Nächste Frage →'}
                    </button>`
                  : ''
              }
            `
        }
      </div>
    </section>
  `;
}

function bindStatistikEvents(container, ctx, rerender) {
  const stat = GESCHICHTE_DATA.statistik;
  const { t } = ctx;
  const replay = container.querySelector('#btn-stat-replay');
  if (replay) {
    replay.addEventListener('click', () => {
      statCheckIdx = 0;
      statFeedback = null;
      statSolved = false;
      statWrongIndices = new Set();
      statShuffledMap = {};
      rerender('#stat-opt-0');
    });
    return;
  }

  const check = stat.quickChecks[statCheckIdx];
  const checkOptions = check ? getStatCheckOptions(check) : [];

  container.querySelectorAll('[data-stat-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (statSolved) return;
      const idx = Number(btn.dataset.statOpt);
      const opt = checkOptions[idx];
      if (!opt) return;

      if (opt.correct) {
        statSolved = true;
        statFeedback = { ok: true, msg: t(opt.feedback, opt.simpleFeedback) };
      } else {
        statWrongIndices.add(idx);
        statFeedback = { ok: false, msg: t(opt.feedback, opt.simpleFeedback) };
      }
      rerender(statSolved ? '#btn-stat-next' : null);
    });
  });

  const nextBtn = container.querySelector('#btn-stat-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      statCheckIdx += 1;
      statFeedback = null;
      statSolved = false;
      statWrongIndices = new Set();
      if (statCheckIdx >= stat.quickChecks.length) {
        const xp = ctx.awardXP(45, 'stat:m1');
        ctx.showToast(xp > 0 ? `Statistik-Labor geschafft! +${xp} XP` : 'Statistik-Labor wiederholt!');
        rerender('#btn-stat-replay');
      } else {
        rerender('#stat-opt-0');
      }
    });
  }
}

/* ---------- WEIMARER PARTEIENSPEKTRUM ---------- */
function buildSpectrumHTML(t) {
  const parties = GESCHICHTE_DATA.weimarParties;
  const solvedCount = parties.filter((p) => partyAnswers[p.id]?.correct).length;

  return `
    <section class="paper-card">
      <span class="tag tag-ochre">Lehrer-Fokus aus Klausur J1.2</span>
      <h2 style="margin-top:8px;">Weimarer Parteienspektrum (Links → Rechts)</h2>
      <p class="lead" style="font-size:0.88rem; margin-bottom:18px;">
        ${t(
          `Ordne alle ${parties.length} Parteien nach ihrer Haltung zur Demokratie zu (${solvedCount}/${parties.length} gelöst).`,
          `Tippe bei jeder Partei an: War sie FÜR oder GEGEN die Demokratie? (${solvedCount}/${parties.length})`
        )}
      </p>

      <div class="party-grid">
        ${parties
          .map((p) => {
            const ans = partyAnswers[p.id];
            const stances = [
              { id: 'koalition', label: 'Weimarer Koalition' },
              { id: 'vernunft', label: 'Vernunft-rep.' },
              { id: 'feind', label: 'Verfassungsfeind' }
            ];
            return `
              <div class="party-card">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong style="font-family:var(--font-serif); font-size:1.15rem;">${p.name}</strong>
                    <span class="tag tag-neutral">${p.position}</span>
                  </div>
                  <div style="font-size:0.78rem; color:var(--ink-muted); margin-top:2px;">${p.fullName}</div>
                </div>

                <div class="party-stance-btns">
                  ${stances
                    .map((st) => {
                      let cls = 'stance-btn';
                      if (ans) {
                        if (ans.correct && st.id === p.stance) cls += ' is-correct';
                        else if (!ans.correct && st.id === ans.chosen) cls += ' is-wrong';
                      }
                      return `
                        <button
                          type="button"
                          id="party-${p.id}-${st.id}"
                          class="${cls}"
                          data-party-id="${p.id}"
                          data-stance="${st.id}"
                        >${st.label}</button>`;
                    })
                    .join('')}
                </div>

                ${
                  ans
                    ? `<div style="font-size:0.82rem; color:${ans.correct ? 'var(--sage)' : 'var(--crimson-deep)'}; line-height:1.45;" role="status" aria-live="polite">
                        ${ans.correct ? '✓ ' : '✗ Nochmal: '}${t(p.hint, p.simpleHint)}
                      </div>`
                    : ''
                }
              </div>`;
          })
          .join('')}
      </div>
    </section>
  `;
}

function bindSpectrumEvents(container, ctx, rerender) {
  container.querySelectorAll('[data-party-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pId = btn.dataset.partyId;
      const stance = btn.dataset.stance;
      const party = GESCHICHTE_DATA.weimarParties.find((p) => p.id === pId);
      const correct = party.stance === stance;
      partyAnswers[pId] = { chosen: stance, correct };

      const allRight = GESCHICHTE_DATA.weimarParties.every((p) => partyAnswers[p.id]?.correct);
      if (allRight) {
        const xp = ctx.awardXP(50, 'weimar:parties');
        ctx.showToast(xp > 0 ? `Alle ${GESCHICHTE_DATA.weimarParties.length} Weimarer Parteien gemeistert! +${xp} XP` : 'Perfektes Parteienspektrum!');
      }
      rerender(`#party-${pId}-${stance}`);
    });
  });
}
