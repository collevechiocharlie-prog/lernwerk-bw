import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { SUBJECTS } from '../data/registry.js';
import { getRank } from '../state.js';

export function renderHome(container, ctx) {
  const { state, t, navigate, setExamFilter, startQuickMix, toggleSimpleMode } = ctx;
  const subject = SUBJECTS.find((s) => s.id === 'geschichte') || SUBJECTS[0];
  const rank = getRank(state.xp);

  const validMissionKeys = new Set([
    ...GESCHICHTE_DATA.sources.map((s) => `source:${s.id}`),
    ...GESCHICHTE_DATA.eroerterungen.map((e) => `ero:${e.id}`),
    'stat:m1',
    'weimar:parties',
    'timeline:j1',
    ...GESCHICHTE_DATA.mistakeRadar.map((m) => `radar:${m.id}`)
  ]);

  const totalMissions = validMissionKeys.size;
  const doneCount = state.completedMissions.filter((k) => validMissionKeys.has(k)).length;
  const masteryPct = Math.min(100, Math.round((doneCount / totalMissions) * 100));

  const bestSprint = state.sprintBestScores?.geschichte || 0;
  const sprintIds = new Set(GESCHICHTE_DATA.sprintQuestions.map((q) => q.id));
  const masteredSprint = (state.solvedSprintQuestions || []).filter(
    (k) => k.startsWith('geschichte:') && sprintIds.has(k.slice('geschichte:'.length))
  ).length;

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
      tag: `Analysieren · ${GESCHICHTE_DATA.sources.length} Quellen`,
      tagClass: 'tag-crimson',
      title: 'Quellen-Detektiv',
      desc: t(
        'Knacke 2 echte Klausurquellen, das Kommunistische Manifest (Lernzettel) & 2 Klausur-Prognosen direkt am Originaltext.',
        'Tippe Beweise direkt im Text an – inkl. Kommunistischem Manifest (1848) & Klartext-Übersetzung!'
      ),
      cta: 'Quelle knacken →',
      done: GESCHICHTE_DATA.sources.filter((s) => state.completedMissions.includes(`source:${s.id}`)).length,
      total: GESCHICHTE_DATA.sources.length
    },
    {
      id: 'eroerterung',
      tag: `Erörtern & Statistik · ${GESCHICHTE_DATA.eroerterungen.length + 2} Modi`,
      tagClass: 'tag-prussian',
      title: 'Argument-Arena & Statistik',
      desc: t(
        `${GESCHICHTE_DATA.eroerterungen.length} Erörterungen (inkl. Reichsgründung 1871 aus dem Lernzettel), Statistik-Labor M1 und alle ${GESCHICHTE_DATA.weimarParties.length} Weimarer Parteien.`,
        'Sortiere Pro/Contra-Karten (inkl. Reichsgründung 1871!), teste Statistik M1 & Weimarer Parteien.'
      ),
      cta: 'Arena starten →',
      done:
        GESCHICHTE_DATA.eroerterungen.filter((e) => state.completedMissions.includes(`ero:${e.id}`)).length +
        (state.completedMissions.includes('stat:m1') ? 1 : 0) +
        (state.completedMissions.includes('weimar:parties') ? 1 : 0),
      total: GESCHICHTE_DATA.eroerterungen.length + 2
    },
    {
      id: 'radar',
      tag: `Korrekturen & Lernzettel · ${GESCHICHTE_DATA.mistakeRadar.length}`,
      tagClass: 'tag-ochre',
      title: 'Fehler-Radar (Punkte-Retter)',
      desc: t(
        `${GESCHICHTE_DATA.mistakeRadar.length} Klausur- & Methoden-Fallen (inkl. BIP pro Kopf, Korrelation ≠ Ursache & 1871-Dreiklassenwahlrecht aus dem Lernzettel).`,
        `${GESCHICHTE_DATA.mistakeRadar.length} typische Fehler, bei denen Lehrer Punkte abziehen – kurz & direkt erklärt.`
      ),
      cta: 'Fallen aufdecken →',
      done: GESCHICHTE_DATA.mistakeRadar.filter((m) => state.completedMissions.includes(`radar:${m.id}`)).length,
      total: GESCHICHTE_DATA.mistakeRadar.length
    },
    {
      id: 'sprint',
      tag: `${GESCHICHTE_DATA.sprintQuestions.length} Fragen + Zeitstrahl`,
      tagClass: 'tag-sage',
      title: 'Daten-Sprint & Lernzettel-Quiz',
      desc: t(
        `Alle Lernzettel-Themen (Moderne, Doppelrevolution, Adam Smith, 1815–1871, Nationalismus) + Klausuren J1.1 & J1.2 (${masteredSprint}/${GESCHICHTE_DATA.sprintQuestions.length} gemeistert, Rekord ${bestSprint}).`,
        `${GESCHICHTE_DATA.sprintQuestions.length} kurze Fragen (mit „Lernzettel J1.1“-Filter!) + ${GESCHICHTE_DATA.timelineEvents.length}er-Zeitstrahl – ideal für den Bus!`
      ),
      cta: 'Sprint starten →',
      done: (state.timelineSolved ? 1 : 0) + (bestSprint >= 10 ? 1 : 0),
      total: 2
    },
    {
      id: 'tipps',
      tag: 'Schreib-Guide · Operatoren',
      tagClass: 'tag-neutral',
      title: 'Textsorten-Spickzettel',
      desc: t(
        'Was muss in Quellenanalyse, Erörterung oder Statistik? Mit Checklisten, kopierbaren Satzbausteinen & Punktekillern.',
        'Kurze Checklisten & fertige Satzanfänge für jede Textsorte.'
      ),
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
          <h1>${t('Lernen ohne stupides Auswendiglernen.', 'Kurz lernen – auch im Bus.')}</h1>
          <p class="lead">
            ${t(
              'Trainiere echte Klausuraufgaben (J1.1 & J1.2) plus wahrscheinliche Prüfungsfragen zum BW-Bildungsplan — in kurzen, interaktiven Einheiten.',
              'Echte Klausur-Themen + wahrscheinliche neue Prüfungsfragen. Alles in kurzen Sätzen und Häppchen.'
            )}
          </p>
          <div class="hero-actions">
            <button type="button" id="btn-quick-mix" class="btn btn-primary">
              5-Minuten-Quiz starten
            </button>
            <button type="button" id="btn-hero-simple" class="btn btn-secondary">
              ${state.simpleMode ? 'Einfache Sprache: Aktiv ✓' : 'Einfache Sprache einschalten'}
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
            ${t(
              'Wähle einen Modus — alle Antworten geben direktes Feedback auf BW-Klausurniveau.',
              'Wähle einfach ein Modul. Jede Antwort erklärt dir sofort, warum sie stimmt.'
            )}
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
                      : `<span class="tag tag-sage">${GESCHICHTE_DATA.writingGuides.length} Textsorten</span>`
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
          <div class="eyebrow" style="color: var(--prussian);">Multi-Fach Trainer · Offline-fähig</div>
          <h3>Bereit für weitere Klausuren &amp; Fächer</h3>
          <p class="lead" style="font-size: 0.88rem; margin-top: 4px;">
            ${t(
              'Aktive Fächer: Geschichte J1 & Sport Theorie (Teil 1). Über den Fachwechsler oben springst du direkt zwischen beiden Fächern.',
              'Oben kannst du jederzeit zwischen Geschichte und Sport wechseln – funktioniert auch offline im Bus!'
            )}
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
  container.querySelector('#btn-hero-simple').addEventListener('click', () => toggleSimpleMode());
  container.querySelector('#btn-reset-progress').addEventListener('click', () => ctx.onReset());
}
