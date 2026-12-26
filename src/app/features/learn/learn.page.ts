import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { SelectSheet } from '../../shared/ui/select-sheet/select-sheet';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuizService } from '../../core/data/quiz.service';
import { LessonLang, hasLesson } from '../../core/models';
import { lessonLangs } from '../../core/utils/lesson';
import { nextStep } from '../../core/utils/learn-path';
import { plural } from '../../core/utils/plural';
import { ThemeGroup, themeGroups } from '../../core/utils/theme-groups';
import { Reveal } from '../../shared/motion/reveal.directive';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { Shortcuts } from '../../shared/ui/shortcuts/shortcuts';
import { langOptions } from './lesson-i18n';
import { ThemeCard } from './theme-card/theme-card';

/** Confirmation après le choix, dans la langue choisie */
const LANG_NOTES: Record<LessonLang, string> = {
  fr: 'Leçons en français.',
  ar: 'الدروس بالعربية.',
  wo: 'Leçons en wolof.',
};

/**
 * Rubrique « Apprendre » : on choisit un groupe (pureté, prière…), puis une leçon à écouter et à jouer,
 * avec une liste pour la langue des leçons et des quiz (gardée sur le téléphone).
 */
@Component({
  selector: 'app-learn-page',
  imports: [SelectSheet, DarkHero, Reveal, RouterLink, Shortcuts, ThemeCard],
  templateUrl: './learn.page.html',
  styleUrl: './learn.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class LearnPage {
  private readonly quizService = inject(QuizService);
  protected readonly quiz = this.quizService.quiz;
  private readonly themes = this.quizService.themes;

  protected readonly plural = plural;
  /** Les groupes (« Set · La pureté »…) ; inutiles s'il n'y en a qu'un */
  protected readonly groups = computed(() => themeGroups(this.themes()));
  private readonly slug = signal('');
  protected readonly group = computed(() => this.groups().find((g) => g.slug === this.slug()));
  /** Leçons à montrer ; aucune tant qu'on doit choisir un groupe */
  protected readonly shown = computed(() =>
    this.groups().length > 1 ? (this.group()?.themes ?? []) : this.themes(),
  );
  /** Leçons déjà écoutées, lues dans le navigateur seulement */
  private readonly listened = signal<ReadonlySet<string>>(new Set());
  protected readonly doneIn = (g: ThemeGroup) => g.themes.filter((t) => this.listened().has(t.id)).length;

  protected readonly themeCount = computed(() => this.themes().length);
  /** La suite, en un toucher. Avant de lire le téléphone : la première leçon */
  protected readonly step = signal(nextStep(this.themes(), () => ({ heard: false, position: 0, played: false })));

  /** Langue des leçons et des quiz (français tant qu'on n'a rien choisi) */
  protected readonly language = signal<LessonLang>('fr');
  /** Langues proposées : français et arabe ; wolof dès qu'une leçon a ses enregistrements */
  protected readonly offered = computed<LessonLang[]>(() => {
    const wolof = this.themes().some((t) => hasLesson(t) && lessonLangs(t.lesson!).includes('wo'));
    return wolof ? ['fr', 'ar', 'wo'] : ['fr', 'ar'];
  });
  protected readonly options = computed(() => langOptions(this.offered()));
  /** Message de confirmation, affiché seulement après un changement de langue */
  protected readonly note = signal('');
  protected readonly noteLang = computed(() => (this.note() ? (this.language() === 'ar' ? 'ar' : 'fr') : null));

  constructor() {
    const params = inject(ActivatedRoute).queryParamMap;
    const destroyRef = inject(DestroyRef);
    // Après le premier affichage : la page préparée d'avance ne connaît ni le groupe, ni le téléphone
    afterNextRender(() => {
      this.language.set(this.quizService.preferredLessonLang());
      this.listened.set(new Set(this.themes().flatMap((t) => (this.quizService.lessonDone(t.id) ? [t.id] : []))));
      this.step.set(this.quizService.nextStep());
      params.pipe(takeUntilDestroyed(destroyRef)).subscribe((p) => {
        this.slug.set(p.get('groupe') ?? '');
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });
  }

  protected choose(lang: LessonLang): void {
    this.quizService.setLanguage(lang);
    this.language.set(lang);
    this.note.set(LANG_NOTES[lang]);
  }
}
