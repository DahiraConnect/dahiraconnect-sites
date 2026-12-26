import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlbumService } from '../../core/data/album.service';
import { downloadImage } from '../../core/utils/download-image';
import { EventService } from '../../core/data/event.service';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { EventSignup } from './event-signup/event-signup';
import { EventFeature } from './event-feature';
import { Lightbox } from '../../shared/ui/lightbox/lightbox';
import { Reveal } from '../../shared/motion/reveal.directive';

/** Fiche d'un événement (/agenda/:slug). Slug inconnu : redirigé par le résolveur de titre. */
@Component({
  selector: 'app-event-page',
  imports: [RouterLink, NgOptimizedImage, DarkHero, EventFeature, Lightbox, Reveal, EventSignup],
  templateUrl: './event.page.html',
  styleUrl: './event.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class EventPage {
  private readonly events = inject(EventService);
  private readonly albums = inject(AlbumService);

  readonly slug = input.required<string>();

  protected readonly event = computed(() => this.events.bySlug(this.slug()));
  protected readonly images = computed(() => this.event()?.images ?? []);
  protected readonly viewing = signal<number | null>(null);
  protected readonly saveImage = downloadImage;
  /** Album lié, seulement s'il existe vraiment */
  protected readonly album = computed(() => {
    const slug = this.event()?.albumSlug;
    return slug ? this.albums.bySlug(slug) : undefined;
  });

  /** Les premières photos de l'album, montrées sur la fiche ; la visionneuse les a toutes. */
  protected readonly shots = computed(() => (this.album()?.photos ?? []).slice(0, 6));
  protected readonly shot = signal<number | null>(null);

  protected readonly isPast = computed(() => {
    const e = this.event();
    return !!e && this.events.isPast(e);
  });
}
