import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { PrayerService } from '../../core/data/prayer.service';
import { TenantService } from '../../core/tenant/tenant.service';
import { fmtDate, fmtDayMonth, fmtWeekday } from '../../core/utils/dates';
import {
  CITIES,
  addDays,
  fmtMinutes,
  prayerTimes,
  prayerText,
  senegalDay,
} from '../../core/utils/prayer-times';
import { buildWaShare } from '../../core/utils/whatsapp';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { NextPrayer } from '../../shared/ui/next-prayer/next-prayer';
import { PrayerSky } from '../../shared/ui/next-prayer/prayer-sky';
import { drawPrayerImage } from './prayer-image';

/** La prochaine prière en grand ; toutes les heures et l'image à envoyer, un geste plus loin. */
@Component({
  selector: 'app-prayer-page',
  imports: [DarkHero, NextPrayer, PrayerSky],
  templateUrl: './prayer.page.html',
  styleUrl: './prayer.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PrayerPage {
  private readonly tenant = inject(TenantService);
  private readonly prayer = inject(PrayerService);
  private readonly dahira = this.tenant.dahira;
  protected readonly cities = CITIES;
  protected readonly city = this.prayer.city;
  protected readonly fmtMinutes = fmtMinutes;

  /** Toutes les heures : fermé au départ, pour ne montrer que l'essentiel. */
  protected readonly open = signal(false);
  private readonly offset = signal(0);

  /** Jour au Sénégal ; change seulement à minuit, pas à chaque minute. */
  private readonly today = computed(() => {
    const now = this.prayer.now();
    return now ? senegalDay(now) : null;
  });
  private readonly day = computed(() => {
    const today = this.today();
    return today ? addDays(today, this.offset()) : null;
  });
  private readonly dateLabel = computed(() => {
    const day = this.day();
    return day ? `${fmtWeekday(day)} ${fmtDate(day)}` : '';
  });
  protected readonly dayTitle = computed(() => {
    const day = this.day();
    if (!day || this.offset() === 0) return 'Aujourd’hui';
    if (this.offset() === 1) return 'Demain';
    if (this.offset() === -1) return 'Hier';
    return `${fmtWeekday(day)} ${fmtDayMonth(day)}`;
  });
  protected readonly times = computed(() => {
    const day = this.day();
    return day ? prayerTimes(day, this.city()) : null;
  });
  /** Prochaine prière dans la liste d'aujourd'hui (aucune après la dernière du jour). */
  protected readonly nextId = computed(() => {
    const now = this.prayer.now();
    const next = this.prayer.next();
    if (!now || !next || this.offset()) return null;
    return now.getUTCHours() * 60 + now.getUTCMinutes() + next.wait < 1440 ? next.prayer.id : null;
  });

  /** Affiche prête d'avance : le partage doit suivre le clic sans attente. */
  protected readonly image = signal<{ file: File; url: string } | null>(null);
  protected readonly imageError = signal(false);
  protected readonly message = signal('');

  constructor() {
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

  /** Refermer revient à aujourd'hui : l'image envoyée est toujours celle qu'on voit. */
  protected toggle(): void {
    this.open.update((o) => !o);
    if (!this.open()) this.offset.set(0);
  }

  protected chooseCity(event: Event): void {
    this.prayer.choose((event.target as HTMLSelectElement).value);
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
