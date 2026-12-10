import { SPORT_DATA } from '../data/sport.js';
import { getRank } from '../state.js';

/* ==========================================================================
   SPORT THEORIE · TEIL 1 (Home, Sortier-Labor, Arena, Radar, Sprint, Tipps)
   ========================================================================== */

let activeSortId = 'begriff_vergleich';
const sortSessions = {};

let activeArenaId = 'digital_jugendsport';
const arenaSessions = {};

let radarIdx = 0;
let radarChoice = null;

let sprintPool = 'all';
let sprintTimed = false;
let sprintRunning = false;
let sprintDeck = [];
let sprintIdx = 0;
let sprintScore = 0;
let sprintAns = null;
let sprintTime = 60;
let sprintTimer = null;

let activeGuideId = 'definieren';

function stopSportTimer() {
  if (sprintTimer) {
    clearInterval(sprintTimer);
    sprintTimer = null;
  }
}

export function cleanupSportSprint() {
  stopSportTimer();
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ---------- 1. SPORT HOME HUB ---------- */
export function renderSportHome(container, ctx) {
  const { state, t, navigate, toggleSimpleMode, startQuickMix } = ctx;
  const rank = getRank(state.xp);

  const totalMissions =
    SPORT_DATA.sortGames.length +
    SPORT_DATA.eroerterungen.length +
    SPORT_DATA.mistakeRadar.length;

  const doneCount = state.completedMissions.filter((k) => k.startsWith('sport:')).length;
  const masteryPct = Math.min(100, Math.round((doneCount / totalMissions) * 100));

  const modes = [
    {
      id: 'quellen', // maps to Slot 2 -> Sortier-Labor in Sport
      tag: 'Zuordnen · 4 Spiele',
      tagClass: 'tag-prussian',
      title: 'Sortier-Labor',
      desc: t(
        'Ordne Sport/Spiel/Bewegung, die 4 Struktur-Bereiche, Intrinsisch vs. Extrinsisch & die 5 Themenfelder der Sportwissenschaft zu.',
        '4 kurze Zuordnungs-Spiele zu allen Grundbegriffen aus Teil 1!'
      ),
      cta: 'Labor starten →',
      done: SPORT_DATA.sortGames.filter((g) => state.completedMissions.includes(`sport:sort:${g.id}`)).length,
      total: SPORT_DATA.sortGames.length
    },
    {
      id: 'eroerterung', // Slot 3 -> Erörterungs-Arena
      tag: 'Erörtern · 2 Themen',
      tagClass: 'tag-sage',
      title: 'Erörterungs-Arena',
      desc: t(
        'Sortiere Pro/Contra-Argumente zu Digitalisierung & Social Media im Jugendsport sowie Sport als Spiegelbild der Gesellschaft.',
        'Argumente auf die Waage legen + das beste Fazit für die Klausur wählen!'
      ),
      cta: 'Arena starten →',
      done: SPORT_DATA.eroerterungen.filter((e) => state.completedMissions.includes(`sport:ero:${e.id}`)).length,
      total: SPORT_DATA.eroerterungen.length
    },
    {
      id: 'radar', // Slot 4 -> Fehler-Radar
      tag: 'Klausur-Fallen · 8',
      tagClass: 'tag-ochre',
      title: 'Fehler-Radar (Sport)',
      desc: t(
        'Vermeide die 8 häufigsten Punktabzüge (Alltag ≠ Sport, Eng vs. Weit, Verein ≠ kommerziell, Livestream vs. Video, SINUS-Studie).',
        '8 typische Fallen, bei denen man in Sport-Theorie schnell Punkte verliert.'
      ),
      cta: 'Fallen aufdecken →',
      done: SPORT_DATA.mistakeRadar.filter((m) => state.completedMissions.includes(`sport:radar:${m.id}`)).length,
      total: SPORT_DATA.mistakeRadar.length
    },
    {
      id: 'sprint', // Slot 5 -> Theorie-Sprint
      tag: '22 Prüfungsfragen',
      tagClass: 'tag-crimson',
      title: 'Theorie-Sprint (Teil 1)',
      desc: t(
        '22 mögliche Klausurfragen aus allen 5 Handouts (disportare, 4 Bereiche, Wechselwirkung, Doping-Risiko, Motivation & SINUS-Studie).',
        '22 kurze Fragen aus allen 5 Handouts – inkl. 8-Fragen-Bus-Runde!'
      ),
      cta: 'Sprint starten →',
      done: null,
      total: null
    },
    {
      id: 'tipps', // Slot 6 -> Schreib-Tipps
      tag: 'Sport-Operatoren',
      tagClass: 'tag-neutral',
      title: 'Schreib-Tipps (Sport)',
      desc: t(
        'Baupläne & Satzbausteine für Definieren/Abgrenzen, Strukturieren, Erörtern und Studien-Auswertung (SINUS-Jugendstudie).',
        'Kurze Checklisten & fertige Sätze für deine Sport-Theorie-Klausur.'
      ),
      cta: 'Spickzettel öffnen →',
      done: null,
      total: null
    }
  ];

  container.innerHTML = `
    <div class="view-enter">
      <section class="hero-banner">
        <div>
          <div class="eyebrow">Sport Theorie · G9 J1 · Teil 1 (5 Handouts)</div>
          <h1>${t('Sport als Teil unseres Lebens.', 'Sport Theorie Teil 1 – kurz & klar.')}</h1>
          <p class="lead">
            ${t(
              'Alle 5 Handouts aus Teil 1 (Was ist Sport?, Bewegung/Spiel/Sport, Struktur, Spiegelbild der Gesellschaft & Jugend und Sport) als interaktive Prüfungs-Drills.',
              'Alle 5 Handouts aus Teil 1 in kurzen Spielen & Bus-Runden. Teil 2 kommt morgen einfach dazu!'
            )}
          </p>
          <div class="hero-actions">
            <button type="button" id="btn-sport-quick" class="btn btn-primary">
              Bus-Runde (8 Fragen) starten
            </button>
            <button type="button" id="btn-sport-simple" class="btn btn-secondary">
              ${state.simpleMode ? 'Einfache Sprache: Aktiv ✓' : 'Einfache Sprache einschalten'}
            </button>
          </div>
        </div>

        <aside class="progress-panel" aria-label="Lernfortschritt Sport">
          <div class="progress-row">
            <strong>${rank.title}</strong>
            <span class="mono">${state.xp} XP</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${rank.pct}%"></div>
          </div>

          <div class="progress-row">
            <span>Sport Teil 1 Fortschritt</span>
            <span class="mono">${doneCount}/${totalMissions} (${masteryPct}%)</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill progress-fill--sage" style="width: ${masteryPct}%"></div>
          </div>

          <div class="exam-list">
            ${SPORT_DATA.handouts
              .map(
                (h) => `
                <div class="exam-chip">
                  <strong>${h.title}</strong>
                  <span>Teil 1</span>
                </div>`
              )
              .join('')}
          </div>
        </aside>
      </section>

      <div class="page-header" style="margin-bottom: 14px;">
        <div>
          <h2>Trainingsmodule · Sport Theorie Teil 1</h2>
          <p class="lead" style="margin-top: 4px; font-size: 0.9rem;">
            ${t(
              'Ohne Altklausur perfekt vorbereitet: Alle Aufgaben orientieren sich an typischen BW-Oberstufen-Operatoren.',
              'Einfach ein Modul antippen – jedes Feedback erklärt dir sofort die richtige Lösung.'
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
                <div class="mode-meta">
                  <span class="tag ${m.tagClass}">${m.tag}</span>
                  ${
                    m.total !== null
                      ? `<span class="tag tag-neutral">${m.done}/${m.total}</span>`
                      : `<span class="tag tag-sage">Teil 1</span>`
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
          <div class="eyebrow" style="color: var(--prussian);">Bereit für Teil 2</div>
          <h3>Sport Theorie Teil 2 folgt bald</h3>
          <p class="lead" style="font-size: 0.88rem; margin-top: 4px;">
            Sobald du morgen die Handouts für <strong>Teil 2</strong> hochlädst, hängen wir sie direkt hier an!
          </p>
        </div>
        <button type="button" id="btn-sport-reset" class="btn btn-secondary btn-sm">
          Fortschritt zurücksetzen
        </button>
      </section>
    </div>
  `;

  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.nav));
  });
  container.querySelector('#btn-sport-quick').addEventListener('click', () => startQuickMix());
  container.querySelector('#btn-sport-simple').addEventListener('click', () => toggleSimpleMode());
  container.querySelector('#btn-sport-reset').addEventListener('click', () => ctx.onReset());
}

