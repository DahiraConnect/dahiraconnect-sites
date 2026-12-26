import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import { PrayerService } from '../../../core/data/prayer.service';
import { CITIES, nearestCity } from '../../../core/utils/prayer-times';
import { SelectSheet } from '../../../shared/ui/select-sheet/select-sheet';

/** Choix de la ville : « Ma position » d'abord, puis la liste. */
@Component({
  selector: 'app-city-picker',
  imports: [SelectSheet],
  templateUrl: './city-picker.html',
  styleUrl: './city-picker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CityPicker {
  private readonly prayer = inject(PrayerService);
  private readonly sheet = viewChild.required(SelectSheet);

  protected readonly cities = CITIES;
  protected readonly city = this.prayer.city;
  protected readonly locating = signal(false);
  protected readonly error = signal('');

  protected choose(id: string): void {
    this.prayer.choose(id);
  }

  /** La position reste dans le téléphone : elle sert seulement à trouver la ville la plus proche. */
  protected locate(): void {
    if (this.locating()) return;
    this.error.set('');
    if (!('geolocation' in navigator)) {
      this.error.set('Ce téléphone ne donne pas sa position. Choisissez votre ville.');
      return;
    }
    this.locating.set(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.locating.set(false);
        // Panneau fermé pendant la recherche : la personne a changé d'avis.
        if (!this.sheet().isOpen()) return;
        const city = nearestCity(coords.latitude, coords.longitude);
        if (city) {
          this.choose(city.id);
          this.sheet().close();
        } else this.error.set('Vous semblez être hors du Sénégal. Choisissez une ville.');
      },
      (e) => {
        this.locating.set(false);
        this.error.set(
          e.code === e.PERMISSION_DENIED
            ? 'La position est bloquée sur ce téléphone. Choisissez votre ville.'
            : 'Position introuvable. Réessayez, ou choisissez votre ville.',
        );
      },
      { enableHighAccuracy: false, timeout: 12_000, maximumAge: 0 },
    );
  }
}
