import { SPORT_DATA } from '../data/sport.js';
import { SUBJECTS } from '../data/registry.js';
import { getRank } from '../state.js';
import { shuffle } from '../utils/shuffle.js';
import { preserveFocus } from '../utils/focus.js';
import { createArenaSessionStore, buildArenaCardHTML, bindArenaCardEvents } from '../components/arenaEngine.js';
import { createRadarController } from '../components/radarEngine.js';
import { createSprintController } from '../components/sprintEngine.js';
import { createGuideController } from '../components/guideEngine.js';

/* ==========================================================================
   SPORT THEORIE · TEIL 1 & 2 (Home, Sortier-Labor, Arena, Radar, Sprint, Tipps)
   ========================================================================== */

let activeSortId = 'begriff_vergleich';
const sortSessions = {};

let activeArenaId = 'digital_jugendsport';
const arenaStore = createArenaSessionStore();

function matchesPart(item, partFilter) {
  return !partFilter || partFilter === 'all' || (item.part || 'teil1') === partFilter;
}

const radarCtrl = createRadarController({
  subjectId: 'sport',
  eyebrow: 'Typische Punktabzüge in Sport Theorie (Teil 1 & 2)',
  title: 'Fehler-Radar (Sport)',
  leadNormal: (n) =>
    `Diese ${n} klassischen Denkfehler kosten in Sport-Theorie-Klausuren am häufigsten Punkte.`,
  leadSimple: (n) =>
    `${n} typische Sport-Theorie-Fallen – kurz erkennen und Punkte retten!`,
  badgeTagClass: 'tag-prussian',
  missionPrefix: 'sport:radar',
  toastSolved: 'Sport-Falle entschärft!',
  getItems: (state) => {
    const part = state.sportPartFilter || 'all';
    const filtered = SPORT_DATA.mistakeRadar.filter((m) => matchesPart(m, part));
    return filtered.length ? filtered : SPORT_DATA.mistakeRadar;
  }
});

const sprintCtrl = createSprintController({
  subjectId: 'sport',
  eyebrow: 'Sport Theorie · Teil 1 & 2 Prüfungsfragen',
  title: 'Theorie-Sprint',
  leadNormal: (n) =>
    `${n} mögliche Klausurfragen aus allen ${SPORT_DATA.handouts.length} Handouts (Teil 1 & 2) – entspannt, in der Bus-Runde oder als 60-Sekunden-Sprint.`,
  leadSimple: (n) => `${n} kurze Sport-Fragen (Teil 1 & 2) – perfekt für unterwegs im Bus!`,
  menuHintNormal: (n) =>
    `Trainiere ${n} gefilterte Klausurfragen oder starte eine kompakte 8-Fragen-Bus-Runde.`,
  menuHintSimple: 'Kurz-Runde (8 Fragen) ist perfekt für den Bus!',
  pools: [
    { id: 'all', label: 'Alle (Mix)' },
    { id: 'teil1', label: 'Teil 1: Sport & Gesellschaft' },
    { id: 'anatomie', label: 'Teil 2: Bewegungsapparat & Muskeln' },
    { id: 'kreislauf', label: 'Teil 2: Atmung & Kreislauf' },
    { id: 'verletzungen', label: 'Teil 2: Verletzungen & Prävention' }
  ],
  getAllQuestions: () => SPORT_DATA.sprintQuestions,
  filterPool: (all, state, poolId) => {
    if (poolId === 'all') {
      const filtered = all.filter((q) => matchesPart(q, state.sportPartFilter || 'all'));
      return filtered.length ? filtered : all;
    }
    if (poolId === 'teil1') {
      return all.filter((q) => (q.part || 'teil1') === 'teil1');
    }
    return all.filter((q) => q.topic === poolId);
  },
  getTagClass: (q) => (q.part === 'teil2' ? 'tag-sage' : 'tag-prussian')
});

const guideCtrl = createGuideController({
  subjectId: 'sport',
  defaultGuideId: 'definieren',
  eyebrow: 'Sport Theorie · Operatoren & Schreib-Spickzettel',
  title: 'Schreib-Guide: Sport Theorie',
  leadNormal:
    'So beantwortest du typische Sport-Theorie-Aufgaben (Definieren, Strukturieren, Erörtern, Studien, Bewegungs- & Fallanalyse) auf vollem Oberstufen-Niveau.',
  leadSimple: 'Kurze Checklisten & fertige Satzanfänge für Teil 1 & 2 deiner Klausur.',
  tabLabel: (g) => g.operator,
  tagClass: 'tag-prussian',
  defLabelNormal: 'Worum es geht:',
  checkKeyPrefix: 'sport:',
  getGuides: () => SPORT_DATA.writingGuides
});