/* ---------- 2. SORTIER-LABOR (4 Klassifikations-Spiele) ---------- */
function getSortSession(game) {
  if (!sortSessions[game.id]) {
    sortSessions[game.id] = {
      remaining: [...game.cards],
      buckets: Object.fromEntries(game.categories.map((c) => [c.id, []])),
      feedback: null
    };
  }
  return sortSessions[game.id];
}

export function renderSportSort(container, ctx) {
  const { state, t, awardXP, showToast } = ctx;
  const games = SPORT_DATA.sortGames;
  const game = games.find((g) => g.id === activeSortId) || games[0];
  const session = getSortSession(game);
  const currentCard = session.remaining[0];

  function rerender() {
    renderSportSort(container, ctx);
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Sport Theorie · Einordnen &amp; Abgrenzen</div>
          <h1>Sortier-Labor</h1>
          <p class="lead">
            ${t(
              'Trainiere die 4 wichtigsten Klassifikationen aus Teil 1 – genau solche Zuordnungen kommen fast immer in Sport-Theorie-Klausuren dran.',
              'Tippe bei jeder Karte einfach auf die passende Kategorie!'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs">
        ${games
          .map(
            (g) => `
            <button
              type="button"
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
                        class="sort-btn sort-btn--pro"
                        data-cat-id="${cat.id}"
                      >${cat.label}</button>`
                    )
                    .join('')}
                </div>
                ${
                  session.feedback
                    ? `<div class="feedback-box ${session.feedback.ok ? 'is-success' : 'is-error'}">${session.feedback.msg}</div>`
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
      rerender();
    });
  });

  const resetBtn = container.querySelector('#btn-sort-reset') || container.querySelector('#btn-sort-again');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      delete sortSessions[game.id];
      rerender();
    });
  }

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
      rerender();
    });
  });
}

