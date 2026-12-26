import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { fmtDay, fmtMonthShort } from '../../../core/utils/dates';
import type { HeroSlide } from '../../../core/tenant/hero-slides';

/**
 * Haut de l'accueil en diapos. La première est dans la page dès le départ ; les autres arrivent
 * une fois la page affichée, pour ne pas la ralentir. Le trait de l'indicateur se remplit, et c'est
 * lui qui fait passer à la suivante. Le défilement s'arrête dès qu'on touche.
 */
@Component({
  selector: 'app-hero-slides',
  imports: [RouterLink],
  templateUrl: './hero-slides.html',
  styleUrl: './hero-slides.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSlides {
  readonly slides = input.required<HeroSlide[]>();
  private readonly position = signal(0);
  /** La diapo qui sort, et le sens : la photo glisse comme une page qu'on pousse. */
  protected readonly leaving = signal(-1);
  protected readonly back = signal(false);
  protected readonly index = computed(() => Math.min(this.position(), this.slides().length - 1));
  protected readonly ready = signal(false);
  protected readonly stopped = signal(false);
  protected readonly hover = signal(false);
  private readonly seen = signal(true);
  /** En attente (souris dessus, ou plus à l'écran) : le trait s'arrête où il est. */
  protected readonly waiting = computed(() => this.hover() || !this.seen());
  protected readonly shown = computed(() => (this.ready() ? this.slides() : this.slides().slice(0, 1)));
  protected readonly fmtDay = fmtDay;
  protected readonly fmtMonth = fmtMonthShort;
  private startX: number | null = null;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.stopped.set(true);
      const wake = setTimeout(() => this.ready.set(true), 1200);
      const watch = new IntersectionObserver(([e]) => this.seen.set(e.isIntersecting), { threshold: 0.3 });
      watch.observe(host);
      destroyRef.onDestroy(() => {
        clearTimeout(wake);
        watch.disconnect();
      });
    });
  }

  /** Un geste de la personne : elle garde la main. */
  protected go(step: number): void {
    this.stopped.set(true);
    this.move(step);
  }

  /** Le trait est plein : diapo suivante. */
  protected next(): void {
    if (!this.stopped()) this.move(1);
  }

  protected enter(event: PointerEvent): void {
    // Au doigt, « entrer » ne finit jamais : seule la souris met en attente
    if (event.pointerType === 'mouse') this.hover.set(true);
  }

  protected toggle(): void {
    this.hover.set(false);
    this.stopped.update((s) => !s);
  }

  protected focus(event: FocusEvent): void {
    if ((event.target as HTMLElement).matches(':focus-visible')) this.stopped.set(true);
  }

  protected down(event: PointerEvent): void {
    this.startX = event.clientX;
  }

  protected up(event: PointerEvent): void {
    if (this.startX === null) return;
    const dx = event.clientX - this.startX;
    this.startX = null;
    if (Math.abs(dx) > 45 && this.ready()) this.go(dx < 0 ? 1 : -1);
  }

  private move(step: number): void {
    const count = this.slides().length;
    if (count < 2) return;
    this.leaving.set(this.index());
    this.back.set(step < 0);
    this.position.set((this.index() + step + count) % count);
  }
}
