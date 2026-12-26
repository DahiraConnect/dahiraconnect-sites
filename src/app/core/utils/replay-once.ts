import { DOCUMENT, inject } from '@angular/core';

/** File d'attente des touchers faits pendant le chargement (Angular, `withEventReplay`). */
type Waiting = Record<string, { q?: { event: Event }[] } | undefined>;

/**
 * Pendant le chargement, Angular garde les touchers pour les refaire à la fin. Mais si le bouton
 * marche déjà, il répond tout de suite PUIS une seconde fois : « Écouter » s'éteint, « Suivant »
 * saute une carte. Un toucher déjà servi est donc retiré de la file.
 */
export function replayOnce(): void {
  const window = inject(DOCUMENT).defaultView as (Window & { _ejsas?: Waiting }) | null;
  if (!window?._ejsas) return;
  const served = (event: Event) => {
    // `__jsaction_fns` : posé par Angular sur les éléments dont les actions sont branchées
    const ready = event
      .composedPath()
      .some((el) => (el as { __jsaction_fns?: Map<string, unknown> }).__jsaction_fns?.has(event.type));
    if (!ready) return;
    setTimeout(() => {
      for (const app of Object.values(window._ejsas ?? {})) {
        const i = app?.q?.findIndex((info) => info.event === event) ?? -1;
        if (i >= 0) app!.q!.splice(i, 1);
      }
    });
  };
  for (const type of ['click', 'input', 'change', 'submit', 'keydown']) window.addEventListener(type, served, true);
}
