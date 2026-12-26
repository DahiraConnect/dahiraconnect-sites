import { LessonLang } from '../../core/models';
import { SelectOption } from '../../shared/ui/select-sheet/select-sheet';

/**
 * Libellés de la leçon. En wolof, les boutons restent en français
 * (public qui écoute plus qu'il ne lit) : seul le son est en wolof.
 */
const FR = {
  back: 'Thèmes',
  language: 'Langue de la leçon',
  listen: 'Écouter',
  stop: 'Arrêter',
  read: 'Lire',
  previous: 'Précédent',
  next: 'Suivant',
  quiz: 'Faire le quiz',
  quizHint: 'Bravo ! Jouez maintenant.',
  finish: 'Terminer',
  doneHint: 'Bravo, c’est fini !',
  contents: 'Dans cette leçon',
  resumed: 'Vous êtes à la carte',
  fromStart: 'Revenir au début',
  share: 'Partager sur WhatsApp',
  restart: 'Recommencer la leçon',
  card: 'Carte',
  of: 'sur',
  source: 'D’après',
};

export type LessonText = typeof FR;

export const LESSON_TEXT: Record<LessonLang, LessonText> = {
  fr: FR,
  wo: FR,
  ar: {
    back: 'المواضيع',
    language: 'لغة الدرس',
    listen: 'استمع',
    stop: 'توقف',
    read: 'اقرأ',
    previous: 'السابق',
    next: 'التالي',
    quiz: 'ابدأ الاختبار',
    quizHint: 'أحسنت! اختبر ما تعلمته.',
    finish: 'إنهاء',
    doneHint: 'استمعت إلى الدرس كله.',
    contents: 'في هذا الدرس',
    resumed: 'تستأنف من البطاقة',
    fromStart: 'ابدأ من البداية',
    share: 'شارك على واتساب',
    restart: 'أعد الدرس',
    card: 'بطاقة',
    of: 'من',
    source: 'المصدر:',
  },
};

/** Nom de chaque langue, écrit dans sa propre langue */
export const LANG_NAMES: Record<LessonLang, string> = { fr: 'Français', ar: 'العربية', wo: 'Wolof' };

/** Langues proposées dans la liste de choix */
export const langOptions = (langs: LessonLang[]): SelectOption[] => langs.map((l) => ({ id: l, name: LANG_NAMES[l], lang: l }));