/* ---------- 3. SPORT ERÖRTERUNGS-ARENA ---------- */
function getArenaSession(ero) {
  if (!arenaSessions[ero.id]) {
    arenaSessions[ero.id] = {
      remaining: shuffle(ero.cards),
      pro: [],
      contra: [],
      trap: [],
      lastFeedback: null,
      fazitOptions: shuffle(ero.fazitQuiz.options),
      fazitSolved: false,
      fazitFeedback: null,
      fazitChoice: null
    };
  }
  return arenaSessions[ero.id];
}

export function renderSportArena(container, ctx) {
  const { state, t, awardXP, showToast } = ctx;
  const list = SPORT_DATA.eroerterungen;
  const ero = list.find((e) => e.id === activeArenaId) || list[0];
  const s = getArenaSession(ero);
  const currentCard = s.remaining[0];
  const tilt = Math.max(-14, Math.min(14, (s.contra.length - s.pro.length) * 4));

  function rerender() {
    renderSportArena(container, ctx);
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Operator: Erörtern / Diskutieren</div>
          <h1>Erörterungs-Arena (Sport)</h1>
          <p class="lead">
            ${t(
              'Trainiere mögliche Hauptaufgaben zu Digitalisierung/Social Media im Jugendsport und Sport als Spiegelbild der Gesellschaft.',
              'Sortiere Chancen, Risiken und Fallen auf die Waage – und wähle am Ende das beste Fazit!'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs">
        ${list
          .map(
            (e) => `
            <button
              type="button"
              id="sarena-tab-${e.id}"
              class="filter-pill ${e.id === ero.id ? 'is-active' : ''}"
              data-arena-id="${e.id}"
            >
              ${e.shortTab}${state.completedMissions.includes(`sport:ero:${e.id}`) ? ' ✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      <section class="paper-card">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
          <span class="tag tag-prussian">Mögliche Klausur-Aufgabe · ca. ${ero.vp} VP</span>
          <button type="button" id="btn-sarena-reset" class="btn btn-secondary btn-sm">Neu mischen</button>
        </div>
        <h2>${t(ero.question, ero.simpleQuestion)}</h2>

        <div class="scale-visual" style="margin-top:16px;" aria-label="Argument-Waage">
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
                  <button type="button" class="sort-btn sort-btn--pro" data-cat="pro">${ero.sideLabels.pro}</button>
                  <button type="button" class="sort-btn sort-btn--contra" data-cat="contra">${ero.sideLabels.contra}</button>
                  <button type="button" class="sort-btn sort-btn--trap" data-cat="trap">${ero.sideLabels.trap}</button>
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
                <h3 style="margin-top:10px;">Finale: Wähle das beste Fazit</h3>
                <p style="font-size:0.9rem; color:var(--ink-secondary); margin:6px 0 14px;">${t(ero.fazitQuiz.prompt, ero.fazitQuiz.simplePrompt)}</p>
                <div class="choice-list">
                  ${s.fazitOptions
                    .map((opt, idx) => {
                      let cls = 'choice-btn';
                      if (s.fazitChoice !== null) {
                        if (opt.correct) cls += ' is-correct';
                        else if (idx === s.fazitChoice) cls += ' is-wrong';
                      }
                      return `<button type="button" class="${cls}" data-fazit-idx="${idx}" ${s.fazitSolved ? 'disabled' : ''}>${t(opt.text, opt.simpleText)}</button>`;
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
            ${s.pro.length ? s.pro.map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch leer</div>'}
          </div>
          <div class="sorted-col">
            <h4 style="color:var(--sage);">${ero.sideLabels.contra} (${s.contra.length})</h4>
            ${s.contra.length ? s.contra.map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch leer</div>'}
          </div>
          <div class="sorted-col">
            <h4 style="color:var(--crimson);">${ero.sideLabels.trap} (${s.trap.length})</h4>
            ${s.trap.length ? s.trap.map((c) => `<div class="sorted-item">${t(c.text, c.simpleText)}</div>`).join('') : '<div style="font-size:0.8rem; color:var(--ink-muted);">Noch leer</div>'}
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('[data-arena-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeArenaId = btn.dataset.arenaId;
      rerender();
    });
  });

  container.querySelector('#btn-sarena-reset').addEventListener('click', () => {
    delete arenaSessions[ero.id];
    rerender();
  });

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
      rerender();
    });
  });

  container.querySelectorAll('[data-fazit-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.fazitIdx);
      const opt = s.fazitOptions[idx];
      s.fazitChoice = idx;
      const fb = t(opt.feedback, opt.simpleFeedback);
      if (opt.correct) {
        s.fazitSolved = true;
        s.fazitFeedback = { ok: true, msg: fb };
        const xp = awardXP(55, `sport:ero:${ero.id}`);
        showToast(xp > 0 ? `Sport-Erörterung gemeistert! +${xp} XP` : 'Starkes Fazit!');
      } else {
        s.fazitFeedback = { ok: false, msg: fb };
      }
      rerender();
    });
  });
}

/* ---------- 4. SPORT FEHLER-RADAR ---------- */
const radarShuffled = {};

export function renderSportRadar(container, ctx) {
  const { state, t, awardXP, showToast } = ctx;
  const items = SPORT_DATA.mistakeRadar;
  if (radarIdx >= items.length) radarIdx = 0;
  const item = items[radarIdx];
  if (!radarShuffled[item.id]) {
    radarShuffled[item.id] = shuffle(item.options);
  }
  const shuffledOpts = radarShuffled[item.id];
  const masteredCount = items.filter((m) => state.completedMissions.includes(`sport:radar:${m.id}`)).length;

  function rerender() {
    renderSportRadar(container, ctx);
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Typische Punktabzüge in Sport Theorie</div>
          <h1>Fehler-Radar (Sport)</h1>
          <p class="lead">
            ${t(
              'Diese 8 klassischen Denkfehler kosten in Sport-Theorie-Klausuren am häufigsten Punkte.',
              '8 typische Sport-Theorie-Fallen – kurz erkennen und Punkte retten!'
            )}
          </p>
        </div>
        <span class="tag tag-ochre">${masteredCount} / ${items.length} entschärft</span>
      </div>

      <div class="subtabs">
        ${items
          .map(
            (m, i) => `
            <button
              type="button"
              class="filter-pill ${i === radarIdx ? 'is-active' : ''}"
              data-sridx="${i}"
            >
              #${i + 1} ${state.completedMissions.includes(`sport:radar:${m.id}`) ? '✓' : ''}
            </button>`
          )
          .join('')}
      </div>

      <section class="paper-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="tag tag-prussian">${item.badge}</span>
          <span class="mono" style="font-size:0.78rem; color:var(--ink-muted);">Fall ${radarIdx + 1} / ${items.length}</span>
        </div>

        <h2 style="margin-top:10px;">${item.title}</h2>
        <div class="snippet-box">${item.snippet}</div>
        <p style="font-weight:600; margin:0 0 12px;">${t(item.question, item.simpleQuestion)}</p>

        <div class="choice-list">
          ${shuffledOpts
            .map((opt, idx) => {
              let cls = 'choice-btn';
              if (radarChoice !== null) {
                if (opt.correct) cls += ' is-correct';
                else if (idx === radarChoice) cls += ' is-wrong';
              }
              return `<button type="button" class="${cls}" data-sropt="${idx}">${opt.text}</button>`;
            })
            .join('')}
        </div>

        ${
          radarChoice !== null
            ? `
              <div class="feedback-box ${shuffledOpts[radarChoice].correct ? 'is-success' : 'is-error'}">
                <strong>${shuffledOpts[radarChoice].correct ? 'Falle erkannt!' : 'Merksatz:'}</strong>
                ${t(item.takeaway, item.simpleTakeaway)}
              </div>
              <div style="margin-top:16px;">
                <button type="button" id="btn-sradar-next" class="btn btn-primary" style="width:100%;">
                  ${radarIdx + 1 < items.length ? 'Nächste Falle →' : 'Zurück zu Fall #1'}
                </button>
              </div>
            `
            : ''
        }
      </section>
    </div>
  `;

  container.querySelectorAll('[data-sridx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      radarIdx = Number(btn.dataset.sridx);
      radarChoice = null;
      rerender();
    });
  });

  container.querySelectorAll('[data-sropt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.sropt);
      radarChoice = idx;
      if (shuffledOpts[idx].correct) {
        const xp = awardXP(25, `sport:radar:${item.id}`);
        if (xp > 0) showToast(`Sport-Falle entschärft! +${xp} XP`);
      }
      rerender();
    });
  });

  const nextBtn = container.querySelector('#btn-sradar-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      radarIdx = (radarIdx + 1) % items.length;
      radarChoice = null;
      rerender();
    });
  }
}

