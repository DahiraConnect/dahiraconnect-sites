import { NgTemplateOutlet } from '@angular/common';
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
import { RouterLink } from '@angular/router';
import { LessonCard, QuizTheme } from '../../../core/models';
import { tasbihSteps } from '../../../core/utils/lesson';

/** Le fil : un grand arc de cercle qui monte vers la droite (px, depuis le milieu du dessin) */
const RADIUS = 420;
const TILT = (-123 * Math.PI) / 180;
const CORD = { x: -RADIUS * Math.cos(TILT), y: -RADIUS * Math.sin(TILT), r: RADIUS };
/** Pas entre deux perles, demi-espace libre au milieu, perles montrées de chaque côté */
const BEAD = 50;
const GAP = 58;
const AROUND = 7;

/** Les 7 barres d'un chiffre de compteur, puis les barres allumées pour chaque chiffre */
const BARS = {
  a: 'M1.6 1H10.4L8.2 3.2H3.8Z',
  b: 'M11 1.6V9.5L8.8 8.3V3.8Z',
  c: 'M11 10.5V18.4L8.8 16.2V11.7Z',
  d: 'M1.6 19H10.4L8.2 16.8H3.8Z',
  e: 'M1 10.5V18.4L3.2 16.2V11.7Z',
  f: 'M1 1.6V9.5L3.2 8.3V3.8Z',
  g: 'M1.7 10L3.4 8.9H8.6L10.3 10L8.6 11.1H3.4Z',
};
const LIT = [
  'abcdef',
  'bc',
  'abdeg',
  'abcdg',
  'bcfg',
  'acdfg',
  'acdefg',
  'abc',
  'abcdefg',
  'abcdfg',
];
const DIGITS = LIT.map((bars) => [...bars].map((b) => BARS[b as keyof typeof BARS]).join(''));

/** Les trois modèles au choix ; le choix vaut pour toutes les récitations */
type Model = 'perles' | 'rond' | 'compteur';
const MODELS: { id: Model; name: string }[] = [
  { id: 'perles', name: 'Perles' },
  { id: 'rond', name: 'Rond' },
  { id: 'compteur', name: 'Compteur' },
];
const MODEL_KEY = 'dc-chapelet-modele';
const SOUND_KEY = 'dc-chapelet-son';

/**
 * Le chapelet : plein écran, un seul grand bouton à toucher.
 * Il compte, vibre à la fin, puis passe à la suite. Le compte est gardé jusqu'au soir.
 */
@Component({
  selector: 'app-chapelet',
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './chapelet.html',
  styleUrl: './chapelet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chapelet {
  readonly cards = input.required<LessonCard[]>();
  readonly theme = input.required<string>();
  /** Prière à dire après */
  readonly closing = input<QuizTheme>();
  readonly closed = output<void>();

  protected readonly models = MODELS;
  protected readonly model = signal<Model>('perles');
  protected readonly sound = signal(true);
  /** L'écran du choix, avec « Changer » : on commence avec les perles, sans question */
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
  /** Le compte en pour cent, pour l'anneau */
  protected readonly turn = computed(() => {
    const total = this.step()?.count;
    return total ? Math.min(1, this.count() / total) * 100 : 0;
  });

  protected readonly cord = CORD;
  protected readonly unlit = DIGITS[8];
  /** Le compte, chiffre par chiffre */
  protected readonly digits = computed(() => [...String(this.count())].map((d) => DIGITS[+d]));
  /** L'étape n'a rien à compter, ou le compte est fait : le bouton passe à la suite */
  protected readonly ready = computed(() => this.full() || this.step()?.count === 1);
  /** Les perles visibles autour du doigt : dites en bas, à dire en haut */
  protected readonly beads = computed(() => {
    const said = this.count();
    const total = this.step()?.count ?? Infinity;
    const beads = [];
    for (let i = Math.max(0, said - AROUND); i < Math.min(total, said + AROUND); i++) {
      const along = i < said ? (i - said + 1) * BEAD - GAP : (i - said) * BEAD + GAP;
      const angle = TILT + along / RADIUS;
      const x = CORD.x + RADIUS * Math.cos(angle);
      const y = CORD.y + RADIUS * Math.sin(angle);
      beads.push({ id: `${this.index()}-${i}`, move: `translate(${x}px, ${y}px)` });
    }
    return beads;
  });

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly text = viewChild<ElementRef<HTMLElement>>('text');
  private fullAt = 0;
  private audio?: AudioContext;
  private lock?: { release(): Promise<void> };

  constructor() {
    afterNextRender(() => {
      this.restoreModel();
      this.restore();
      this.dialog().nativeElement.showModal();
      this.keepAwake();
    });
    inject(DestroyRef).onDestroy(() => {
      this.lock?.release().catch(() => undefined);
      this.audio?.close().catch(() => undefined);
    });
  }

  protected digit = (n: number) => DIGITS[n];

  protected choose(model: Model): void {
    this.model.set(model);
    this.choosing.set(false);
    try {
      localStorage.setItem(MODEL_KEY, model);
    } catch {
      // Stockage bloqué : les perles reviendront la prochaine fois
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
    if (this.full()) this.signalEnd();
    else this.vibrate(25);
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
      this.sound.set(localStorage.getItem(SOUND_KEY) !== 'non');
    } catch {
      // Rien à reprendre
    }
    const model = MODELS.find((m) => m.id === saved);
    if (model) this.model.set(model.id);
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

  /** Son et vibration, ou silence complet (à la mosquée) */
  protected toggleSound(): void {
    this.sound.update((on) => !on);
    try {
      localStorage.setItem(SOUND_KEY, this.sound() ? 'oui' : 'non');
    } catch {
      // Stockage bloqué : le réglage vaut pour cette fois
    }
    if (this.sound()) this.signalEnd();
  }

  /** Le compte est atteint : on le sent et on l'entend, sans regarder l'écran */
  private signalEnd(): void {
    this.vibrate([250, 120, 250, 120, 400]);
    this.chime();
  }

  private vibrate(pattern: number | number[]): void {
    if (this.sound()) navigator.vibrate?.(pattern);
  }

  /** Deux notes douces. L'iPhone ne laisse pas un site faire vibrer : le son le remplace */
  private chime(): void {
    if (!this.sound() || typeof AudioContext === 'undefined') return;
    this.audio ??= new AudioContext();
    const audio = this.audio;
    audio.resume().catch(() => undefined);
    [660, 880].forEach((note, i) => {
      const start = audio.currentTime + i * 0.22;
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = note;
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(0.35, start + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
      tone.connect(volume).connect(audio.destination);
      tone.start(start);
      tone.stop(start + 1);
    });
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
