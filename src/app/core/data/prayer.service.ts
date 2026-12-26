import { DestroyRef, Injectable, afterNextRender, computed, inject, signal } from '@angular/core';
import { TenantService } from '../tenant/tenant.service';
import { CITIES, City, cityFor, nextPrayer } from '../utils/prayer-times';

const CITY_KEY = 'ville-priere';

/** Ville choisie et prochaine prière, communes à l'accueil et à la page « Heures de prière ». */
@Injectable({ providedIn: 'root' })
export class PrayerService {
  private readonly dahira = inject(TenantService).dahira;

  readonly city = signal<City>(
    cityFor((this.dahira() as { city?: string }).city, this.dahira().contact.address, this.dahira().foundedPlace),
  );
  /** Vide pendant le rendu au build : une heure figée serait fausse. */
  readonly now = signal<Date | null>(null);
  readonly next = computed(() => {
    const now = this.now();
    return now ? nextPrayer(now, this.city()) : null;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      try {
        const saved = CITIES.find((c) => c.id === localStorage.getItem(CITY_KEY));
        if (saved) this.city.set(saved);
      } catch {
        // Stockage bloqué : la ville du dahira reste choisie.
      }
      const tick = () => this.now.set(new Date());
      tick();
      const timer = setInterval(tick, 15_000);
      // Téléphone rallumé : l'heure est juste tout de suite.
      document.addEventListener('visibilitychange', tick);
      destroyRef.onDestroy(() => {
        clearInterval(timer);
        document.removeEventListener('visibilitychange', tick);
      });
    });
  }

  choose(id: string): void {
    const city = CITIES.find((c) => c.id === id);
    if (!city) return;
    this.city.set(city);
    try {
      localStorage.setItem(CITY_KEY, id);
    } catch {
      // Choix gardé pour cette visite seulement.
    }
  }
}
