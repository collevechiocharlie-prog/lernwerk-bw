import { GESCHICHTE_DATA } from '../data/geschichte.js';

let currentIdx = 0;
let chosenOpt = null;

export function renderRadar(container, ctx) {
  const { state, awardXP, showToast } = ctx;
  const items =
    state.examFilter === 'all'
      ? GESCHICHTE_DATA.mistakeRadar
      : GESCHICHTE_DATA.mistakeRadar.filter((m) => m.examId === state.examFilter);

  if (currentIdx >= items.length) currentIdx = 0;
  const item = items[currentIdx];
  const masteredCount = items.filter((m) => state.completedMissions.includes(`radar:${m.id}`)).length;

  function rerender() {
    renderRadar(container, ctx);
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Echte Rotstift-Korrekturen aus J1.1 &amp; J1.2</div>
          <h1>Fehler-Radar (Punkte-Retter)</h1>
          <p class="lead">Diese 8 typischen Klausur-Fallen kosten in BW-Geschichtsklausuren die meisten halben und ganzen VP. Erkenne sie, bevor sie dich Punkte kosten!</p>
        </div>
        <span class="tag tag-ochre">${masteredCount} / ${items.length} Fallen entschärft</span>
      </div>

      <div class="subtabs">
        ${items
          .map(
            (m, i) => `
            <button
              type="button"
              id="radar-pill-${m.id}"
              class="filter-pill ${i === currentIdx ? 'is-active' : ''}"
              data-ridx="${i}"
            >
              #${i + 1} ${state.completedMissions.includes(`radar:${m.id}`) ? '✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      <section class="paper-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="tag tag-crimson">${item.badge}</span>
          <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Fall ${currentIdx + 1} von ${items.length}</span>
        </div>

        <h2 style="margin-top:10px;">${item.title}</h2>

        <div class="snippet-box" aria-label="Beispiel-Klausurausschnitt">${item.snippet}</div>

        <p style="font-weight:600; margin:0 0 12px;">${item.question}</p>

        <div class="choice-list">
          ${item.options
            .map((opt, idx) => {
              let cls = 'choice-btn';
              if (chosenOpt !== null) {
                if (opt.correct) cls += ' is-correct';
                else if (idx === chosenOpt) cls += ' is-wrong';
              }
              return `<button type="button" id="radar-opt-${idx}" class="${cls}" data-ropt="${idx}">${opt.text}</button>`;
            })
            .join('')}
        </div>

        ${
          chosenOpt !== null
            ? `
              <div class="feedback-box ${item.options[chosenOpt].correct ? 'is-success' : 'is-error'}">
                <strong>${item.options[chosenOpt].correct ? 'Falle erkannt!' : 'Knapp daneben — Merksatz:'}</strong>
                ${item.takeaway}
              </div>
              <div style="margin-top:16px; display:flex; justify-content:space-between; gap:10px;">
                <button type="button" id="btn-radar-next" class="btn btn-primary">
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
      rerender();
    });
  });

  container.querySelectorAll('[data-ropt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.ropt);
      chosenOpt = idx;
      if (item.options[idx].correct) {
        const xp = awardXP(25, `radar:${item.id}`);
        if (xp > 0) showToast(`Falle entschärft! +${xp} XP`);
      }
      rerender();
    });
  });

  const nextBtn = container.querySelector('#btn-radar-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIdx = (currentIdx + 1) % items.length;
      chosenOpt = null;
      rerender();
    });
  }
}
