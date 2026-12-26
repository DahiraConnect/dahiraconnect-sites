import { textLines } from './text-lines';

describe('textLines', () => {
  it('met une phrase par ligne', () => {
    expect(textLines('Au moins une fois par jour. Deux fois, c’est mieux.')).toEqual([
      { text: 'Au moins une fois par jour.' },
      { text: 'Deux fois, c’est mieux.' },
    ]);
  });
  it('garde la question avec sa réponse', () => {
    expect(textLines('On fait la farata. On le voit tard\u00a0? On refait les prières.')).toEqual([
      { text: 'On fait la farata.' },
      { lead: 'On le voit tard\u00a0?', text: 'On refait les prières.' },
    ]);
  });
  it('met le mot clé devant', () => {
    expect(textLines('Celui du matin\u00a0: jusqu’à Timis. Celui du soir\u00a0: jusqu’à Fadjr.').map((l) => l.lead)).toEqual([
      'Celui du matin\u00a0:',
      'Celui du soir\u00a0:',
    ]);
  });
  it('ne coupe ni les numéros, ni les citations', () => {
    expect(textLines('1. Astaghfirullah, 100 fois. 2. La prière.').map((l) => l.text)).toEqual(['1. Astaghfirullah, 100 fois.', '2. La prière.']);
    expect(textLines('« Dis\u00a0: Il est Un. Dieu. »')).toEqual([{ text: '« Dis\u00a0: Il est Un. Dieu. »' }]);
  });
  it('marche en arabe', () => {
    expect(textLines('النية المعينة. وشرطها القلب.').length).toBe(2);
  });
});