export function getNavBadges() {
  return {
    quellen: { desktop: 'Sortier-Labor', badge: String(SPORT_DATA.sortGames.length), mobile: 'Sortieren' },
    eroerterung: { desktop: 'Erörterungs-Arena', badge: String(SPORT_DATA.eroerterungen.length), mobile: 'Arena' },
    radar: { desktop: 'Fehler-Radar', badge: String(SPORT_DATA.mistakeRadar.length), mobile: 'Fallen' },
    sprint: { desktop: 'Theorie-Sprint', badge: String(SPORT_DATA.sprintQuestions.length), mobile: 'Sprint' },
    tipps: { desktop: 'Schreib-Tipps', badge: 'Guide', mobile: 'Tipps' }
  };
}

export function cleanupSportSprint() {
  sprintCtrl.cleanup();
}

export function cleanup() {
  sprintCtrl.cleanup();
}

export function resetSessions() {
  activeSortId = 'begriff_vergleich';
  Object.keys(sortSessions).forEach((k) => delete sortSessions[k]);
  activeArenaId = 'digital_jugendsport';
  arenaStore.resetAll();
  radarCtrl.resetSession();
  sprintCtrl.resetSession();
  guideCtrl.resetSession();
}

const SPORT_MODE_ICONS = {
  quellen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/><rect x="15" y="14" width="6" height="6" rx="1.5"/></svg>',
  eroerterung: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 8h14M4 15l3-7 3 7H4Zm10 0 3-7 3 7h-6Z"/></svg>',
  radar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>',
  sprint: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/></svg>',
  tipps: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>'
};

