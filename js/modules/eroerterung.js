import { GESCHICHTE_DATA } from '../data/geschichte.js';

let activeSubView = 'rev_1848'; // 'rev_1848' | 'weimar_parteien' | 'statistik' | 'spectrum'

// State per Erörterung
const eroSessions = {};

// Statistik state
let statCheckIdx = 0;
let statFeedback = null;
let statSolvedCount = 0;
let statSelectedIdx = null;

// Weimar spectrum state
const partyAnswers = {}; // partyId -> { chosen, correct }

function getSession(ero) {
  if (!eroSessions[ero.id]) {
    eroSessions[ero.id] = {
      remaining: [...ero.cards],
      pro: [],
      contra: [],
      trap: [],
      lastFeedback: null,
      fazitSolved: false,
      fazitFeedback: null,
      fazitChoice: null
    };
  }
  return eroSessions[ero.id];
}

export function renderEroerterung(container, ctx) {
  const { state, awardXP, showToast } = ctx;

  // Respect exam filter on first open if current subview doesn't match
  if (state.examFilter === 'j1_1' && (activeSubView === 'weimar_parteien' || activeSubView === 'spectrum')) {
    activeSubView = 'rev_1848';
  } else if (state.examFilter === 'j1_2' && (activeSubView === 'rev_1848' || activeSubView === 'statistik')) {
    activeSubView = 'weimar_parteien';
  }

  function rerender() {
    renderEroerterung(container, ctx);
  }

  const tabs = [
    { id: 'rev_1848', examId: 'j1_1', label: 'Erörterung 1848/49 (13 VP)', key: 'ero:rev_1848' },
    { id: 'statistik', examId: 'j1_1', label: 'Statistik-Labor M1 (7 VP)', key: 'stat:m1' },
    { id: 'weimar_parteien', examId: 'j1_2', label: 'Erörterung Weimar (8 VP)', key: 'ero:weimar_parteien' },
    { id: 'spectrum', examId: 'j1_2', label: 'Weimarer Parteien-Spektrum', key: 'weimar:parties' }
  ].filter((t) => state.examFilter === 'all' || t.examId === state.examFilter);

  if (!tabs.some((t) => t.id === activeSubView)) {
    activeSubView = tabs[0].id;
  }

  let bodyHTML = '';
  if (activeSubView === 'statistik') {
    bodyHTML = buildStatistikHTML();
  } else if (activeSubView === 'spectrum') {
    bodyHTML = buildSpectrumHTML();
  } else {
    const ero = GESCHICHTE_DATA.eroerterungen.find((e) => e.id === activeSubView);
    bodyHTML = buildEroHTML(ero);
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operatoren: Erörtern &amp; Vergleichen</div>
          <h1>Argument-Arena &amp; Statistik-Labor</h1>
          <p class="lead">Trainiere Pro/Contra-Abwägung, vermeide Verwechslungsfallen und beherrsche Statistik-Vergleiche und Parteienspektrum.</p>
        </div>
      </div>

      <div class="subtabs" role="tablist">
        ${tabs
          .map(
            (t) => `
            <button
              type="button"
              id="arena-tab-${t.id}"
              class="filter-pill ${activeSubView === t.id ? 'is-active' : ''}"
              data-subview="${t.id}"
            >
              ${t.label}${state.completedMissions.includes(t.key) ? ' ✓' : ''}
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
      rerender();
    });
  });

  if (activeSubView === 'statistik') {
    bindStatistikEvents(container, ctx, rerender);
  } else if (activeSubView === 'spectrum') {
    bindSpectrumEvents(container, ctx, rerender);
  } else {
    const ero = GESCHICHTE_DATA.eroerterungen.find((e) => e.id === activeSubView);
    bindEroEvents(container, ero, ctx, rerender);
  }
}

/* ---------- ERÖRTERUNGS-WAAGE ---------- */
function buildEroHTML(ero) {
  const s = getSession(ero);
  const currentCard = s.remaining[0];
  const tilt = Math.max(-14, Math.min(14, (s.contra.length - s.pro.length) * 4));

  return `
    <section class="paper-card">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
        <span class="tag tag-prussian">Klausur-Aufgabe · ${ero.vp} VP</span>
        <button type="button" id="btn-ero-reset" class="btn btn-secondary btn-sm">Neu mischen</button>
      </div>
      <h2>${ero.question}</h2>
      <p class="lead" style="font-size:0.88rem; margin-bottom:18px;">
        Ordne jede Karte zu: <strong>${ero.sideLabels.pro}</strong>, <strong>${ero.sideLabels.contra}</strong> oder <strong>${ero.sideLabels.trap}</strong>.
      </p>

      <div class="scale-visual" aria-label="Argument-Waage">
        <div class="scale-side">
          <div class="scale-count" style="color:var(--prussian);">${s.pro.length}</div>
          <div style="font-size:0.78rem; color:var(--ink-secondary);">${ero.sideLabels.pro}</div>
        </div>
        <div class="scale-beam" style="transform: rotate(${tilt}deg);"></div>
        <div class="scale-side">
          <div class="scale-count" style="color:var(--sage);">${s.contra.length}</div>
          <div style="font-size:0.78rem; color:var(--ink-secondary);">${ero.sideLabels.contra}</div>
        </div>
      </div>

      ${
        currentCard
          ? `
            <div class="sort-deck">
              <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:var(--ink-muted);">
                <span class="mono">ARGUMENT-KARTE</span>
                <span class="mono">Noch ${s.remaining.length} übrig</span>
              </div>
              <p class="sort-card-text">„${currentCard.text}“</p>
              <div class="sort-actions">
                <button type="button" id="btn-sort-pro" class="sort-btn sort-btn--pro" data-cat="pro">${ero.sideLabels.pro}</button>
                <button type="button" id="btn-sort-contra" class="sort-btn sort-btn--contra" data-cat="contra">${ero.sideLabels.contra}</button>
                <button type="button" id="btn-sort-trap" class="sort-btn sort-btn--trap" data-cat="trap">${ero.sideLabels.trap}</button>
              </div>
              ${
                s.lastFeedback
                  ? `<div class="feedback-box ${s.lastFeedback.ok ? 'is-success' : 'is-error'}">${s.lastFeedback.msg}</div>`
                  : ''
              }
            </div>
          `
          : `
            <div class="sort-deck" style="border-color: var(--sage);">
              <span class="tag tag-sage">Alle Argumente sortiert!</span>
              <h3 style="margin-top:10px;">Finale: Begründe dein Fazit</h3>
              <p style="font-size:0.9rem; color:var(--ink-secondary); margin:6px 0 14px;">${ero.fazitQuiz.prompt}</p>
              <div class="choice-list">
                ${ero.fazitQuiz.options
                  .map((opt, idx) => {
                    let cls = 'choice-btn';
                    if (s.fazitChoice !== null) {
                      if (opt.correct) cls += ' is-correct';
                      else if (idx === s.fazitChoice) cls += ' is-wrong';
                    }
                    return `<button type="button" id="fazit-opt-${idx}" class="${cls}" data-fazit-idx="${idx}" ${s.fazitSolved ? 'disabled' : ''}>${opt.text}</button>`;
                  })
                  .join('')}
              </div>
              ${
                s.fazitFeedback
                  ? `<div class="feedback-box ${s.fazitFeedback.ok ? 'is-success' : 'is-error'}">${s.fazitFeedback.msg}</div>`
                  : ''
              }
            </div>
          `
      }

      <div class="sorted-columns">
        <div class="sorted-col">
          <h4 style="color:var(--prussian);">${ero.sideLabels.pro} (${s.pro.length})</h4>
          ${s.pro.length ? s.pro.map((c) => `<div class="sorted-item">${c.text}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch keine Karten</div>'}
        </div>
        <div class="sorted-col">
          <h4 style="color:var(--sage);">${ero.sideLabels.contra} (${s.contra.length})</h4>
          ${s.contra.length ? s.contra.map((c) => `<div class="sorted-item">${c.text}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch keine Karten</div>'}
        </div>
        <div class="sorted-col">
          <h4 style="color:var(--crimson);">${ero.sideLabels.trap} (${s.trap.length})</h4>
          ${s.trap.length ? s.trap.map((c) => `<div class="sorted-item">${c.text}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch keine Fallen entlarvt</div>'}
        </div>
      </div>
    </section>
  `;
}

function bindEroEvents(container, ero, ctx, rerender) {
  const s = getSession(ero);

  container.querySelector('#btn-ero-reset').addEventListener('click', () => {
    delete eroSessions[ero.id];
    rerender();
  });

  container.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.cat;
      const card = s.remaining[0];
      if (!card) return;

      if (chosen === card.category) {
        s[card.category].push(card);
        s.remaining.shift();
        s.lastFeedback = { ok: true, msg: `Richtig! ${card.explanation}` };
      } else {
        s.lastFeedback = { ok: false, msg: `Fast! Überlege nochmal: ${card.explanation}` };
      }
      rerender();
    });
  });

  container.querySelectorAll('[data-fazit-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.fazitIdx);
      const opt = ero.fazitQuiz.options[idx];
      s.fazitChoice = idx;
      if (opt.correct) {
        s.fazitSolved = true;
        s.fazitFeedback = { ok: true, msg: opt.feedback };
        const xp = ctx.awardXP(55, `ero:${ero.id}`);
        ctx.showToast(xp > 0 ? `Erörterung gemeistert! +${xp} XP` : 'Starkes Fazit!');
      } else {
        s.fazitFeedback = { ok: false, msg: opt.feedback };
      }
      rerender();
    });
  });
}

