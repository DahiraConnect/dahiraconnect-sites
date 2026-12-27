import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChildren,
} from '@angular/core';
import { LessonCard, QuizTheme, Recitation } from '../../../core/models';
import { activeLine, isTimed, tasbihSteps } from '../../../core/utils/lesson';
import { Chapelet } from '../chapelet/chapelet';

/**
 * Texte à réciter, pour apprendre par cœur : l'arabe, la lecture en lettres françaises et le sens.
 * La phrase récitée s'allume avec la voix ; toucher une phrase la fait entendre seule.
 */
@Component({
  selector: 'app-recite',
  imports: [Chapelet],
  templateUrl: './recite.html',
  styleUrl: './recite.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Recite {
  readonly cards = input.required<LessonCard[]>();
  readonly recitation = input.required<Recitation>();
  readonly theme = input.required<string>();
  /** Prière à dire après le wird, proposée à la fin du chapelet */
  readonly closing = input<QuizTheme>();
  /** Le texte a été écouté jusqu'au bout */
  readonly finished = output<void>();

  protected readonly canListen = computed(() => !!this.recitation().audio);
  private readonly starts = computed(() => this.cards().map((c) => c.start));
  /** Les phrases sont calées sur la voix : on peut les allumer et les écouter une par une */
  protected readonly timed = computed(() => this.canListen() && isTimed(this.starts()));

  /** Il y a quelque chose à compter : on propose le chapelet */
  private readonly steps = computed(() => tasbihSteps(this.cards()));
  protected readonly toCount = computed(() => this.steps().some((s) => s.count !== 1));
  /** Lazim, Wazifa, Hadara : chaque prière d'un seul bloc, pour lire sans s'arrêter à chaque phrase */
  protected readonly blocks = computed(() => (this.toCount() && !this.timed() ? this.steps() : []));
  protected readonly counting = signal(false);

  protected readonly playing = signal(false);
  protected readonly failed = signal(false);
  protected readonly speeds = [
    { value: 0.5, label: '0,5' },
    { value: 1, label: '1' },
    { value: 1.5, label: '1,5' },
    { value: 2, label: '2' },
  ];
  protected readonly speed = signal(1);
  protected readonly repeat = signal(false);
  protected readonly active = signal(-1);
  /** Avancement dans le texte, de 0 à 1 */
  protected readonly progress = signal(0);

  private voice: HTMLAudioElement | null = null;
  /** Phrase écoutée seule (touchée), sinon null : tout le texte */
  private only: number | null = null;
  private ticker: ReturnType<typeof setInterval> | undefined;

  private readonly zone = inject(NgZone);
  private readonly lines = viewChildren<ElementRef<HTMLElement>>('line');

  constructor() {
    inject(DestroyRef).onDestroy(() => this.close());
    // D'un texte à l'autre, Angular garde ce composant : on repart à neuf
    effect(() => {
      this.theme();
      untracked(() => {
        this.close();
        this.counting.set(false);
        this.active.set(-1);
        this.progress.set(0);
        this.failed.set(false);
      });
    });
  }

  protected openChapelet(): void {
    this.voice?.pause();
    this.counting.set(true);
  }

  private lastTap = -1;

  /**
   * Un toucher fait pendant le chargement est traité tout de suite, puis rejoué par Angular
   * (withEventReplay) : sans ce filtre, « Écouter » se mettrait aussitôt en pause.
   */
  protected fresh(event: Event): boolean {
    const replayed = event.timeStamp === this.lastTap;
    this.lastTap = event.timeStamp;
    return !replayed;
  }

  /** Écouter tout le texte, ou mettre en pause */
  protected toggle(): void {
    if (this.playing()) return this.voice?.pause();
    const resume = this.only === null && this.active() >= 0;
    this.only = null;
    this.play(resume ? undefined : this.starts()[0]);
  }

  /** Écouter une seule phrase */
  protected playLine(index: number): void {
    if (!this.timed()) return;
    this.only = index;
    this.show(index);
    this.play(this.starts()[index]);
  }

  protected setSpeed(speed: number): void {
    this.speed.set(speed);
    if (this.voice) this.voice.playbackRate = speed;
  }

  private play(from?: number): void {
    this.failed.set(false);
    this.voice ??= this.open();
    this.voice.playbackRate = this.speed();
    if (from !== undefined) this.voice.currentTime = from;
    this.voice.play().catch((e: Error) => {
      // Pause touchée pendant le chargement : ce n'est pas une panne
      if (e.name !== 'AbortError') this.fail();
    });
  }

  private open(): HTMLAudioElement {
    const audio = new Audio(this.recitation().audio);
    audio.onplaying = () => this.follow(true);
    audio.onpause = () => this.follow(false);
    audio.onended = () => this.end();
    audio.onerror = () => this.fail();
    return audio;
  }

  /** Suit la voix tant qu'elle parle */
  private follow(on: boolean): void {
    this.playing.set(on);
    clearInterval(this.ticker);
    // Hors d'Angular : un minuteur qui tourne lui ferait croire que la page charge encore,
    // et il rejouerait à la fin de la lecture un toucher fait pendant le chargement
    if (on) {
      this.ticker = this.zone.runOutsideAngular(() => setInterval(() => this.tick(), 100));
    }
  }

  private tick(): void {
    const time = this.voice!.currentTime;
    const starts = this.starts();
    const from = starts[0] ?? 0;
    const to = this.recitation().end ?? this.voice!.duration;
    this.progress.set(to > from ? Math.min(1, Math.max(0, (time - from) / (to - from))) : 0);
    if (!this.timed()) return;
    const stop =
      this.only === null ? this.recitation().end : (starts[this.only + 1] ?? this.recitation().end);
    if (stop !== undefined && time >= stop) {
      this.end();
      return;
    }
    if (this.only === null) this.show(activeLine(starts, time));
  }

  private show(index: number): void {
    if (index === this.active()) return;
    this.active.set(index);
    if (index < 0) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.lines()[index]?.nativeElement.scrollIntoView({
      block: 'center',
      behavior: calm ? 'auto' : 'smooth',
    });
  }

  /** Fin du texte, ou de la phrase écoutée seule */
  private end(): void {
    if (this.only === null) this.finished.emit();
    if (this.repeat()) return this.play(this.starts()[this.only ?? 0] ?? 0);
    this.voice!.pause();
    this.follow(false);
    // Phrase seule : elle reste allumée, prête à être touchée encore
    if (this.only !== null) return;
    this.active.set(-1);
    this.progress.set(0);
  }

  private fail(): void {
    this.close();
    this.failed.set(true);
  }

  private close(): void {
    this.follow(false);
    if (this.voice) {
      this.voice.onplaying = this.voice.onpause = this.voice.onended = this.voice.onerror = null;
      this.voice.pause();
    }
    this.voice = null;
  }
}
