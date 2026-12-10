import { preserveFocus } from '../utils/focus.js';

export function createGuideController(config) {
  let activeGuideId = config.defaultGuideId || null;

  function resetSession() {
    activeGuideId = config.defaultGuideId || null;
  }

  function render(container, ctx) {
    const { state, t, save, showToast } = ctx;
    const guides = config.getGuides();
    const guide = guides.find((g) => g.id === activeGuideId) || guides[0];
    if (!guide) return;

    const prefix = config.checkKeyPrefix || '';
    const rerender = (preferredSelector = null) => {
      preserveFocus(container, () => render(container, ctx), preferredSelector);
    };

    container.innerHTML = `
      <div class="view-enter">
        <div class="page-header">
          <div>
            <div class="eyebrow">${config.eyebrow}</div>
            <h1>${config.title}</h1>
            <p class="lead">${t(config.leadNormal, config.leadSimple)}</p>
          </div>
        </div>

        <div class="subtabs" role="tablist" aria-label="Textsorten wählen">
          ${guides
            .map(
              (g) => `
              <button
                type="button"
                role="tab"
                aria-selected="${g.id === guide.id ? 'true' : 'false'}"
                id="guide-tab-${g.id}"
                class="filter-pill ${g.id === guide.id ? 'is-active' : ''}"
                data-guide-id="${g.id}"
              >
                ${config.tabLabel ? config.tabLabel(g) : `${g.operator}: ${g.title}`}
              </button>`
            )
            .join('')}
        </div>

        <div class="guide-layout">
          <section class="paper-card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
              <span class="tag ${config.tagClass}">Operator: ${guide.operator}</span>
              <span class="tag tag-prussian">${guide.vpHint}</span>
            </div>
            <h2>${guide.title}</h2>
            <p class="lead" style="font-size:0.88rem; margin:6px 0 18px;">
              <strong>${state.simpleMode ? 'Kurz erklärt:' : config.defLabelNormal}</strong>
              ${t(guide.definition, guide.simpleDefinition)}
            </p>

            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
              <span class="mono" style="font-size:0.75rem; text-transform:uppercase; color:var(--ink-muted);">Klausur-Checkliste</span>
              <button type="button" id="btn-clear-checks" class="btn btn-secondary btn-sm">Zurücksetzen</button>
            </div>

            ${guide.steps
              .map((st) => {
                const list = state.simpleMode && st.simpleMustHave ? st.simpleMustHave : st.mustHave;
                return `
                  <div class="step-block">
                    <div class="step-title">
                      <span class="step-num">${st.num}</span>
                      <h3>${st.name}</h3>
                    </div>
                    <div class="checklist">
                      ${list
                        .map((item, idx) => {
                          const checkKey = `${prefix}${guide.id}:${st.num}:${idx}`;
                          const checked = state.checkedGuideItems.includes(checkKey);
                          return `
                            <label class="check-item ${checked ? 'is-checked' : ''}">
                              <input type="checkbox" data-check-key="${checkKey}" ${checked ? 'checked' : ''} />
                              <span>${item}</span>
                            </label>`;
                        })
                        .join('')}
                    </div>
                  </div>`;
              })
              .join('')}
          </section>

          <aside style="display:grid; gap:18px;">
            <section class="paper-card">
              <div class="eyebrow" style="color:var(--prussian);">Direkt einsetzbar</div>
              <h3 style="margin-bottom:12px;">Satzbausteine &amp; Formulierungshilfen</h3>
              ${guide.phrases
                .map(
                  (ph, idx) => `
                  <div class="phrase-card">
                    <div class="phrase-top">
                      <span class="tag tag-neutral">${ph.label}</span>
                      <button type="button" class="btn btn-secondary btn-sm" data-copy-idx="${idx}">Kopieren</button>
                    </div>
                    <p class="phrase-text">„${t(ph.text, ph.simpleText)}“</p>
                  </div>`
                )
                .join('')}
            </section>

            <section class="paper-card">
              <div class="eyebrow">Achtung VP-Abzug!</div>
              <h3>Typische Punktekiller vermeiden</h3>
              <ul class="killer-list">
                ${guide.killers.map((k) => `<li><strong>✗</strong> ${k}</li>`).join('')}
              </ul>
            </section>

            ${
              guide.rhetoricBox
                ? `
                  <section class="paper-card">
                    <div class="eyebrow" style="color:var(--sage);">Bonus für Quellenanalysen</div>
                    <h3>Sprachliche Mittel + Wirkung</h3>
                    <div class="rhetoric-grid">
                      ${guide.rhetoricBox
                        .map(
                          (r) => `
                          <div class="rhetoric-item">
                            <strong>${r.device}</strong>
                            <div class="rhetoric-example">${r.example}</div>
                            <div style="color:var(--ink-secondary);">→ Wirkung: ${r.effect}</div>
                          </div>`
                        )
                        .join('')}
                    </div>
                  </section>
                `
                : ''
            }
          </aside>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-guide-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGuideId = btn.dataset.guideId;
        rerender(`#guide-tab-${activeGuideId}`);
      });
    });

    container.querySelectorAll('[data-check-key]').forEach((input) => {
      input.addEventListener('change', () => {
        const key = input.dataset.checkKey;
        if (input.checked) {
          if (!state.checkedGuideItems.includes(key)) state.checkedGuideItems.push(key);
        } else {
          state.checkedGuideItems = state.checkedGuideItems.filter((k) => k !== key);
        }
        save();
        rerender();
      });
    });

    const clearBtn = container.querySelector('#btn-clear-checks');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const guidePrefix = `${prefix}${guide.id}:`;
        state.checkedGuideItems = state.checkedGuideItems.filter((k) => !k.startsWith(guidePrefix));
        save();
        rerender('#btn-clear-checks');
      });
    }

    container.querySelectorAll('[data-copy-idx]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const ph = guide.phrases[Number(btn.dataset.copyIdx)];
        const text = t(ph.text, ph.simpleText);
        try {
          await navigator.clipboard.writeText(text);
          showToast('Satzbaustein kopiert!');
        } catch {
          showToast('Satzbaustein zum Abschreiben bereit.');
        }
      });
    });
  }

  return { render, resetSession };
}