/* ---------- STATISTIK-LABOR (M1) ---------- */
function buildStatistikHTML() {
  const stat = GESCHICHTE_DATA.statistik;
  const maxPop = 32;
  const check = stat.quickChecks[statCheckIdx];
  const allChecksDone = statCheckIdx >= stat.quickChecks.length;

  return `
    <section class="paper-card">
      <span class="tag tag-prussian">Klausur J1.1 · Aufgabe 2 · 7 VP</span>
      <h2 style="margin-top:8px;">${stat.title}</h2>
      <p class="lead" style="font-size:0.88rem; margin-bottom:16px;">
        Vergleiche absolute Zahlen (Mio.) und relative Zuwächse (%) – und merke dir die richtige Reihenfolge (niemals „Fazit vor Vergleich“!).
      </p>

      <div class="chart-legend">
        <span><span class="legend-dot" style="background:var(--prussian);"></span>England (in Mio.)</span>
        <span><span class="legend-dot" style="background:var(--crimson);"></span>Deutschland (in Mio.)</span>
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
              <th>Zeitpunkt</th>
              <th>England (Mio.)</th>
              <th>England Zuwachs %</th>
              <th>Deutschland (Mio.)</th>
              <th>Deutschland Zuwachs %</th>
            </tr>
          </thead>
          <tbody>
            ${stat.rows
              .map(
                (r) => `
                <tr>
                  <td>${r.year}</td>
                  <td class="mono">${r.engAbs.toFixed(1)}</td>
                  <td class="mono">${r.engPct !== null ? `+${r.engPct.toFixed(1)} %` : '—'}</td>
                  <td class="mono">${r.gerAbs.toFixed(1)}</td>
                  <td class="mono">${r.gerPct !== null ? `+${r.gerPct.toFixed(1)} %` : '—'}</td>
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
                      <strong>${st.label}:</strong> ${st.desc}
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
              <h3 style="margin-bottom:14px;">${check.question}</h3>
              <div class="choice-list">
                ${check.options
                  .map((opt, idx) => {
                    let cls = 'choice-btn';
                    if (statSelectedIdx !== null) {
                      if (opt.correct) cls += ' is-correct';
                      else if (idx === statSelectedIdx) cls += ' is-wrong';
                    }
                    return `<button type="button" id="stat-opt-${idx}" class="${cls}" data-stat-opt="${idx}">${opt.text}</button>`;
                  })
                  .join('')}
              </div>
              ${
                statFeedback
                  ? `<div class="feedback-box ${statFeedback.ok ? 'is-success' : 'is-error'}">${statFeedback.msg}</div>`
                  : ''
              }
              ${
                statFeedback && statFeedback.ok
                  ? `<button type="button" id="btn-stat-next" class="btn btn-primary" style="margin-top:14px;">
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
  const replay = container.querySelector('#btn-stat-replay');
  if (replay) {
    replay.addEventListener('click', () => {
      statCheckIdx = 0;
      statFeedback = null;
      statSelectedIdx = null;
      rerender();
    });
    return;
  }

  container.querySelectorAll('[data-stat-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.statOpt);
      const opt = stat.quickChecks[statCheckIdx].options[idx];
      statSelectedIdx = idx;
      statFeedback = { ok: opt.correct, msg: opt.feedback };
      if (opt.correct) statSolvedCount += 1;
      rerender();
    });
  });

  const nextBtn = container.querySelector('#btn-stat-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      statCheckIdx += 1;
      statFeedback = null;
      statSelectedIdx = null;
      if (statCheckIdx >= stat.quickChecks.length) {
        const xp = ctx.awardXP(45, 'stat:m1');
        ctx.showToast(xp > 0 ? `Statistik-Labor geschafft! +${xp} XP` : 'Statistik-Labor wiederholt!');
      }
      rerender();
    });
  }
}

/* ---------- WEIMARER PARTEIENSPEKTRUM ---------- */
function buildSpectrumHTML() {
  const parties = GESCHICHTE_DATA.weimarParties;
  const solvedCount = parties.filter((p) => partyAnswers[p.id]?.correct).length;

  return `
    <section class="paper-card">
      <span class="tag tag-ochre">Lehrer-Fokus aus Klausur J1.2</span>
      <h2 style="margin-top:8px;">Weimarer Parteienspektrum (Links → Rechts)</h2>
      <p class="lead" style="font-size:0.88rem; margin-bottom:18px;">
        Die Lehrkraft fragte unter Klausur J1.2: <em>„Welche Parteien gab es neben der NSDAP? Welche Richtungen? Wie verhielten sie sich zur Demokratie?“</em> — Ordne alle 7 Parteien richtig zu! (${solvedCount}/${parties.length} gelöst)
      </p>

      <div class="party-grid">
        ${parties
          .map((p) => {
            const ans = partyAnswers[p.id];
            const stances = [
              { id: 'koalition', label: 'Weimarer Koalition' },
              { id: 'vernunft', label: 'Vernunft-rep.' },
              { id: 'feind', label: 'Verfassungs-feind' }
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
                      return `<button type="button" class="${cls}" data-party-id="${p.id}" data-stance="${st.id}">${st.label}</button>`;
                    })
                    .join('')}
                </div>

                ${
                  ans
                    ? `<div style="font-size:0.79rem; color:${ans.correct ? 'var(--sage)' : 'var(--crimson-deep)'}; line-height:1.4;">
                        ${ans.correct ? '✓ ' : '✗ Nochmal testen: '}${p.hint}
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
        ctx.showToast(xp > 0 ? `Alle 7 Weimarer Parteien gemeistert! +${xp} XP` : 'Perfektes Parteienspektrum!');
      }
      rerender();
    });
  });
}