/* ---------- 5. SPORT THEORIE-SPRINT ---------- */
function withShuffledOptions(q) {
  const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
  const mixed = shuffle(tagged);
  return {
    ...q,
    options: mixed.map((o) => o.text),
    answer: mixed.findIndex((o) => o.isCorrect)
  };
}

export function renderSportSprint(container, ctx, forceQuickStart = false) {
  const { t, awardXP, showToast } = ctx;

  function getPool() {
    if (sprintPool === 'all') return SPORT_DATA.sprintQuestions;
    return SPORT_DATA.sprintQuestions.filter((q) => q.topic === sprintPool);
  }

  function startQuiz(useTimer, maxQ = null) {
    stopSportTimer();
    sprintTimed = useTimer;
    const mixed = shuffle(getPool()).map(withShuffledOptions);
    sprintDeck = maxQ ? mixed.slice(0, maxQ) : mixed;
    sprintIdx = 0;
    sprintScore = 0;
    sprintAns = null;
    sprintRunning = true;
    sprintTime = 60;

    if (sprintTimed) {
      sprintTimer = setInterval(() => {
        sprintTime -= 1;
        const el = document.querySelector('#sport-timer-display');
        if (el) el.textContent = `${sprintTime}s`;
        if (sprintTime <= 0) {
          stopSportTimer();
          sprintIdx = sprintDeck.length;
          finishQuiz();
          rerender();
        }
      }, 1000);
    }
    rerender();
  }

  function finishQuiz() {
    stopSportTimer();
    const gained = sprintScore * 5;
    if (gained > 0) {
      awardXP(gained, null);
      showToast(`Sport-Sprint: ${sprintScore}/${sprintDeck.length} richtig (+${gained} XP)`);
    }
  }

  if (forceQuickStart) {
    sprintPool = 'all';
    startQuiz(false, 8);
    return;
  }

  function rerender() {
    renderSportSprint(container, ctx, false);
  }

  const finished = sprintRunning && sprintIdx >= sprintDeck.length;
  const currentQ = sprintRunning && !finished ? sprintDeck[sprintIdx] : null;
  const poolSize = getPool().length;

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Sport Theorie · Teil 1 Prüfungsfragen</div>
          <h1>Theorie-Sprint</h1>
          <p class="lead">
            ${t(
              '22 mögliche Klausurfragen aus allen 5 Handouts – entspannt, in der Bus-Runde oder als 60-Sekunden-Sprint.',
              '22 kurze Sport-Fragen – perfekt für unterwegs im Bus!'
            )}
          </p>
        </div>
      </div>

      ${
        !sprintRunning
          ? `
            <section class="paper-card">
              <div class="subtabs" style="margin-bottom:14px;">
                <button type="button" id="spool-all" class="filter-pill ${sprintPool === 'all' ? 'is-active' : ''}" data-spool="all">Alle 5 Handouts</button>
                <button type="button" id="spool-grundlagen" class="filter-pill ${sprintPool === 'grundlagen' ? 'is-active' : ''}" data-spool="grundlagen">Begriff, Spiel &amp; Struktur</button>
                <button type="button" id="spool-gesellschaft" class="filter-pill ${sprintPool === 'gesellschaft' ? 'is-active' : ''}" data-spool="gesellschaft">Gesellschaft, Jugend &amp; Motivation</button>
              </div>
              <h2>Wähle dein Tempo (${poolSize} Fragen bereit)</h2>
              <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:18px;">
                <button type="button" id="btn-ssprint-bus" class="btn btn-primary">Bus-Runde (8 Fragen, ohne Uhr)</button>
                <button type="button" id="btn-ssprint-all" class="btn btn-secondary">Alle ${poolSize} Fragen entspannt</button>
                <button type="button" id="btn-ssprint-timed" class="btn btn-ink">60-Sekunden-Sprint</button>
              </div>
            </section>
          `
          : finished
          ? `
            <section class="paper-card">
              <span class="tag tag-sage">Runde abgeschlossen</span>
              <h2 style="margin-top:10px;">${sprintScore} von ${sprintDeck.length} richtig!</h2>
              <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:18px;">
                <button type="button" id="btn-ssprint-replay-bus" class="btn btn-primary">Noch eine Bus-Runde (8)</button>
                <button type="button" id="btn-ssprint-menu" class="btn btn-secondary">Thema wechseln</button>
              </div>
            </section>
          `
          : `
            <section class="paper-card">
              <div class="sprint-header">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                  <span class="tag tag-prussian">${currentQ.category}</span>
                  <span class="mono" style="font-size:0.82rem; color:var(--ink-muted);">Frage ${sprintIdx + 1} / ${sprintDeck.length}</span>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                  <span class="tag tag-sage">Punkte: ${sprintScore}</span>
                  ${sprintTimed ? `<span id="sport-timer-display" class="timer-pill">${sprintTime}s</span>` : ''}
                </div>
              </div>

              <h2 style="margin-bottom:18px;">${t(currentQ.question, currentQ.simpleQuestion)}</h2>

              <div class="choice-list">
                ${currentQ.options
                  .map((opt, idx) => {
                    let cls = 'choice-btn';
                    if (sprintAns !== null) {
                      if (idx === currentQ.answer) cls += ' is-correct';
                      else if (idx === sprintAns) cls += ' is-wrong';
                    }
                    return `<button type="button" class="${cls}" data-sqopt="${idx}" ${sprintAns !== null ? 'disabled' : ''}>${opt}</button>`;
                  })
                  .join('')}
              </div>

              ${
                sprintAns !== null
                  ? `
                    <div class="feedback-box ${sprintAns === currentQ.answer ? 'is-success' : 'is-error'}">
                      <strong>${sprintAns === currentQ.answer ? 'Richtig!' : 'Nicht ganz:'}</strong>
                      ${t(currentQ.explanation, currentQ.simpleExplanation)}
                    </div>
                    <button type="button" id="btn-ssprint-next" class="btn btn-primary" style="margin-top:16px; width:100%;">
                      ${sprintIdx + 1 === sprintDeck.length ? 'Ergebnis anzeigen' : 'Nächste Frage →'}
                    </button>
                  `
                  : ''
              }
            </section>
          `
      }
    </div>
  `;

  container.querySelectorAll('[data-spool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sprintPool = btn.dataset.spool;
      rerender();
    });
  });

  const busBtn = container.querySelector('#btn-ssprint-bus') || container.querySelector('#btn-ssprint-replay-bus');
  const allBtn = container.querySelector('#btn-ssprint-all');
  const timedBtn = container.querySelector('#btn-ssprint-timed');
  const menuBtn = container.querySelector('#btn-ssprint-menu');

  if (busBtn) busBtn.addEventListener('click', () => startQuiz(false, 8));
  if (allBtn) allBtn.addEventListener('click', () => startQuiz(false, null));
  if (timedBtn) timedBtn.addEventListener('click', () => startQuiz(true, null));
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sprintRunning = false;
      rerender();
    });
  }

  container.querySelectorAll('[data-sqopt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.sqopt);
      sprintAns = idx;
      if (idx === currentQ.answer) sprintScore += 1;
      rerender();
    });
  });

  const nextBtn = container.querySelector('#btn-ssprint-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      sprintIdx += 1;
      sprintAns = null;
      if (sprintIdx >= sprintDeck.length) finishQuiz();
      rerender();
    });
  }
}

/* ---------- 6. SPORT SCHREIB-TIPPS ---------- */
export function renderSportTipps(container, ctx) {
  const { state, t, save, showToast } = ctx;
  const guides = SPORT_DATA.writingGuides;
  const guide = guides.find((g) => g.id === activeGuideId) || guides[0];

  function rerender() {
    renderSportTipps(container, ctx);
  }

  container.innerHTML = `
    <div class="view-enter">
      <div class="page-header">
        <div>
          <div class="eyebrow">Sport Theorie · Operatoren &amp; Schreib-Spickzettel</div>
          <h1>Schreib-Guide: Sport Theorie</h1>
          <p class="lead">
            ${t(
              'So beantwortest du typische Sport-Theorie-Aufgaben (Definieren, Strukturieren, Erörtern & SINUS-Studie auswerten) auf vollem Oberstufen-Niveau.',
              'Kurze Checklisten & fertige Satzanfänge für deine Sport-Theorie-Klausur.'
            )}
          </p>
        </div>
      </div>

      <div class="subtabs">
        ${guides
          .map(
            (g) => `
            <button
              type="button"
              id="sguide-tab-${g.id}"
              class="filter-pill ${g.id === guide.id ? 'is-active' : ''}"
              data-sguide-id="${g.id}"
            >
              ${g.operator}
            </button>`
          )
          .join('')}
      </div>

      <div class="guide-layout">
        <section class="paper-card">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
            <span class="tag tag-prussian">${guide.operator}</span>
            <span class="tag tag-neutral">${guide.vpHint}</span>
          </div>
          <h2>${guide.title}</h2>
          <p class="lead" style="font-size:0.88rem; margin:6px 0 18px;">
            <strong>${state.simpleMode ? 'Kurz erklärt:' : 'Worum es geht:'}</strong>
            ${t(guide.definition, guide.simpleDefinition)}
          </p>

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
                        const checkKey = `sport:${guide.id}:${st.num}:${idx}`;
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
            <h3 style="margin-bottom:12px;">Satzbausteine</h3>
            ${guide.phrases
              .map(
                (ph, idx) => `
                <div class="phrase-card">
                  <div class="phrase-top">
                    <span class="tag tag-neutral">${ph.label}</span>
                    <button type="button" class="btn btn-secondary btn-sm" data-scopy-idx="${idx}">Kopieren</button>
                  </div>
                  <p class="phrase-text">„${t(ph.text, ph.simpleText)}“</p>
                </div>`
              )
              .join('')}
          </section>

          <section class="paper-card">
            <div class="eyebrow">Achtung Punktabzug!</div>
            <h3>Typische Punktekiller vermeiden</h3>
            <ul class="killer-list">
              ${guide.killers.map((k) => `<li><strong>✗</strong> ${k}</li>`).join('')}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-sguide-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGuideId = btn.dataset.sguideId;
      rerender();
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

  container.querySelectorAll('[data-scopy-idx]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ph = guide.phrases[Number(btn.dataset.scopyIdx)];
      const text = t(ph.text, ph.simpleText);
      try {
        await navigator.clipboard.writeText(text);
        showToast('Satzbaustein kopiert!');
      } catch {
        showToast('Satzbaustein bereit.');
      }
    });
  });
}
