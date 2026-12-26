import { QuizTheme } from '../models';
import { ThemeProgress, nextStep } from './learn-path';

const theme = (id: string, category: string, quiz = true, recite = false) =>
  ({
    id, title: id, description: '', category,
    questions: quiz ? [{ question: '?', choices: ['a'], answer: 0 }] : [],
    lesson: { cards: [{ title: '1' }, { title: '2' }, { title: '3' }], ...(recite && { recite: {} }) },
  }) as QuizTheme;
const all = [theme('a', 'X'), theme('r', 'Y', false, true), theme('b', 'X')];
const next = (seen: Record<string, Partial<ThemeProgress>>, last?: string) => {
  const s = nextStep(all, (id) => ({ heard: false, position: 0, played: false, ...seen[id] }), last);
  return s && [s.theme.id, s.kind, s.position, s.state].join(' ');
};

describe('nextStep', () => {
  it('commence par la première leçon', () => expect(next({})).toBe('a lecon 0 begin'));
  it('reprend à la carte où l’on s’est arrêté', () => expect(next({ b: { position: 2 } }, 'b')).toBe('b lecon 2 go'));
  it('propose le quiz après la leçon', () => expect(next({ a: { heard: true } }, 'a')).toBe('a quiz 0 go'));
  it('puis le thème suivant, dans l’ordre de la page', () => {
    expect(next({ a: { heard: true, played: true } }, 'a')).toBe('b lecon 0 go');
  });
  it('revient aux thèmes sautés', () => {
    expect(next({ b: { heard: true, played: true }, r: { heard: true } }, 'b')).toBe('a lecon 0 go');
  });
  it('ne reste pas bloqué sur un texte lu sans le son', () => {
    expect(next({ b: { heard: true, played: true } }, 'r')).toBe('a lecon 0 go');
  });
  it('tout est fini', () => {
    const f = { heard: true, played: true };
    expect(next({ a: f, b: f, r: f }, 'r')).toBe('a lecon 0 again');
    expect(nextStep([], () => ({ heard: false, position: 0, played: false }))).toBeNull();
  });
});