/* ---------- 1. SPORT HOME HUB ---------- */
export function renderSportHome(container, ctx) {
  const { state, t, navigate, setSportPartFilter, toggleSimpleMode, startQuickMix } = ctx;
  const rank = getRank(state.xp);
  const partFilter = state.sportPartFilter || 'all';
  const sportSubject = SUBJECTS.find((s) => s.id === 'sport') || SUBJECTS[1];

  const validMissionKeys = [
    ...SPORT_DATA.sortGames.map((g) => `sport:sort:${g.id}`),
    ...SPORT_DATA.eroerterungen.map((e) => `sport:ero:${e.id}`),
    ...SPORT_DATA.mistakeRadar.map((m) => `sport:radar:${m.id}`)
  ];

  const totalMissions = validMissionKeys.length;
  const doneCount = validMissionKeys.filter((k) => state.completedMissions.includes(k)).length;
  const masteryPct = Math.min(100, Math.round((doneCount / totalMissions) * 100));

  const sprintIds = new Set(SPORT_DATA.sprintQuestions.map((q) => q.id));
  const masteredSprint = (state.solvedSprintQuestions || []).filter(
    (k) => k.startsWith('sport:') && sprintIds.has(k.slice('sport:'.length))
  ).length;
  const bestSprint = state.sprintBestScores?.sport || 0;

  const visibleHandouts = SPORT_DATA.handouts.filter((h) => matchesPart(h, partFilter));

  const partPills = (sportSubject.parts || [])
    .map(
      (p) => `
      <button
        type="button"
        id="sport-part-${p.id}"
        class="filter-pill ${partFilter === p.id ? 'is-active' : ''}"
        data-sport-part="${p.id}"
      >${p.label}</button>`
    )
    .join('');

  const modes = [
    {
      id: 'quellen',
      iconTone: 'cyan',
      tag: `Zuordnen · ${SPORT_DATA.sortGames.length} Spiele`,
      tagClass: 'tag-prussian',
      title: 'Sortier-Labor',
      desc: t(
        'Grundbegriffe, Struktur, Motivation & SINUS (Teil 1) plus Aktiver/Passiver BA, Kontraktion, Atmung/Kreislauf & Verletzungen (Teil 2).',
        `${SPORT_DATA.sortGames.length} Zuordnungs-Spiele zu Teil 1 & Teil 2 (Muskeln, Kreislauf & Verletzungen)!`
      ),
      cta: 'Labor starten →',
      done: SPORT_DATA.sortGames.filter((g) => state.completedMissions.includes(`sport:sort:${g.id}`)).length,
      total: SPORT_DATA.sortGames.length
    },
    {
      id: 'eroerterung',
      iconTone: 'emerald',
      tag: `Erörtern · ${SPORT_DATA.eroerterungen.length} Themen`,
      tagClass: 'tag-sage',
      title: 'Erörterungs-Arena',
      desc: t(
        'Digitalisierung, Gesellschaft, Verein & Schulsport (Teil 1) plus Kopfbälle im Jugendfußball & Faszienrolle/Prävention (Teil 2).',
        'Argumente abwägen zu Teil 1 & Teil 2 (u. a. Kopfbälle & Faszienrolle) + bestes Fazit wählen!'
      ),
      cta: 'Arena starten →',
      done: SPORT_DATA.eroerterungen.filter((e) => state.completedMissions.includes(`sport:ero:${e.id}`)).length,
      total: SPORT_DATA.eroerterungen.length
    },
    {
      id: 'radar',
      iconTone: 'ochre',
      tag: `Klausur-Fallen · ${SPORT_DATA.mistakeRadar.length}`,
      tagClass: 'tag-ochre',
      title: 'Fehler-Radar (Sport)',
      desc: t(
        `Vermeide die ${SPORT_DATA.mistakeRadar.length} häufigsten Punktabzüge – von eng/weit & SINUS bis Antagonismus, Lungenarterie, Distorsion vs. Luxation & 48-%-Statistik.`,
        `${SPORT_DATA.mistakeRadar.length} typische Sport-Fallen aus Teil 1 & 2, die oft Punkte kosten.`
      ),
      cta: 'Fallen aufdecken →',
      done: SPORT_DATA.mistakeRadar.filter((m) => state.completedMissions.includes(`sport:radar:${m.id}`)).length,
      total: SPORT_DATA.mistakeRadar.length
    },
    {
      id: 'sprint',
      iconTone: 'accent',
      tag: `${SPORT_DATA.sprintQuestions.length} Fragen · Rekord ${bestSprint}`,
      tagClass: 'tag-accent',
      title: 'Theorie-Sprint (Teil 1 & 2)',
      desc: t(
        `${SPORT_DATA.sprintQuestions.length} mögliche Klausurfragen aus allen ${SPORT_DATA.handouts.length} Handouts – mit eigenen Filtern für Bewegungsapparat, Atmung/Kreislauf & Verletzungen.`,
        `${SPORT_DATA.sprintQuestions.length} kurze Fragen aus allen ${SPORT_DATA.handouts.length} Handouts – perfekt für den Bus!`
      ),
      cta: 'Sprint starten →',
      done: masteredSprint,
      total: SPORT_DATA.sprintQuestions.length
    },
    {
      id: 'tipps',
      iconTone: 'slate',
      tag: 'Sport-Operatoren',
      tagClass: 'tag-neutral',
      title: 'Schreib-Tipps (Sport)',
      desc: t(
        'Baupläne & Satzbausteine für Definieren, Strukturieren, Erörtern, Studien-Auswertung sowie Bewegungs- & Verletzungsanalyse.',
        'Kurze Checklisten & fertige Sätze für alle Klausur-Aufgaben in Teil 1 & 2.'
      ),
      cta: 'Spickzettel öffnen →',
      done: null,
      total: null
    }
  ];

  container.innerHTML = `
    <div class="view-enter">
      <div class="filter-bar" role="group" aria-label="Sport Teil-Filter">
        ${partPills}
      </div>

      <section class="hero-banner">
        <div>
          <div class="eyebrow">Weiter lernen · Sport Theorie · Teil 1 &amp; 2 (${SPORT_DATA.handouts.length} Handouts)</div>
          <h1>${t('Gesellschaft, Körper & Training im Griff.', 'Sport Theorie Teil 1 & 2 – kurz & klar.')}</h1>
          <p class="lead">
            ${t(
              `Alle ${SPORT_DATA.handouts.length} Handouts komplett vereint: Grundlagen & Gesellschaft (Teil 1) sowie Bewegungsapparat, Muskeln/Faszien, Atmung/Herz-Kreislauf & Verletzungen/Prävention (Teil 2).`,
              `Alle ${SPORT_DATA.handouts.length} Handouts (Teil 1 & Teil 2) in kurzen Spielen, Fehler-Fallen & Bus-Runden!`
            )}
          </p>
          <div class="hero-actions">
            <button type="button" id="btn-sport-quick" class="btn btn-primary">
              Tages-Sprint · Bus-Runde (8)
            </button>
            <button type="button" id="btn-sport-simple" class="btn btn-secondary">
              ${state.simpleMode ? 'Einfache Sprache: Aktiv ✓' : 'Einfache Sprache einschalten'}
            </button>
          </div>
        </div>

        <aside class="progress-panel" aria-label="Lernfortschritt Sport">
          <button type="button" class="progress-row progress-row-btn" data-open-rank-modal title="Alle Ränge &amp; XP anzeigen">
            <strong>Lv.${rank.level} · ${rank.title} ▾</strong>
            <span class="mono">${state.xp} XP</span>
          </button>
          <div class="progress-bar">
            <div class="progress-fill" style="transform: scaleX(${rank.pct / 100});"></div>
          </div>

          <div class="progress-row">
            <span>Sport Fortschritt (Teil 1 &amp; 2)</span>
            <span class="mono">${doneCount}/${totalMissions} (${masteryPct}%)</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill progress-fill--sage" style="transform: scaleX(${masteryPct / 100});"></div>
          </div>

          <div class="exam-list">
            ${visibleHandouts
              .map(
                (h) => `
                <div class="exam-chip">
                  <strong>${h.title}</strong>
                  <span>${h.partLabel || 'Teil 1'}</span>
                </div>`
              )
              .join('')}
          </div>
        </aside>
      </section>

      <div class="page-header" style="margin-bottom: 14px;">
        <div>
          <h2>Trainingsmodule · Sport Theorie Teil 1 &amp; 2</h2>
          <p class="lead" style="margin-top: 4px; font-size: 0.9rem;">
            ${t(
              'Alle Handouts in prüfungsnahe Aufgaben übersetzt – filtere oben bei Bedarf gezielt nach Teil 1 oder Teil 2.',
              'Einfach ein Modul antippen – oder oben nur Teil 1 bzw. Teil 2 auswählen!'
            )}
          </p>
        </div>
      </div>

      <section class="mode-grid" aria-label="Sport Lernmodule">
        ${modes
          .map(
            (m) => `
            <button type="button" id="sport-card-${m.id}" class="mode-card" data-nav="${m.id}">
              <div>
                <div class="mode-card-top">
                  <span class="mode-icon-box mode-icon--${m.iconTone}" aria-hidden="true">${SPORT_MODE_ICONS[m.id]}</span>
                  <div class="mode-meta">
                    <span class="tag ${m.tagClass}">${m.tag}</span>
                    ${
                      m.total !== null
                        ? `<span class="tag tag-neutral mono">${m.done}/${m.total}</span>`
                        : `<span class="tag tag-sage">${SPORT_DATA.writingGuides.length} Operatoren</span>`
                    }
                  </div>
                </div>
                <h3 style="margin-top: 14px;">${m.title}</h3>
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
          <div class="eyebrow" style="color: var(--prussian);">Teil 1 &amp; 2 komplett geladen</div>
          <h3>Alle ${SPORT_DATA.handouts.length} Sport-Theorie-Handouts aktiv</h3>
          <p class="lead" style="font-size: 0.88rem; margin-top: 4px;">
            Enthält Grundlagen &amp; Gesellschaft (Teil 1) sowie Bewegungsapparat, Muskeln/Faszien, Atmung/Herz-Kreislauf &amp; Sportverletzungen/Prävention (Teil 2).
          </p>
        </div>
        <button type="button" id="btn-sport-reset" class="btn btn-secondary btn-sm">
          Fortschritt zurücksetzen
        </button>
      </section>
    </div>
  `;

  container.querySelectorAll('[data-sport-part]').forEach((btn) => {
    btn.addEventListener('click', () => setSportPartFilter(btn.dataset.sportPart));
  });
  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });
  container.querySelector('#btn-sport-quick').addEventListener('click', () => startQuickMix());
  container.querySelector('#btn-sport-simple').addEventListener('click', () => toggleSimpleMode());
  container.querySelector('#btn-sport-reset').addEventListener('click', () => ctx.onReset());
}

/* ---------- 2. SORTIER-LABOR (Klassifikations-Spiele Teil 1 & 2) ---------- */
function getSortSession(game) {
  if (!sortSessions[game.id]) {
    sortSessions[game.id] = {
      remaining: shuffle(game.cards),
      buckets: Object.fromEntries(game.categories.map((c) => [c.id, []])),
      feedback: null
    };
  }
  return sortSessions[game.id];
}

export function renderSportSort(container, ctx) {
  const { state, t, awardXP, showToast } = ctx;
  const partFilter = state.sportPartFilter || 'all';
  const filteredGames = SPORT_DATA.sortGames.filter((g) => matchesPart(g, partFilter));
  const games = filteredGames.length ? filteredGames : SPORT_DATA.sortGames;

  if (!games.some((g) => g.id === activeSortId)) {
    activeSortId = games[0].id;
  }
  const game = games.find((g) => g.id === activeSortId) || games[0];
  const session = getSortSession(game);
  const currentCard = session.remaining[0];

  const rerender = (preferredSelector = null) => {
    preserveFocus(container, () => renderSportSort(container, ctx), preferredSelector);
  };

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Sport Theorie · Einordnen &amp; Abgrenzen</div>
          <h1>Sortier-Labor</h1>
          <p class="lead">
            ${t(
              `Trainiere ${games.length} Klassifikationen & Falldiagnosen (Teil 1 & 2) – genau solche Zuordnungen kommen häufig in Klausuren dran.`,
              'Tippe bei jeder Karte einfach auf die passende Kategorie!'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs" role="tablist" aria-label="Sortier-Spiel wählen">
        ${games
          .map(
            (g) => `
            <button
              type="button"
              role="tab"
              aria-selected="${g.id === game.id ? 'true' : 'false'}"
              id="sort-tab-${g.id}"
              class="filter-pill ${g.id === game.id ? 'is-active' : ''}"
              data-sort-id="${g.id}"
            >
              ${g.shortTab}${state.completedMissions.includes(`sport:sort:${g.id}`) ? ' ✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      <section class="paper-card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
          <span class="tag tag-prussian">${game.tag}</span>
          <button type="button" id="btn-sort-reset" class="btn btn-secondary btn-sm">Neu starten</button>
        </div>

        <h2>${game.title}</h2>
        <p class="lead" style="font-size:0.88rem; margin-bottom:18px;">${t(game.desc, game.simpleDesc)}</p>

        ${
          currentCard
            ? `
              <div class="sort-deck">
                <div style="display:flex; justify-content:space-between; font-size:0.78rem; color:var(--ink-muted);">
                  <span class="mono">BEISPIEL-KARTE</span>
                  <span class="mono">Noch ${session.remaining.length} übrig</span>
                </div>
                <p class="sort-card-text">„${t(currentCard.text, currentCard.simpleText)}“</p>
                <div class="sort-actions" style="grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));">
                  ${game.categories
                    .map(
                      (cat) => `
                      <button
                        type="button"
                        id="sort-cat-${cat.id}"
                        class="sort-btn sort-btn--${cat.color}"
                        data-cat-id="${cat.id}"
                      >${cat.label}</button>`
                    )
                    .join('')}
                </div>
                ${
                  session.feedback
                    ? `<div class="feedback-box ${session.feedback.ok ? 'is-success' : 'is-error'}" role="status" aria-live="polite">${session.feedback.msg}</div>`
                    : ''
                }
              </div>
            `
            : `
              <div class="sort-deck" style="border-color: var(--sage);">
                <span class="tag tag-sage">Alle Karten richtig zugeordnet! ✓</span>
                <h3 style="margin-top:10px;">Stark gemacht!</h3>
                <p style="font-size:0.9rem; color:var(--ink-secondary); margin:6px 0 14px;">
                  Unten siehst du deine fertige Übersicht zum Einprägen – oder probiere direkt das nächste Sortier-Spiel oben aus.
                </p>
                <button type="button" id="btn-sort-again" class="btn btn-primary btn-sm">Nochmal spielen</button>
              </div>
            `
        }

        <div class="sorted-columns">
          ${game.categories
            .map(
              (cat) => `
              <div class="sorted-col">
                <h4 style="color:var(--${cat.color});">${cat.label} (${session.buckets[cat.id].length})</h4>
                ${
                  session.buckets[cat.id].length
                    ? session.buckets[cat.id]
                        .map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`)
                        .join('')
                    : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch leer</div>'
                }
              </div>`
            )
            .join('')}
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('[data-sort-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSortId = btn.dataset.sortId;
      rerender(`#sort-tab-${activeSortId}`);
    });
  });

  container.querySelectorAll('#btn-sort-reset, #btn-sort-again').forEach((btn) => {
    btn.addEventListener('click', () => {
      delete sortSessions[game.id];
      rerender(`#sort-cat-${game.categories[0].id}`);
    });
  });

  container.querySelectorAll('[data-cat-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.catId;
      const card = session.remaining[0];
      if (!card) return;
      const expl = t(card.explanation, card.simpleExplanation);

      if (chosen === card.category) {
        session.buckets[card.category].push(card);
        session.remaining.shift();
        session.feedback = { ok: true, msg: `Richtig! ${expl}` };
        if (session.remaining.length === 0) {
          const xp = awardXP(50, `sport:sort:${game.id}`);
          showToast(xp > 0 ? `Sortier-Spiel gemeistert! +${xp} XP` : 'Alle Karten richtig!');
        }
      } else {
        session.feedback = { ok: false, msg: `Fast! ${expl}` };
      }
      const nextTarget = session.remaining.length === 0 ? '#btn-sort-again' : `#sort-cat-${chosen}`;
      rerender(nextTarget);
    });
  });
}

