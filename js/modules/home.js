import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { SUBJECTS } from '../data/registry.js';
import { getRank } from '../state.js';

export function renderHome(container, ctx) {
  const { state, t, navigate, setExamFilter, startQuickMix, toggleSimpleMode } = ctx;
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
      tag: 'Analysieren · 5 Quellen',
      tagClass: 'tag-crimson',
      title: 'Quellen-Detektiv',
      desc: t(
        'Knacke 2 echte Klausurquellen, das Kommunistische Manifest (Lernzettel) & 2 Klausur-Prognosen direkt am Originaltext.',
        'Tippe Beweise direkt im Text an – jetzt inkl. Kommunistischem Manifest (1848) & Klartext-Übersetzung!'
      ),
      cta: 'Quelle knacken →',
      done: GESCHICHTE_DATA.sources.filter((s) => state.completedMissions.includes(`source:${s.id}`)).length,
      total: GESCHICHTE_DATA.sources.length
    },
    {
      id: 'eroerterung',
      tag: 'Erörtern & Statistik · 7 Modi',
      tagClass: 'tag-prussian',
      title: 'Argument-Arena & Statistik',
      desc: t(
        '5 Erörterungen (inkl. Reichsgründung 1871 aus dem Lernzettel!), Statistik-Labor M1 und alle 7 Weimarer Parteien.',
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
      tag: 'Korrekturen & Lernzettel · 15',
      tagClass: 'tag-ochre',
      title: 'Fehler-Radar (Punkte-Retter)',
      desc: t(
        '15 Klausur- & Methoden-Fallen (inkl. BIP pro Kopf, Korrelation ≠ Ursache & 1871-Dreiklassenwahlrecht aus dem Lernzettel).',
        '15 typische Fehler, bei denen Lehrer Punkte abziehen – kurz & direkt erklärt.'
      ),
      cta: 'Fallen aufdecken →',
      done: GESCHICHTE_DATA.mistakeRadar.filter((m) => state.completedMissions.includes(`radar:${m.id}`)).length,
      total: GESCHICHTE_DATA.mistakeRadar.length
    },
    {
      id: 'sprint',
      tag: '40 Fragen + Zeitstrahl',
      tagClass: 'tag-sage',
      title: 'Daten-Sprint & Lernzettel-Quiz',
      desc: t(
        'Alle Lernzettel-Themen (Moderne, Doppelrevolution, Adam Smith, 1815–1871, Nationalismus) + Klausuren J1.1 & J1.2.',
        '40 kurze Fragen (mit extra „Lernzettel J1.1“-Filter!) + 12er-Zeitstrahl – ideal für den Bus!'
      ),
      cta: 'Sprint starten →',
      done: (state.timelineSolved ? 1 : 0) + (state.sprintBestScore >= 10 ? 1 : 0),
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
          <h3>Bereit für weitere Klausuren &amp; Fächer</h3>
          <p class="lead" style="font-size: 0.88rem; margin-top: 4px;">
            ${t(
              'Aktuell geladen: Geschichte J1 (2 echte Klausuren + Klausur-Prognosen). Sobald weitere Dateien aus Google Drive angehängt werden, kommen sie direkt dazu.',
              'Aktuell drin: Geschichte J1 + Prognose-Fragen. Neue Klausuren aus Drive können jederzeit ergänzt werden.'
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
