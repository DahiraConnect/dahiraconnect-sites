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
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
    '(document:click)': 'closeOutside($event)',
    '[attr.data-layout]': 'style()',
  },
})
export class SiteHeader {
  protected readonly dahira = inject(TenantService).dahira;
  protected readonly scrolled = signal(false);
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
    const scrolled = window.scrollY > 24;
    if (scrolled !== this.scrolled()) this.scrolled.set(scrolled);
  }
}