/* ---------- 3. SPORT ERÖRTERUNGS-ARENA ---------- */
export function renderSportArena(container, ctx) {
  const { state, t } = ctx;
  const partFilter = state.sportPartFilter || 'all';
  const filteredList = SPORT_DATA.eroerterungen.filter((e) => matchesPart(e, partFilter));
  const list = filteredList.length ? filteredList : SPORT_DATA.eroerterungen;

  if (!list.some((e) => e.id === activeArenaId)) {
    activeArenaId = list[0].id;
  }
  const ero = list.find((e) => e.id === activeArenaId) || list[0];

  const rerender = (preferredSelector = null) => {
    preserveFocus(container, () => renderSportArena(container, ctx), preferredSelector);
  };

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operator: Erörtern / Diskutieren</div>
          <h1>Erörterungs-Arena (Sport)</h1>
          <p class="lead">
            ${t(
              `Trainiere ${list.length} mögliche Klausur-Hauptaufgaben rund um Digitalisierung, Gesellschaft, Vereinsstruktur, Kopfbälle & Prävention.`,
              'Sortiere Chancen, Risiken und Fallen auf die Waage – und wähle am Ende das beste Fazit!'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs" role="tablist" aria-label="Erörterungsthema wählen">
        ${list
          .map(
            (e) => `
            <button
              type="button"
              role="tab"
              aria-selected="${e.id === ero.id ? 'true' : 'false'}"
              id="sarena-tab-${e.id}"
              class="filter-pill ${e.id === ero.id ? 'is-active' : ''}"
              data-arena-id="${e.id}"
            >
              ${e.shortTab}${state.completedMissions.includes(`sport:ero:${e.id}`) ? ' ✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      ${buildArenaCardHTML(ero, arenaStore, ctx, {
        tagHTML: `<span class="tag tag-prussian">Mögliche Klausur-Aufgabe · ca. ${ero.vp} VP</span>`
      })}
    </div>
  `;

  container.querySelectorAll('[data-arena-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeArenaId = btn.dataset.arenaId;
      rerender(`#sarena-tab-${activeArenaId}`);
    });
  });

  bindArenaCardEvents(container, ero, arenaStore, ctx, () => renderSportArena(container, ctx), {
    missionPrefix: 'sport:ero',
    toastSolved: 'Sport-Erörterung gemeistert!'
  });
}

/* ---------- 4. SPORT FEHLER-RADAR ---------- */
export function renderSportRadar(container, ctx) {
  radarCtrl.render(container, ctx);
}

/* ---------- 5. SPORT THEORIE-SPRINT ---------- */
export function renderSportSprint(container, ctx, forceQuickStart = false) {
  sprintCtrl.renderFullPage(container, ctx, forceQuickStart);
}

/* ---------- 6. SPORT SCHREIB-TIPPS ---------- */
export function renderSportTipps(container, ctx) {
  guideCtrl.render(container, ctx);
}

export function renderTab(tab, container, ctx, options = {}) {
  switch (tab) {
    case 'quellen':
      renderSportSort(container, ctx);
      break;
    case 'eroerterung':
      renderSportArena(container, ctx);
      break;
    case 'radar':
      renderSportRadar(container, ctx);
      break;
    case 'sprint':
      renderSportSprint(container, ctx, Boolean(options.quickStart));
      break;
    case 'tipps':
      renderSportTipps(container, ctx);
      break;
    case 'home':
    default:
      renderSportHome(container, ctx);
      break;
  }
}
