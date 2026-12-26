import { QuizTheme } from '../models';
import { recitationsIn } from './recitations';

const theme = (id: string, title: string, recite = true) =>
  ({ id, title, description: '', questions: [], lesson: { cards: [{ title: 'x' }], ...(recite && { recite: {} }) } }) as QuizTheme;
const all = [theme('dj', 'Djawharatoul Kamal'), theme('sf', 'Salatoul Fatihi'), theme('f', 'Al-Fâtiha'), theme('lazim', 'Le Lazim', false)];
const ids = (text: string) => recitationsIn({ title: '', text }, all).map((t) => t.id);

describe('recitationsIn', () => {
  it('reconnaît les différentes écritures', () => {
    expect(ids('la meilleure : Salatul Fatihi).')).toEqual(['sf']);
    expect(ids('Après la Fâtiha, une autre sourate')).toEqual(['f']);
  });
  it('garde l’ordre du texte', () => {
    expect(ids('50 fois Salatul Fatihi. Enfin 12 fois Djawharatul Kamal.')).toEqual(['sf', 'dj']);
  });
  it('ne confond pas, et ignore les leçons ordinaires', () => {
    expect(ids('Le Lazim du matin, les fatihas')).toEqual([]);
  });
  it('regarde aussi le titre de la carte', () => {
    expect(recitationsIn({ title: 'La Djawharatul Kamal' }, all).map((t) => t.id)).toEqual(['dj']);
  });
});
