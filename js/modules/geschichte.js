import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { renderHome } from './home.js';
import { renderQuellen, resetQuellenSession } from './quellen.js';
import { renderEroerterung, resetEroSession } from './eroerterung.js';
import { renderRadar, resetRadarSession } from './radar.js';
import { renderSprint, cleanupSprint, resetSprintSession } from './sprint.js';
import { renderTipps, resetTippsSession } from './tipps.js';

export function getNavBadges() {
  return {
    quellen: { desktop: 'Quellen-Detektiv', badge: String(GESCHICHTE_DATA.sources.length), mobile: 'Quellen' },
    eroerterung: { desktop: 'Argument-Arena', badge: String(GESCHICHTE_DATA.eroerterungen.length + 2), mobile: 'Arena' },
    radar: { desktop: 'Fehler-Radar', badge: String(GESCHICHTE_DATA.mistakeRadar.length), mobile: 'Fallen' },
    sprint: { desktop: 'Daten-Sprint', badge: String(GESCHICHTE_DATA.sprintQuestions.length), mobile: 'Sprint' },
    tipps: { desktop: 'Schreib-Tipps', badge: 'Guide', mobile: 'Tipps' }
  };
}

export function cleanup() {
  cleanupSprint();
}

export function resetSessions() {
  resetQuellenSession();
  resetEroSession();
  resetRadarSession();
  resetSprintSession();
  resetTippsSession();
}

export function renderTab(tab, container, ctx, options = {}) {
  switch (tab) {
    case 'quellen':
      renderQuellen(container, ctx);
      break;
    case 'eroerterung':
      renderEroerterung(container, ctx);
      break;
    case 'radar':
      renderRadar(container, ctx);
      break;
    case 'sprint':
      renderSprint(container, ctx, Boolean(options.quickStart));
      break;
    case 'tipps':
      renderTipps(container, ctx);
      break;
    case 'home':
    default:
      renderHome(container, ctx);
      break;
  }
}
