import { shuffle, shuffleChoiceObjects } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';

export function createArenaSessionStore() {
  const sessions = {};

  function getSession(ero) {
    if (!sessions[ero.id]) {
      sessions[ero.id] = {
        remaining: shuffle(ero.cards),
        pro: [],
        contra: [],
        trap: [],
        lastFeedback: null,
        fazitOptions: shuffleChoiceObjects(ero.fazitQuiz.options),
        fazitSolved: false,
        fazitFeedback: null,
        wrongFazitIndices: new Set()
      };
    }
    return sessions[ero.id];
  }

  function resetOne(eroId) {
    delete sessions[eroId];
  }

  function resetAll() {
    Object.keys(sessions).forEach((key) => delete sessions[key]);
  }

  return { getSession, resetOne, resetAll };
}

export function buildArenaCardHTML(ero, store, ctx, opts = {}) {
  const { t } = ctx;
  const s = store.getSession(ero);
  const currentCard = s.remaining[0];
  const tilt = Math.max(-14, Math.min(14, (s.contra.length - s.pro.length) * 4));

  const tagHTML =
    opts.tagHTML ||
    `<span class="tag tag-prussian">Aufgabe · ca. ${ero.vp} VP</span>`;

  const subtitleHTML =
    opts.subtitleHTML ||
    `<p class="lead" style="font-size:0.88rem; margin-bottom:18px;">
      ${t(
        `Ordne jede Karte zu: ${ero.sideLabels.pro}, ${ero.sideLabels.contra} oder ${ero.sideLabels.trap}.`,
        'Tippe unten an, wohin die Karte gehört!'
      )}
    </p>`;

  return `
    <section class="paper-card">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
        ${tagHTML}
        <button type="button" id="btn-arena-reset" class="btn btn-secondary btn-sm">Neu mischen</button>
      </div>
      <h2>${t(ero.question, ero.simpleQuestion)}</h2>
      ${subtitleHTML}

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
              <p class="sort-card-text">„${t(currentCard.text, currentCard.simpleText)}“</p>
              <div class="sort-actions">
                <button type="button" id="btn-sort-pro" class="sort-btn sort-btn--pro" data-cat="pro">${ero.sideLabels.pro}</button>
                <button type="button" id="btn-sort-contra" class="sort-btn sort-btn--contra" data-cat="contra">${ero.sideLabels.contra}</button>
                <button type="button" id="btn-sort-trap" class="sort-btn sort-btn--trap" data-cat="trap">${ero.sideLabels.trap}</button>
              </div>
              ${
                s.lastFeedback
                  ? `<div class="feedback-box ${s.lastFeedback.ok ? 'is-success' : 'is-error'}" role="status" aria-live="polite">${s.lastFeedback.msg}</div>`
                  : ''
              }
            </div>
          `
          : `
            <div class="sort-deck" style="border-color: var(--sage);">
              <span class="tag tag-sage">Alle Argumente sortiert!</span>
              <h3 style="margin-top:10px;">Finale: Wähle das beste Fazit</h3>
              <p style="font-size:0.9rem; color:var(--ink-secondary); margin:6px 0 14px;">${t(ero.fazitQuiz.prompt, ero.fazitQuiz.simplePrompt)}</p>
              <div class="choice-list">
                ${s.fazitOptions
                  .map((opt, idx) => {
                    let cls = 'choice-btn';
                    let disabled = false;
                    if (s.fazitSolved) {
                      disabled = true;
                      if (opt.correct) cls += ' is-correct';
                      else if (s.wrongFazitIndices.has(idx)) cls += ' is-wrong';
                    } else if (s.wrongFazitIndices.has(idx)) {
                      disabled = true;
                      cls += ' is-wrong';
                    }
                    return `
                      <button
                        type="button"
                        id="fazit-opt-${idx}"
                        class="${cls}"
                        data-fazit-idx="${idx}"
                        ${disabled ? 'disabled' : ''}
                      >${t(opt.text, opt.simpleText)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                s.fazitFeedback
                  ? `<div class="feedback-box ${s.fazitFeedback.ok ? 'is-success' : 'is-error'}" role="status" aria-live="polite">${s.fazitFeedback.msg}</div>`
                  : ''
              }
            </div>
          `
      }

      <div class="sorted-columns">
        <div class="sorted-col">
          <h4 style="color:var(--prussian);">${ero.sideLabels.pro} (${s.pro.length})</h4>
          ${s.pro.length ? s.pro.map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch keine Karten</div>'}
        </div>
        <div class="sorted-col">
          <h4 style="color:var(--sage);">${ero.sideLabels.contra} (${s.contra.length})</h4>
          ${s.contra.length ? s.contra.map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch keine Karten</div>'}
        </div>
        <div class="sorted-col">
          <h4 style="color:var(--crimson);">${ero.sideLabels.trap} (${s.trap.length})</h4>
          ${s.trap.length ? s.trap.map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch keine Fallen entlarvt</div>'}
        </div>
      </div>
    </section>
  `;
}

export function bindArenaCardEvents(container, ero, store, ctx, rerender, opts = {}) {
  const s = store.getSession(ero);
  const { t, awardXP, showToast } = ctx;
  const missionPrefix = opts.missionPrefix || 'ero';
  const toastSolved = opts.toastSolved || 'Erörterung gemeistert!';

  const resetBtn = container.querySelector('#btn-arena-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      store.resetOne(ero.id);
      preserveFocus(container, rerender, '#btn-sort-pro');
    });
  }

  container.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.cat;
      const card = s.remaining[0];
      if (!card) return;

      const expl = t(card.explanation, card.simpleExplanation);
      if (chosen === card.category) {
        s[card.category].push(card);
        s.remaining.shift();
        s.lastFeedback = { ok: true, msg: `Richtig! ${expl}` };
      } else {
        s.lastFeedback = { ok: false, msg: `Fast! ${expl}` };
      }

      const nextFocus = s.remaining.length === 0 ? '#fazit-opt-0' : `#btn-sort-${chosen}`;
      preserveFocus(container, rerender, nextFocus);
    });
  });

  container.querySelectorAll('[data-fazit-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (s.fazitSolved) return;
      const idx = Number(btn.dataset.fazitIdx);
      const opt = s.fazitOptions[idx];
      if (!opt) return;
      const fb = t(opt.feedback, opt.simpleFeedback);

      if (opt.correct) {
        s.fazitSolved = true;
        s.fazitFeedback = { ok: true, msg: fb };
        const xp = awardXP(55, `${missionPrefix}:${ero.id}`);
        showToast(xp > 0 ? `${toastSolved} +${xp} XP` : 'Starkes Fazit!');
      } else {
        s.wrongFazitIndices.add(idx);
        s.fazitFeedback = { ok: false, msg: fb };
      }
      preserveFocus(container, rerender, s.fazitSolved ? '#btn-arena-reset' : null);
    });
  });
}
