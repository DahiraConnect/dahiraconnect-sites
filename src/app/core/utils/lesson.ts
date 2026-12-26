import { Lesson, LessonCard, LessonLang } from '../models';

/** Ce qui s'affiche et se joue pour une carte, dans une langue */
export interface ShownCard {
  title: string;
  text?: string;
  audio?: string;
  image?: string;
  imageAlt?: string;
  chapter?: string;
}

/**
 * Langues proposées pour une leçon : le français toujours ;
 * l'arabe si chaque carte a son titre arabe ;
 * le wolof si chaque carte a son audio wolof (public qui écoute plus qu'il ne lit).
 */
export function lessonLangs(lesson: Lesson): LessonLang[] {
  const langs: LessonLang[] = ['fr'];
  if (lesson.cards.every((c) => !!c.ar?.title)) langs.push('ar');
  if (lesson.cards.every((c) => !!c.wo?.audio)) langs.push('wo');
  return langs;
}

/**
 * Carte dans la langue choisie. Le son n'est jamais pris dans une autre langue.
 * Wolof sans texte écrit : on montre le texte français, l'audio reste en wolof.
 */
export function cardIn(card: LessonCard, lang: LessonLang): ShownCard {
  const { image, imageAlt, chapter } = card;
  if (lang === 'fr')
    return { title: card.title, text: card.text, audio: card.audio, image, imageAlt, chapter };
  const v = card[lang] ?? {};
  return {
    title: v.title ?? card.title,
    text: v.title ? v.text : card.text,
    audio: v.audio,
    image,
    imageAlt,
    chapter: v.chapter ?? chapter,
  };
}

/** « 30 fois Astaghfirullah » : le nombre se montre en très gros, même à qui ne lit pas. */
export function repetitions(title: string): { count: number; what: string } | null {
  const m = /^(\d{1,4})\s+fois\s+(.+)$/i.exec(title.trim());
  return m ? { count: Number(m[1]), what: m[2] } : null;
}

/** Sommaire : les cartes regroupées par partie, dans l'ordre (une seule partie sans nom s'il n'y en a pas) */
export function lessonOutline(
  titles: string[],
  chapters: (string | undefined)[],
): { chapter?: string; items: { index: number; title: string }[] }[] {
  const outline: { chapter?: string; items: { index: number; title: string }[] }[] = [];
  titles.forEach((title, index) => {
    const chapter = chapters[index];
    const last = outline[outline.length - 1];
    if (last && last.chapter === chapter) last.items.push({ index, title });
    else outline.push({ chapter, items: [{ index, title }] });
  });
  return outline;
}

/**
 * Phrase en cours de lecture à la seconde `time` (-1 : aucune).
 * Rien ne s'allume tant que toutes les phrases n'ont pas leur début, dans l'ordre.
 */
export function activeLine(starts: (number | undefined)[], time: number): number {
  return isTimed(starts) ? starts.filter((s) => s! <= time).length - 1 : -1;
}

/** Toutes les phrases ont-elles leur début, dans l'ordre ? */
export function isTimed(starts: (number | undefined)[]): boolean {
  return (
    starts.length > 0 && starts.every((s, i) => s !== undefined && (i === 0 || s > starts[i - 1]!))
  );
}

/** Une étape du chapelet : ce qu'on dit, et combien de fois (null : autant qu'on veut) */
export interface TasbihStep {
  name: string;
  /** Comme écrit dans le titre : « 100 fois » */
  times: string;
  count: number | null;
  cards: LessonCard[];
}

/** Les parties d'un texte à réciter, lues dans leur titre : « 3. Astaghfiroullâh · 100 fois » */
export function tasbihSteps(cards: LessonCard[]): TasbihStep[] {
  const steps: TasbihStep[] = [];
  for (const card of cards) {
    if (card.chapter || !steps.length) {
      const [name, ...rest] = (card.chapter ?? card.title).replace(/^\d+\.\s*/, '').split('·');
      const label = rest.join('·').trim();
      const times = /(\d+)\s*fois/i.exec(label);
      steps.push({
        name: name.trim(),
        times: label,
        count: times ? Number(times[1]) : rest.length ? null : 1,
        cards: [],
      });
    }
    steps[steps.length - 1].cards.push(card);
  }
  return steps;
}
