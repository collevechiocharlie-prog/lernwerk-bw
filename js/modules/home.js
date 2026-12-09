import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { SUBJECTS } from '../data/registry.js';
import { getRank } from '../state.js';

export function renderHome(container, ctx) {
  const { state, navigate, setExamFilter, startQuickMix } = ctx;
  const subject = SUBJECTS[0];
  const rank = getRank(state.xp);

  const totalMissions =
    GESCHICHTE_DATA.sources.length +
    GESCHICHTE_DATA.eroerterungen.length +
    1 + // statistik
    1 + // weimar parties
    1 + // timeline
    GESCHICHTE_DATA.mistakeRadar.length;

  const doneCount = state.completedMissions.length;
  const masteryPct = Math.min(100, Math.round((doneCount / totalMissions) * 100));

  const filterPills = subject.exams
    .map(
      (ex) => `
      <button
        type="button"
        id="filter-${ex.id}"
        class="filter-pill ${state.examFilter === ex.id ? 'is-active' : ''}"
        data-exam="${ex.id}"
      >${ex.label}</button>`
    )
    .join('');

  const modes = [
    {
      id: 'quellen',
      tag: 'Analysieren · 8–19 VP',
      tagClass: 'tag-crimson',
      title: 'Quellen-Detektiv',
      desc: 'Finde Beweise, Ironie & Metaphern direkt in den Original-Klausurquellen („Die Verbrüderung“ & Rosa Luxemburg).',
      cta: 'Quelle knacken →',
      done: GESCHICHTE_DATA.sources.filter((s) => state.completedMissions.includes(`source:${s.id}`)).length,
      total: GESCHICHTE_DATA.sources.length
    },
    {
      id: 'eroerterung',
      tag: 'Erörtern & Statistik · 7–13 VP',
      tagClass: 'tag-prussian',
      title: 'Argument-Arena & Statistik-Labor',
      desc: 'Sortiere Pro/Contra-Karten auf die Waage, entlarve 1849/1871-Fallen, vergleiche M1-Zahlen & ordne die Weimarer Parteien.',
      cta: 'Arena starten →',
      done:
        GESCHICHTE_DATA.eroerterungen.filter((e) => state.completedMissions.includes(`ero:${e.id}`)).length +
        (state.completedMissions.includes('stat:m1') ? 1 : 0) +
        (state.completedMissions.includes('weimar:parties') ? 1 : 0),
      total: GESCHICHTE_DATA.eroerterungen.length + 2
    },
    {
      id: 'radar',
      tag: 'Echte Korrekturen · VP retten',
      tagClass: 'tag-ochre',
      title: 'Fehler-Radar (Punkte-Retter)',
      desc: 'Erkenne echte Punktabzüge aus den Klausuren („1780“ statt „1780er Jahre“, „Fazit vor Vergleich“, „ug“ im Fazit).',
      cta: 'Fallen aufdecken →',
      done: GESCHICHTE_DATA.mistakeRadar.filter((m) => state.completedMissions.includes(`radar:${m.id}`)).length,
      total: GESCHICHTE_DATA.mistakeRadar.length
    },
    {
      id: 'sprint',
      tag: 'Benennen & Daten · 2–3 VP',
      tagClass: 'tag-sage',
      title: 'Daten-Sprint & Zeitstrahl',
      desc: 'Kurze Runden (mit oder ohne Timer) für exakte Jahreszahlen, Fachbegriffe und chronologische Reihenfolge.',
      cta: 'Sprint starten →',
      done: (state.timelineSolved ? 1 : 0) + (state.sprintBestScore >= 7 ? 1 : 0),
      total: 2
    },
    {
      id: 'tipps',
      tag: 'Schreib-Guide · Operatoren',
      tagClass: 'tag-neutral',
      title: 'Textsorten-Spickzettel',
      desc: 'Was muss in eine Quellenanalyse, Erörterung oder Statistik? Mit Checklisten, kopierbaren Satzbausteinen & Punktekillern.',
      cta: 'Spickzettel öffnen →',
      done: null,
      total: null
    }
  ];

  container.innerHTML = `
    <div class="view-enter">
      <div class="filter-bar" role="group" aria-label="Klausur-Filter">
        ${filterPills}
      </div>

      <section class="hero-banner">
        <div>
          <div class="eyebrow">Geschichte · G9 Gymnasium BW · J1 Basisfach</div>
          <h1>Lernen ohne stupides Auswendiglernen.</h1>
          <p class="lead">
            Trainiere genau die Aufgaben, Operatoren und typischen Punktabzüge aus deinen echten Klausuren (J1.1 &amp; J1.2) — in kurzen, interaktiven 3-Minuten-Einheiten.
          </p>
          <div class="hero-actions">
            <button type="button" id="btn-quick-mix" class="btn btn-primary">
              5-Minuten-Mix starten
            </button>
            <button type="button" id="btn-open-guide" class="btn btn-secondary">
              Textsorten-Tipps ansehen
            </button>
          </div>
        </div>

        <aside class="progress-panel" aria-label="Lernfortschritt">
          <div class="progress-row">
            <strong>${rank.title}</strong>
            <span class="mono">${state.xp} XP</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${rank.pct}%"></div>
          </div>

          <div class="progress-row">
            <span>Klausur-Meisterschaft</span>
            <span class="mono">${doneCount}/${totalMissions} (${masteryPct}%)</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill progress-fill--sage" style="width: ${masteryPct}%"></div>
          </div>

          <div class="exam-list">
            ${GESCHICHTE_DATA.exams
              .map(
                (ex) => `
                <div class="exam-chip">
                  <strong>${ex.title}: ${ex.subtitle}</strong>
                  <span>${ex.totalVP} VP</span>
                </div>`
              )
              .join('')}
          </div>
        </aside>
      </section>

      <div class="page-header" style="margin-bottom: 14px;">
        <div>
          <h2>Trainingsmodule</h2>
          <p class="lead" style="margin-top: 4px; font-size: 0.9rem;">
            Wähle einen Modus — alle Antworten geben direktes Feedback auf BW-Klausurniveau.
          </p>
        </div>
      </div>

      <section class="mode-grid" aria-label="Lernmodule">
        ${modes
          .map(
            (m) => `
            <button type="button" id="card-mode-${m.id}" class="mode-card" data-nav="${m.id}">
              <div>
                <div class="mode-meta">
                  <span class="tag ${m.tagClass}">${m.tag}</span>
                  ${
                    m.total !== null
                      ? `<span class="tag tag-neutral">${m.done}/${m.total}</span>`
                      : `<span class="tag tag-sage">4 Textsorten</span>`
                  }
                </div>
                <h3 style="margin-top: 12px;">${m.title}</h3>
                <p>${m.desc}</p>
              </div>
              <div class="mode-footer">
                <span>${m.cta}</span>
              </div>
            </button>`
          )
          .join('')}
      </section>

      <section class="paper-card" style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
        <div>
          <div class="eyebrow" style="color: var(--prussian);">Erweiterbar für alle Fächer</div>
          <h3>Bereit für Mathe, Deutsch, Bio &amp; mehr</h3>
          <p class="lead" style="font-size: 0.88rem; margin-top: 4px;">
            Aktuell geladen: <strong>Geschichte J1</strong> (2 Klausuren aus <em>KAs J1 Trilli.pdf</em>). Sobald weitere Klausuren aus deinem Google-Drive-Ordner <code>lernapp</code> angehängt sind, erscheinen hier automatisch neue Fächer &amp; Themen.
          </p>
        </div>
        <button type="button" id="btn-reset-progress" class="btn btn-secondary btn-sm">
          Fortschritt zurücksetzen
        </button>
      </section>
    </div>
  `;

  container.querySelectorAll('[data-exam]').forEach((btn) => {
    btn.addEventListener('click', () => setExamFilter(btn.dataset.exam));
  });

  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });

  container.querySelector('#btn-quick-mix').addEventListener('click', () => startQuickMix());
  container.querySelector('#btn-open-guide').addEventListener('click', () => navigate('tipps'));
  container.querySelector('#btn-reset-progress').addEventListener('click', () => ctx.onReset());
}
