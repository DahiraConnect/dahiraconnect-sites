import { QuizTheme, hasLesson, hasQuiz } from '../models';
import { themeGroups } from './theme-groups';

/** Ce que le téléphone a gardé sur un thème */
export interface ThemeProgress {
  /** Leçon écoutée jusqu'au bout */
  heard: boolean;
  /** Carte où l'on s'est arrêté (0 = début) */
  position: number;
  /** Quiz déjà joué */
  played: boolean;
}

/** La suite à proposer : une leçon (à telle carte) ou un quiz. */
export interface LearnStep {
  theme: QuizTheme;
  kind: 'lecon' | 'quiz';
  /** Carte à ouvrir (0 = début) */
  position: number;
  /** begin : rien n'a été fait ; go : on continue ; again : tout est fini, on peut recommencer */
  state: 'begin' | 'go' | 'again';
}

/**
 * Un seul chemin, pour ne jamais se demander quoi faire : la leçon, son quiz, puis le thème suivant.
 * On repart du dernier thème ouvert ; les thèmes sautés reviennent à la fin.
 */
export function nextStep(all: QuizTheme[], progress: (id: string) => ThemeProgress, last?: string | null): LearnStep | null {
  // Même ordre que sur la page « Apprendre »
  const themes = themeGroups(all).flatMap((g) => g.themes);
  if (!themes.length) return null;
  const at = Math.max(0, themes.findIndex((t) => t.id === last));
  const started = themes.some((t) => {
    const p = progress(t.id);
    return p.heard || p.played || p.position > 0;
  });
  const state = started ? 'go' : 'begin';

  const step = (theme: QuizTheme, current: boolean): LearnStep | null => {
    const p = progress(theme.id);
    const cards = theme.lesson?.cards.length ?? 0;
    if (hasLesson(theme)) {
      // Réécoute commencée : on la finit
      if (current && p.position > 0 && p.position < cards) return { theme, kind: 'lecon', position: p.position, state };
      // Texte à réciter déjà ouvert : on peut l'avoir lu sans le son, on ne reste pas bloqué dessus
      const read = current && theme.id === last && !!theme.lesson?.recite;
      if (!p.heard && !read) return { theme, kind: 'lecon', position: p.position < cards ? p.position : 0, state };
    }
    return hasQuiz(theme) && !p.played ? { theme, kind: 'quiz', position: 0, state } : null;
  };

  for (let i = 0; i < themes.length; i++) {
    const found = step(themes[(at + i) % themes.length], i === 0);
    if (found) return found;
  }
  const first = themes[0];
  return { theme: first, kind: hasLesson(first) ? 'lecon' : 'quiz', position: 0, state: 'again' };
}
