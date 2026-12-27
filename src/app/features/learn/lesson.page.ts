import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { SelectSheet } from '../../shared/ui/select-sheet/select-sheet';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { QuizService } from '../../core/data/quiz.service';
import { LessonLang, hasQuiz } from '../../core/models';
import { cardIn, lessonLangs, lessonOutline, repetitions, tasbihSteps } from '../../core/utils/lesson';
import { recitationsIn } from '../../core/utils/recitations';
import { textLines } from '../../core/utils/text-lines';
import { buildWaShare } from '../../core/utils/whatsapp';
import { groupSlug } from '../../core/utils/theme-groups';
import { TenantService } from '../../core/tenant/tenant.service';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { langOptions, LESSON_TEXT } from './lesson-i18n';
import { Recite } from './recite/recite';
import { SOURCE_AR } from '../quiz/quiz-i18n';

/**
 * Leçon d'un thème, pour un public qui écoute plus qu'il ne lit :
 * une carte à la fois, un grand bouton « Écouter » qui lit toute la leçon
 * à la suite (comme la radio), reprise là où on s'était arrêté,
 * puis le quiz du thème à la fin.
 */
@Component({
  selector: 'app-lesson-page',
  imports: [SelectSheet, RouterLink, DarkHero, NgOptimizedImage, Recite],
  templateUrl: './lesson.page.html',
  styleUrl: './lesson.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class LessonPage {
  protected readonly groupSlug = groupSlug;
  private readonly quiz = inject(QuizService);
  private readonly injector = inject(Injector);
  private readonly tenant = inject(TenantService);

  readonly theme = input.required<string>();
  /** Leçon d'où l'on vient, sur un texte à réciter (?retour=lazim) */
  readonly retour = input<string>();

  protected readonly data = computed(() => this.quiz.withLesson(this.theme()));
  protected readonly cards = computed(() => this.data()?.lesson?.cards ?? []);
  /** Texte à réciter (Salatul Fatihi…) : tout sur une page, la phrase s'allume avec la voix */
  protected readonly recite = computed(() => this.data()?.lesson?.recite ?? null);
  protected readonly from = computed(() => {
    const id = this.retour();
    return this.recite() && id && id !== this.theme() ? this.quiz.withLesson(id) : undefined;
  });
  /** Lazim, Wazifa, Hadara : la prière à dire avant, et celle à dire après (dès qu'elles sont publiées) */
  protected readonly around = computed(() => {
    const wird = !!this.recite() && tasbihSteps(this.cards()).some((s) => s.count !== 1);
    return {
      before: wird ? this.quiz.withLesson('ouverture-wird') : undefined,
      after: wird ? this.quiz.withLesson('cloture-wird') : undefined,
    };
  });
  /** Après la prière d'ouverture, on passe au wird d'où l'on vient */
  protected readonly wirdNext = computed(() => (this.theme() === 'ouverture-wird' ? this.from() : undefined));
  protected readonly langs = computed(() => {
    const lesson = this.data()?.lesson;
    return lesson ? lessonLangs(lesson) : (['fr'] as LessonLang[]);
  });
  protected readonly langOptions = computed(() => langOptions(this.langs()));
  protected readonly lang = signal<LessonLang>('fr');
  protected readonly isAr = computed(() => this.lang() === 'ar');
  /** Changement de langue en cours : le texte s'efface un instant puis revient */
  protected readonly switching = signal(false);
  protected readonly t = computed(() => LESSON_TEXT[this.lang()]);
  protected readonly title = computed(() => (this.isAr() ? this.data()?.ar?.title : null) ?? this.data()?.title ?? '');
  /** Partager la leçon sur WhatsApp (le lien ouvre la leçon) */
  protected readonly shareUrl = computed(() => {
    const d = this.data();
    if (!d) return '';
    const name = this.tenant.dahira().name;
    if (this.recite()) {
      return buildWaShare(
        `Apprends « ${d.title} » avec le ${name} : en arabe, en lettres françaises, avec le sens et la voix.`,
        this.tenant.absoluteUrl(`/apprendre/${d.id}`),
      );
    }
    const text = this.isAr()
      ? `استمع إلى درس «${this.title()}» – ${name}. درس قصير، يُقرأ لك بصوت عالٍ.`
      : `Écoute la leçon « ${d.title} » du ${name}. C'est court, et le téléphone la lit pour toi.`;
    return buildWaShare(text, this.tenant.absoluteUrl(`/apprendre/${d.id}`));
  });
  /** Source sous la leçon, en arabe si la leçon est en arabe (comme dans le quiz) */
  protected readonly source = computed(() => {
    const source = this.data()?.source;
    return source && this.isAr() ? SOURCE_AR : (source ?? '');
  });
  protected readonly withQuiz = computed(() => {
    const d = this.data();
    return !!d && hasQuiz(d);
  });

  protected readonly index = signal(0);
  /** Écran de fin, après la dernière carte */
  protected readonly done = signal(false);
  protected readonly total = computed(() => this.cards().length);
  protected readonly card = computed(() => {
    const c = this.cards()[this.index()];
    return c ? cardIn(c, this.lang()) : null;
  });
  /** Le texte de la carte, une phrase par ligne */
  protected readonly lines = computed(() => textLines(this.card()?.text ?? ''));
  /** Nombre à répéter, pris dans le titre français (le même en arabe) */
  protected readonly times = computed(() => {
    const c = this.cards()[this.index()];
    return c && !this.recite() ? repetitions(c.title) : null;
  });
  /** Textes à réciter dont parle la carte : un bouton pour chacun */
  protected readonly toRecite = computed(() => {
    const c = this.cards()[this.index()];
    return c && !this.recite() ? recitationsIn(c, this.quiz.themes()) : [];
  });
  /** Cartes déjà vues (sommaire du panneau, sur ordinateur) */
  protected readonly seen = signal<ReadonlySet<number>>(new Set([0]));
  /** Sommaire par partie (panneau sur ordinateur) */
  protected readonly outline = computed(() =>
    lessonOutline(
      this.cards().map((c) => cardIn(c, this.lang()).title),
      this.cards().map((c) => cardIn(c, this.lang()).chapter),
    ),
  );
  /** On a repris la leçon en cours de route : proposer de recommencer */
  protected readonly resumed = signal(false);
  protected readonly progress = computed(() => ((this.done() ? this.total() : this.index() + 1) / Math.max(1, this.total())) * 100);

  /** Lecture à voix haute du téléphone (français et arabe seulement, s'il n'y a pas d'enregistrement) */
  private readonly canSpeak = signal(false);
  protected readonly canListen = computed(() => !!this.card()?.audio || (this.canSpeak() && this.lang() !== 'wo'));
  protected readonly playing = signal(false);
  /** Écoute continue : une fois « Écouter » touché, toutes les cartes se lisent à la suite */
  private listening = false;
  private audio: HTMLAudioElement | null = null;
  /** Lecture en cours : seule elle peut faire avancer (un arrêt peut déclencher la fin d'une ancienne lecture) */
  private current: object | null = null;
  private nextTimer: ReturnType<typeof setTimeout> | undefined;

  private readonly heading = viewChild<ElementRef<HTMLElement>>('cardHeading');

  constructor() {
    let opened: string | undefined;
    const open = () => {
      if (opened === this.theme()) return;
      opened = this.theme();
      this.open();
    };
    afterNextRender(() => {
      open();
      // D'une leçon à un texte à réciter (et retour), Angular garde la même page : on repart à neuf
      effect(
        () => {
          this.theme();
          untracked(open);
        },
        { injector: this.injector },
      );
    });
    inject(DestroyRef).onDestroy(() => {
      this.listening = false;
      this.stop();
    });
  }

  private open(): void {
    // Un texte ouvert depuis une leçon : on reviendra à la leçon
    if (!this.from()) this.quiz.rememberTheme(this.theme());
    this.listening = false;
    this.stop();
    this.done.set(false);
    this.resumed.set(false);
    this.index.set(0);
    this.seen.set(new Set([0]));
    this.lang.set('fr');
    // Texte à réciter : l'arabe et le français sont déjà ensemble, rien à choisir
    if (this.recite()) return;
    const preferred = this.quiz.preferredLessonLang();
    if (this.langs().includes(preferred)) this.lang.set(preferred);
    this.canSpeak.set(typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined');
    // Reprendre à la carte où l'on s'était arrêté
    const position = this.quiz.lessonPosition(this.theme());
    if (position > 0 && position < this.total()) {
      this.index.set(position);
      this.seen.set(new Set(Array.from({ length: position + 1 }, (_, i) => i)));
      this.resumed.set(true);
    }
  }

  protected reciteDone(): void {
    this.quiz.markLessonDone(this.theme());
  }

  protected setLang(lang: LessonLang): void {
    if (lang === this.lang()) return;
    this.listening = false;
    this.stop();
    this.quiz.setLanguage(lang);
    if (typeof window === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.lang.set(lang);
      return;
    }
    this.switching.set(true);
    setTimeout(() => {
      this.lang.set(lang);
      requestAnimationFrame(() => this.switching.set(false));
    }, 160);
  }

  protected toggleListen(): void {
    if (this.playing()) {
      this.listening = false;
      this.stop();
      return;
    }
    this.listening = true;
    this.play();
  }

  protected previous(): void {
    if (this.index() === 0) return;
    this.go(this.index() - 1);
  }

  protected next(): void {
    if (this.index() < this.total() - 1) return this.go(this.index() + 1);
    this.listening = false;
    this.stop();
    this.done.set(true);
    this.quiz.markLessonDone(this.theme());
    this.quiz.saveLessonPosition(this.theme(), 0);
    this.scrollTop();
  }

  /** Sommaire : aller directement à une carte */
  protected goTo(index: number): void {
    this.done.set(false);
    this.go(index);
  }

  protected restart(): void {
    this.done.set(false);
    this.seen.set(new Set([0]));
    this.go(0);
  }

  private go(index: number): void {
    this.stop();
    this.resumed.set(false);
    this.index.set(index);
    this.seen.update((s) => new Set(s).add(index));
    this.quiz.saveLessonPosition(this.theme(), index);
    this.scrollTop();
    afterNextRender(
      () => {
        this.heading()?.nativeElement.focus({ preventScroll: true });
        if (this.listening) this.play();
      },
      { injector: this.injector },
    );
  }

  private play(): void {
    const card = this.card();
    if (!card) return;
    this.stop();
    if (card.audio) {
      const audio = new Audio(card.audio);
      audio.onended = () => this.ended(audio);
      audio.onerror = () => this.current === audio && this.playing.set(false);
      this.audio = audio;
      this.current = audio;
      this.playing.set(true);
      audio.play().catch(() => this.playing.set(false));
      return;
    }
    if (!this.canSpeak() || this.lang() === 'wo') return;
    const utterance = new SpeechSynthesisUtterance([card.title, card.text].filter(Boolean).join(' ... '));
    utterance.lang = this.isAr() ? 'ar-SA' : 'fr-FR';
    utterance.rate = 0.9;
    utterance.onend = () => this.ended(utterance);
    utterance.onerror = () => this.current === utterance && this.playing.set(false);
    speechSynthesis.cancel();
    this.current = utterance;
    speechSynthesis.speak(utterance);
    this.playing.set(true);
  }

  /** Fin de la carte : en écoute continue, la suivante après un court silence */
  private ended(source: object): void {
    if (source !== this.current) return;
    this.current = null;
    this.playing.set(false);
    if (!this.listening) return;
    clearTimeout(this.nextTimer);
    this.nextTimer = setTimeout(() => {
      if (this.listening) this.next();
    }, 1200);
  }

  private stop(): void {
    clearTimeout(this.nextTimer);
    this.current = null;
    this.audio?.pause();
    this.audio = null;
    if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
    this.playing.set(false);
  }

  private scrollTop(): void {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
