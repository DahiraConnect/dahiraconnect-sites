import { LessonLang } from '../../core/models';
import { SelectOption } from '../../shared/ui/select-sheet/select-sheet';

/**
 * Libellés de la leçon. En wolof, les boutons restent en français
 * (public qui écoute plus qu'il ne lit) : seul le son est en wolof.
 */
const FR = {
  back: 'Tous les thèmes',
  language: 'Langue de la leçon',
  listen: 'Écouter',
  stop: 'Arrêter',
  previous: 'Précédent',
  next: 'Suivant',
  quiz: 'Faire le quiz',
  quizHint: 'Vous avez tout écouté. Vérifiez ce que vous avez retenu.',
  finish: 'Terminer',
  doneHint: 'Vous avez écouté toute la leçon.',
  contents: 'Dans cette leçon',
  resumed: 'Vous reprenez à la carte',
  fromStart: 'Recommencer au début',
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
    back: 'كل المواضيع',
    language: 'لغة الدرس',
    listen: 'استمع',
    stop: 'توقف',
    previous: 'السابق',
    next: 'التالي',
    quiz: 'ابدأ الاختبار',
    quizHint: 'استمعت إلى كل شيء. اختبر ما تعلمته.',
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
