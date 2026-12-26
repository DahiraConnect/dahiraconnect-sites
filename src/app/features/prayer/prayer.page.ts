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
import { CityPicker } from './city-picker/city-picker';
import { drawPrayerImage } from './prayer-image';

/** La prochaine prière en grand ; toutes les heures et l'image à envoyer, sans rien ouvrir. */
@Component({
  selector: 'app-prayer-page',
  imports: [CityPicker, DarkHero, NextPrayer, PrayerSky],
  templateUrl: './prayer.page.html',
  styleUrl: './prayer.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PrayerPage {
  private readonly tenant = inject(TenantService);
  private readonly prayer = inject(PrayerService);
  private readonly dahira = this.tenant.dahira;
  protected readonly city = this.prayer.city;
  protected readonly fmtMinutes = fmtMinutes;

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

  protected readonly imageError = signal(false);
  protected readonly message = signal('');
  protected readonly busy = signal(false);
  /** Le bouton du haut confirme lui-même : le message du bas est hors de l'écran. */
  protected readonly saved = signal(false);
  private image: Promise<File> | null = null;

  constructor() {
    // Autre jour ou autre ville : l'image d'avant n'est plus la bonne
    effect(() => {
      this.day();
      this.city();
      this.image = null;
      this.imageError.set(false);
      this.message.set('');
      this.saved.set(false);
    });
  }

  /**
   * Dessine l'image au premier contact du doigt, pas au chargement : c'est lourd pour un petit
   * téléphone, et la plupart des gens viennent seulement lire l'heure.
   */
  protected prepare(): Promise<File> | null {
    const day = this.day();
    if (!day) return null;
    const city = this.city();
    this.image ??= drawPrayerImage({
      dahira: this.dahira().name,
      logoUrl: this.dahira().logoUrl,
      city: city.name,
      date: `${fmtWeekday(day)} ${fmtDate(day)}`,
      day: prayerTimes(day, city),
      site: new URL(this.tenant.absoluteUrl('/')).host,
    }).then((blob) => new File([blob], `heures-priere-${city.id}-${day}.png`, { type: 'image/png' }));
    // Une erreur est montrée au clic ; ici, elle ne doit pas rester sans réponse
    this.image.catch(() => undefined);
    return this.image;
  }

  private async ready(): Promise<File | null> {
    this.busy.set(true);
    this.imageError.set(false);
    try {
      return await this.prepare();
    } catch {
      this.image = null; // un nouvel essai reste possible
      this.imageError.set(true);
      return null;
    } finally {
      this.busy.set(false);
    }
  }

  protected move(n: number): void {
    this.offset.update((o) => o + n);
  }

  protected async download(): Promise<void> {
    const file = await this.ready();
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    this.message.set('Image téléchargée.');
    this.saved.set(true);
  }

  protected async share(): Promise<void> {
    const times = this.times();
    if (!times) return;
    const sample = new File([], 'a.png', { type: 'image/png' });
    if (navigator.canShare?.({ files: [sample] })) {
      const file = await this.ready();
      if (!file) return;
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (e) {
        if ((e as DOMException).name === 'AbortError') return;
      }
    }
    // Ordinateur ou navigateur sans partage de fichier : l'image se joint à la main.
    // WhatsApp s'ouvre tout de suite : après une attente, le navigateur bloquerait la fenêtre.
    window.open(
      buildWaShare(
        prayerText(this.dateLabel(), this.city().name, times),
        this.tenant.absoluteUrl('/prieres'),
      ),
      '_blank',
      'noopener',
    );
    await this.download();
    if (!this.imageError()) this.message.set('Image enregistrée. Ajoutez-la sur WhatsApp.');
  }
}
