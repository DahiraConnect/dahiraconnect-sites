import { ChangeDetectionStrategy, Component, RESPONSE_INIT, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { Shortcuts } from '../../shared/ui/shortcuts/shortcuts';

/** Adresse inconnue (ex. lien mal copié dans WhatsApp) : on explique et on propose des chemins. */
@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, DarkHero, Shortcuts],
  templateUrl: './not-found.page.html',
  styleUrl: './not-found.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NotFoundPage {
  constructor() {
    // Rendu serveur : vrai code 404 (moteurs de recherche, aperçus de liens)
    const response = inject(RESPONSE_INIT, { optional: true });
    if (response) response.status = 404;
  }
}
