import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, booleanAttribute, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TenantService } from '../../../core/tenant/tenant.service';

/**
 * Haut de page + motif étoilé + topbar (logo, nom court, « Prières »).
 * Vert sur l'accueil (`green`), crème ailleurs : le vert reste un repère, pas un décor partout.
 * Contenu projeté : surtitre, h1, texte, CTA. Sur l'accueil, la section suivante utilise `m.overlap-sheet`.
 */
@Component({
  selector: 'app-dark-hero',
  imports: [RouterLink, RouterLinkActive, NgOptimizedImage],
  templateUrl: './dark-hero.html',
  styleUrl: './dark-hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.dark-hero--photo]': '!!photo()', '[class.is-light]': '!green()', '[class.dark-hero--star]': 'star()' },
})
export class DarkHero {
  protected readonly dahira = inject(TenantService).dahira;
  readonly green = input(false, { transform: booleanAttribute });
  /** Grande étoile à droite : seulement si la place est libre, jamais sous un texte ou le nom d'Allah. */
  readonly star = input(false, { transform: booleanAttribute });
  /** Photo de fond facultative, sous un voile sombre. */
  readonly photo = input<string | undefined>(undefined);
}
