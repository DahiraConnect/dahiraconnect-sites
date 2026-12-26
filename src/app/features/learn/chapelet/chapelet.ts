import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { LessonCard } from '../../../core/models';
import { tasbihSteps } from '../../../core/utils/lesson';

/** Taille d'une perle, demi-espace libre au milieu, creux du fil (px), perles montrées de chaque côté */
const BEAD = 36;
const GAP = 46;
const SAG = 34;
const AROUND = 8;
/** Demi-largeur du fil, comme dans le dessin du fil (chapelet.html) */
const HALF = 280;

/** Les trois modèles au choix ; le choix vaut pour toutes les récitations */
type Model = 'perles' | 'rond' | 'compteur';
const MODELS: { id: Model; name: string }[] = [
  { id: 'perles', name: 'Perles' },
  { id: 'rond', name: 'Rond' },
  { id: 'compteur', name: 'Compteur' },
];
const MODEL_KEY = 'dc-chapelet-modele';

/**
 * Le chapelet : plein écran, un seul grand bouton à toucher.
 * Il compte, vibre à la fin, puis passe à la suite. Le compte est gardé jusqu'au soir.
 */
@Component({
  selector: 'app-chapelet',
  templateUrl: './chapelet.html',
  styleUrl: './chapelet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chapelet {
  readonly cards = input.required<LessonCard[]>();
  readonly theme = input.required<string>();
  readonly closed = output<void>();

  protected readonly models = MODELS;
  protected readonly model = signal<Model>('perles');
  /** L'écran du choix : à la première ouverture, puis avec « Changer » */
  protected readonly choosing = signal(false);

  protected readonly steps = computed(() => tasbihSteps(this.cards()));
  protected readonly index = signal(0);
  protected readonly count = signal(0);
  protected readonly step = computed(() => this.steps()[this.index()]);
  /** Quelques mots seulement : on les écrit en très grand */
  protected readonly short = computed(() => {
    const cards = this.step()?.cards ?? [];
    return cards.length === 1 && cards[0].title.length < 24;
  });
  /** Toutes les étapes sont dites */
  protected readonly finished = computed(() => this.index() >= this.steps().length);
  /** Le compte de l'étape est atteint */
  protected readonly full = computed(() => {
    const total = this.step()?.count;
    return !!total && this.count() >= total;
  });
  protected readonly turn = computed(() => {
    const total = this.step()?.count;
    return total ? Math.min(1, this.count() / total) * 360 : 0;
  });

  /** Les perles visibles autour du doigt : dites à gauche, à dire à droite */
  protected readonly beads = computed(() => {
    const said = this.count();
    const total = this.step()?.count ?? Infinity;
    const beads = [];
    for (let i = Math.max(0, said - AROUND); i < Math.min(total, said + AROUND); i++) {
      const x = i < said ? (i - said + 1) * BEAD - GAP : (i - said) * BEAD + GAP;
      // Le fil pend un peu : plus bas au milieu
      beads.push({
        id: `${this.index()}-${i}`,
        said: i < said,
        move: `translate(${x}px, ${SAG * (1 - (x / HALF) ** 2)}px)`,
      });
    }
    return beads;
  });

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly text = viewChild<ElementRef<HTMLElement>>('text');
  private fullAt = 0;
  private lock?: { release(): Promise<void> };

  constructor() {
    afterNextRender(() => {
      this.restoreModel();
      this.restore();
      this.dialog().nativeElement.showModal();
      this.keepAwake();
    });
    inject(DestroyRef).onDestroy(() => this.lock?.release().catch(() => undefined));
  }

  protected choose(model: Model): void {
    this.model.set(model);
    this.choosing.set(false);
    try {
      localStorage.setItem(MODEL_KEY, model);
    } catch {
      // Stockage bloqué : on redemandera la prochaine fois
    }
  }

  /** Le grand bouton : compter, ou passer à la suite */
  protected tap(): void {
    const total = this.step().count;
    if (total === 1) return this.next();
    if (this.full()) {
      // On compte vite, les yeux fermés : un toucher de trop ne doit pas sauter l'étape suivante
      if (Date.now() - this.fullAt > 900) this.next();
      return;
    }
    this.count.update((n) => n + 1);
    if (this.full()) this.fullAt = Date.now();
    this.vibrate(this.full() ? [120, 80, 120] : 15);
    this.save();
  }

  protected undo(): void {
    this.count.update((n) => Math.max(0, n - 1));
    this.save();
  }

  protected next(): void {
    this.go(this.index() + 1);
  }

  protected previous(): void {
    this.go(this.index() - 1);
  }

  protected restart(): void {
    this.go(0);
  }

  private go(index: number): void {
    this.index.set(index);
    this.count.set(0);
    this.text()?.nativeElement.scrollTo(0, 0);
    this.save();
  }

  private key = () => `dc-chapelet-${this.theme()}`;

  private save(): void {
    try {
      if (this.finished()) localStorage.removeItem(this.key());
      else
        localStorage.setItem(
          this.key(),
          JSON.stringify([this.today(), this.index(), this.count()]),
        );
    } catch {
      // Stockage bloqué : le chapelet marche quand même
    }
  }

  private restoreModel(): void {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(MODEL_KEY);
    } catch {
      // Rien à reprendre
    }
    const model = MODELS.find((m) => m.id === saved);
    if (model) this.model.set(model.id);
    else this.choosing.set(true);
  }

  private restore(): void {
    try {
      const [day, index, count] = JSON.parse(localStorage.getItem(this.key()) ?? '[]');
      if (day !== this.today() || !this.steps()[index]) return;
      this.index.set(index);
      this.count.set(count);
    } catch {
      // Rien à reprendre
    }
  }

  private today = () => new Date().toDateString();

  private vibrate(pattern: number | number[]): void {
    navigator.vibrate?.(pattern);
  }

  /** L'écran ne s'éteint pas pendant qu'on récite (si le téléphone le permet) */
  private keepAwake(): void {
    const wake = (
      navigator as unknown as {
        wakeLock?: { request(type: 'screen'): Promise<{ release(): Promise<void> }> };
      }
    ).wakeLock;
    wake
      ?.request('screen')
      .then((lock) => (this.lock = lock))
      .catch(() => undefined);
  }
}
