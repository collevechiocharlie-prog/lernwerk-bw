import { GESCHICHTE_DATA } from '../data/geschichte.js';
import { createGuideController } from '../components/guideEngine.js';

const guideCtrl = createGuideController({
  subjectId: 'geschichte',
  defaultGuideId: 'quellenanalyse',
  eyebrow: 'BW Operatoren & Textsorten-Spickzettel',
  title: 'Schreib-Guide: Was muss in deinen Text?',
  leadNormal:
    'Wähle die Textsorte aus deiner Klausur — du bekommst den exakten Bauplan zum Abhaken, fertige Satzbausteine und typische Punktekiller.',
  leadSimple: 'Wähle eine Textsorte – hier siehst du kurz und knapp, was rein muss!',
  tabLabel: (g) => `${g.operator}: ${g.title}`,
  tagClass: 'tag-crimson',
  defLabelNormal: 'Offizielle BW-Definition:',
  checkKeyPrefix: '',
  getGuides: () => GESCHICHTE_DATA.writingGuides
});

export function renderTipps(container, ctx) {
  guideCtrl.render(container, ctx);
}

export function resetTippsSession() {
  guideCtrl.resetSession();
}
