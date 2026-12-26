import { LessonCard, QuizTheme } from '../models';

/** « Salatul Fatihi », « Salâtoul Fâtihi » : même écriture, sans accents, « ou » = « u ». */
const simple = (text: string): string =>
  ` ${text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ou/g, 'u')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()} `;

/** Les textes à réciter dont parle une carte de leçon, dans l'ordre où ils sont cités. */
export function recitationsIn(card: LessonCard, themes: QuizTheme[]): QuizTheme[] {
  const text = simple(`${card.title} ${card.text ?? ''}`);
  return themes
    .filter((t) => t.lesson?.recite && t.lesson.cards.length)
    .map((theme) => {
      // « Al-Fâtiha » est souvent écrit « la Fâtiha »
      const name = simple(theme.title).replace(/^ al (?=\S)/, ' ');
      return { theme, at: name.trim() ? text.indexOf(name) : -1 };
    })
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((x) => x.theme);
}
