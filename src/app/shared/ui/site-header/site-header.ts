import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { EventService } from '../../../core/data/event.service';
import { siteStyle } from '../../../core/tenant/site-style';
import { TenantService } from '../../../core/tenant/tenant.service';
import { fmtDayMonth, fmtWeekday } from '../../../core/utils/dates';

/** Barre de navigation ordinateur (≥ 1024 px). Sur mobile, c'est le dock qui navigue. */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, NgOptimizedImage],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.is-scrolled]': 'scrolled()',
    '[class.is-hidden]': 'hidden() && !menuOpen()',
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
    '(document:click)': 'closeOutside($event)',
    '[attr.data-layout]': 'style()',
  },
})
export class SiteHeader {
  protected readonly dahira = inject(TenantService).dahira;
  protected readonly scrolled = signal(false);
  /** Caché quand on descend, de retour dès qu'on remonte. */
  protected readonly hidden = signal(false);
  private lastY = 0;
  /** Disposition de l'en-tête, liée au thème du site. */
  protected readonly style = computed(() => siteStyle(this.dahira()));
  /** Thème « Événementiel » : bandeau du prochain rendez-vous. */
  protected readonly next = inject(EventService).next;
  /** Thème « Chaleureux » : panneau du menu ouvert. */
  protected readonly menuOpen = signal(false);
  protected readonly fmtDayMonth = fmtDayMonth;
  protected readonly fmtWeekday = fmtWeekday;

  protected readonly links = [
    { path: '/', label: 'Accueil', exact: true },
    { path: '/le-dahira', label: 'Le dahira', exact: false },
    { path: '/agenda', label: 'Agenda', exact: false },
    { path: '/galerie', label: 'Galerie', exact: false },
    { path: '/apprendre', label: 'Apprendre', exact: false },
  ];

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Un clic hors de l'en-tête ferme le panneau du menu. */
  protected closeOutside(event: Event): void {
    if (this.menuOpen() && !this.host.nativeElement.contains(event.target as Node)) {
      this.menuOpen.set(false);
    }
  }

  protected onScroll(): void {
    const y = Math.max(0, window.scrollY);
    this.scrolled.set(y > 24);
    if (y < 120) this.hidden.set(false);
    // Petits mouvements ignorés : le menu ne clignote pas
    else if (Math.abs(y - this.lastY) < 8) return;
    else this.hidden.set(y > this.lastY);
    this.lastY = y;
  }
}
