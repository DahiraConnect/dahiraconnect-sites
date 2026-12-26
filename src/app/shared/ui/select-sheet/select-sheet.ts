import { ChangeDetectionStrategy, Component, ElementRef, computed, input, output, viewChild } from '@angular/core';

export interface SelectOption {
  id: string;
  name: string;
  /** Langue du libellé, si ce n'est pas celle de la page */
  lang?: string;
}

let count = 0;

/**
 * La liste de choix du site, à la place du <select> du navigateur. Jusqu'à 3 choix : des boutons
 * côte à côte, un seul toucher. Au-delà : un bouton, puis un panneau avec de grandes lignes à toucher. On peut ajouter un contenu en haut du panneau (« Ma position »).
 */
@Component({
  selector: 'app-select-sheet',
  templateUrl: './select-sheet.html',
  styleUrl: './select-sheet.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-light]': 'light()' },
})
export class SelectSheet {
  /** Titre du panneau : « Votre ville » */
  readonly heading = input.required<string>();
  /** Lu avant la valeur par les lecteurs d'écran : « Ville » */
  readonly label = input.required<string>();
  readonly icon = input.required<string>();
  readonly options = input.required<readonly SelectOption[]>();
  readonly value = input.required<string>();
  /** Bouton clair, sur le fond de la page (sinon : sur le bandeau vert) */
  readonly light = input(false);
  readonly picked = output<string>();
  readonly opened = output<void>();

  protected readonly titleId = `choix-${++count}`;
  protected readonly current = computed(() => this.options().find((o) => o.id === this.value()));
  protected readonly few = computed(() => this.options().length <= 3);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  isOpen(): boolean {
    return !!this.dialog()?.nativeElement.open;
  }

  close(): void {
    this.dialog()?.nativeElement.close();
  }

  protected open(): void {
    // Un toucher rejoué par Angular après le chargement ne doit pas rouvrir (erreur du navigateur)
    if (this.isOpen()) return;
    this.opened.emit();
    this.dialog()?.nativeElement.showModal();
  }

  /** Un clic sur le fond, hors du panneau, ferme. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }

  protected choose(id: string): void {
    this.close();
    if (id !== this.value()) this.picked.emit(id);
  }
}
