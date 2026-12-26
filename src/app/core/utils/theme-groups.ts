import { QuizTheme } from '../models';

/** Un groupe de leçons (« Set · La pureté »), fait à partir de la catégorie des thèmes. */
export interface ThemeGroup {
  /** Pour l'adresse : /apprendre?groupe=set-la-purete */
  slug: string;
  name: string;
  icon: string;
  themes: QuizTheme[];
}

const OTHERS = 'Autres leçons';

export const groupSlug = (theme: Pick<QuizTheme, 'category'>): string =>
  (theme.category || OTHERS)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Les groupes, dans l'ordre où ils apparaissent ; les leçons sans catégorie à la fin. */
export function themeGroups(themes: QuizTheme[]): ThemeGroup[] {
  const groups = new Map<string, ThemeGroup>();
  for (const t of [...themes.filter((t) => t.category), ...themes.filter((t) => !t.category)]) {
    const slug = groupSlug(t);
    const group = groups.get(slug);
    if (group) group.themes.push(t);
    else groups.set(slug, { slug, name: t.category || OTHERS, icon: t.icon || 'ph-book-open-text', themes: [t] });
  }
  return [...groups.values()];
}
