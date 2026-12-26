import { QuizTheme } from '../models';
import { themeGroups } from './theme-groups';

const theme = (id: string, category?: string, icon?: string): QuizTheme => ({ id, title: id, description: '', questions: [], category, icon });

describe('groupes de leçons', () => {
  it('range par catégorie, dans l’ordre, le reste à la fin', () => {
    const groups = themeGroups([theme('x'), theme('a', 'Set · La pureté', 'ph-drop'), theme('b', 'Koor'), theme('c', 'Set · La pureté')]);
    expect(groups.map((g) => [g.slug, g.themes.map((t) => t.id).join()])).toEqual([
      ['set-la-purete', 'a,c'],
      ['koor', 'b'],
      ['autres-lecons', 'x'],
    ]);
    expect(groups[0].icon).toBe('ph-drop');
  });
});
