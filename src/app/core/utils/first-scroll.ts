import { ViewportScroller } from '@angular/common';
import { inject } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

/**
 * Au premier affichage, Angular remonte la page en haut une fois tout chargé. Sur un réseau lent,
 * la personne lit déjà plus bas : on ne bouge rien tant qu'elle n'a pas changé de page.
 */
export function keepFirstScroll(): void {
  const scroller = inject(ViewportScroller);
  const move = scroller.scrollToPosition.bind(scroller);
  let moved = false;
  inject(Router).events.subscribe((e) => {
    if (e instanceof NavigationStart && e.id > 1) moved = true;
  });
  scroller.scrollToPosition = (...args) => {
    if (moved) move(...args);
  };
}
