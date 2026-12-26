import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { TenantService } from '../../core/tenant/tenant.service';
import { fmtDate, fmtWeekday } from '../../core/utils/dates';
import {
  CITIES,
  addDays,
  cityFor,
  fmtMinutes,
  prayerTimes,
  prayerText,
  senegalDay,
} from '../../core/utils/prayer-times';
import { buildWaShare } from '../../core/utils/whatsapp';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { IMAGE_HEIGHT, IMAGE_WIDTH, drawPrayerImage } from './prayer-image';

const CITY_KEY = 'ville-priere';

/** Heures de prière du jour, et leur affiche à télécharger ou à partager. */
@Component({
  selector: 'app-prayer-page',
  imports: [DarkHero],
  templateUrl: './prayer.page.html',
  styleUrl: './prayer.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PrayerPage {
  private readonly tenant = inject(TenantService);
  protected readonly dahira = this.tenant.dahira;
  protected readonly cities = CITIES;
  protected readonly imageWidth = IMAGE_WIDTH;
  protected readonly imageHeight = IMAGE_HEIGHT;
  protected readonly fmtMinutes = fmtMinutes;

  protected readonly city = signal(
    cityFor(
      (this.dahira() as { city?: string }).city,
      this.dahira().contact.address,
      this.dahira().foundedPlace,
    ),
  );
  /** Vide pendant le rendu au build : une date figée serait fausse le lendemain. */
  private readonly now = signal<Date | null>(null);
  private readonly offset = signal(0);

  protected readonly day = computed(() => {
    const now = this.now();
    return now ? addDays(senegalDay(now), this.offset()) : null;
  });
  protected readonly dateLabel = computed(() => {
    const day = this.day();
    return day ? `${fmtWeekday(day)} ${fmtDate(day)}` : '';
  });
  protected readonly times = computed(() => {
    const day = this.day();
    return day ? prayerTimes(day, this.city()) : null;
  });
  /** Prochaine prière, aujourd'hui seulement. */
  protected readonly nextId = computed(() => {
    const now = this.now();
    if (!now || this.offset()) return null;
    const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    return this.times()?.prayers.find((p) => p.minutes > minutes)?.id ?? null;
  });
  protected readonly isToday = computed(() => this.offset() === 0);

  /** Affiche prête d'avance : le partage doit suivre le clic sans attente. */
  protected readonly image = signal<{ file: File; url: string } | null>(null);
  protected readonly imageError = signal(false);
  protected readonly message = signal('');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      try {
        const saved = CITIES.find((c) => c.id === localStorage.getItem(CITY_KEY));
        if (saved) this.city.set(saved);
      } catch {
        // Stockage bloqué : la ville du dahira reste choisie.
      }
      this.now.set(new Date());
      const timer = setInterval(() => this.now.set(new Date()), 30_000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });

    effect((onCleanup) => {
      const day = this.day();
      const city = this.city();
      if (!day) return;
      let cancelled = false;
      let url = '';
      onCleanup(() => {
        cancelled = true;
        if (url) URL.revokeObjectURL(url);
      });
      this.image.set(null);
      this.imageError.set(false);
      this.message.set('');
      drawPrayerImage({
        dahira: this.dahira().name,
        logoUrl: this.dahira().logoUrl,
        city: city.name,
        date: `${fmtWeekday(day)} ${fmtDate(day)}`,
        day: prayerTimes(day, city),
        site: new URL(this.tenant.absoluteUrl('/')).host,
      })
        .then((blob) => {
          if (cancelled) return;
          const file = new File([blob], `heures-priere-${city.id}-${day}.png`, { type: 'image/png' });
          url = URL.createObjectURL(blob);
          this.image.set({ file, url });
        })
        .catch(() => {
          if (!cancelled) this.imageError.set(true);
        });
    });
  }

  protected move(n: number): void {
    this.offset.update((o) => o + n);
  }

  protected today(): void {
    this.offset.set(0);
  }

  protected chooseCity(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    const city = CITIES.find((c) => c.id === id);
    if (!city) return;
    this.city.set(city);
    try {
      localStorage.setItem(CITY_KEY, id);
    } catch {
      // Choix gardé pour cette visite seulement.
    }
  }

  protected download(): void {
    const image = this.image();
    if (!image) return;
    const a = document.createElement('a');
    a.href = image.url;
    a.download = image.file.name;
    a.click();
    this.message.set('Image téléchargée.');
  }

  protected async share(): Promise<void> {
    const image = this.image();
    const times = this.times();
    if (!image || !times) return;
    if (navigator.canShare?.({ files: [image.file] })) {
      try {
        await navigator.share({ files: [image.file] });
        return;
      } catch (e) {
        if ((e as DOMException).name === 'AbortError') return;
      }
    }
    // Ordinateur ou navigateur sans partage de fichier : l'image se joint à la main.
    window.open(
      buildWaShare(
        prayerText(this.dateLabel(), this.city().name, times),
        this.tenant.absoluteUrl('/prieres'),
      ),
      '_blank',
      'noopener',
    );
    this.download();
    this.message.set('L’image est téléchargée : ajoutez-la à votre message WhatsApp.');
  }
}
