import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { createRadarController } from '../components/radarEngine.js';

const radarCtrl = createRadarController({
  subjectId: 'geschichte',
  eyebrow: 'Echte Rotstift-Korrekturen + Prognose-Fallen',
  title: 'Fehler-Radar (Punkte-Retter)',
  leadNormal: (n) =>
    `Diese ${n} typischen Klausur-Fallen kosten in BW-Geschichtsklausuren am häufigsten Punkte. Erkenne sie rechtzeitig!`,
  leadSimple: (n) =>
    `${n} typische Fehler, bei denen Lehrer Punkte abziehen – kurz erklärt!`,
  badgeTagClass: 'tag-crimson',
  missionPrefix: 'radar',
  toastSolved: 'Falle entschärft!',
  getItems: (state) => {
    if (state.examFilter === 'all') return GESCHICHTE_DATA.mistakeRadar;
    const filtered = GESCHICHTE_DATA.mistakeRadar.filter((m) => m.examId === state.examFilter);
    return filtered.length ? filtered : GESCHICHTE_DATA.mistakeRadar;
  }
});

export function renderRadar(container, ctx) {
  radarCtrl.render(container, ctx);
}

export function resetRadarSession() {
  radarCtrl.resetSession();
}
