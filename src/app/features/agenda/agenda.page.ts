import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlbumService } from '../../core/data/album.service';
import { EventService } from '../../core/data/event.service';
import { monthKey } from '../../core/utils/dates';
import { AlbumCard } from '../../shared/ui/album-card/album-card';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { Timeline } from '../../shared/ui/timeline/timeline';
import { EventFeature } from './event-feature';
import { Shortcuts } from '../../shared/ui/shortcuts/shortcuts';
import { NotifyOptin } from '../../shared/ui/notify-optin/notify-optin';
import { Reveal } from '../../shared/motion/reveal.directive';
import type { Album } from '../../core/models';

const monthChip = (iso: string, withYear: boolean) => {
  const f = new Intl.DateTimeFormat('fr-FR', {
    month: 'short',
    ...(withYear ? { year: 'numeric' } : {}),
    timeZone: 'Africa/Dakar',
  }).format(new Date(iso));
  return f.charAt(0).toUpperCase() + f.slice(1);
};

@Component({
  selector: 'app-agenda-page',
  imports: [RouterLink, DarkHero, EventFeature, Timeline, AlbumCard, SectionHeading, Reveal, NotifyOptin, Shortcuts],
  templateUrl: './agenda.page.html',
  styleUrl: './agenda.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AgendaPage {
  private readonly events = inject(EventService);
  private readonly albums = inject(AlbumService);

  protected readonly next = this.events.next;
  /** Mois sélectionné ('AAAA-MM') ; null = tous */
  protected readonly month = signal<string | null>(null);

  private readonly later = computed(() => this.events.upcoming().slice(1));

  protected readonly months = computed(() => {
    const seen = new Map<string, string>();
    for (const e of this.events.upcoming()) {
      const key = monthKey(e.startsAt);
      if (!seen.has(key)) seen.set(key, monthChip(e.startsAt, seen.size === 0));
    }
    return [...seen].map(([key, label]) => ({ key, label }));
  });

  protected readonly filtered = computed(() => {
    const m = this.month();
    return m ? this.later().filter((e) => monthKey(e.startsAt) === m) : this.later();
  });

  /** Les derniers rendez-vous passés dont les photos sont en ligne. */
  protected readonly recent = computed(() =>
    this.events
      .past()
      .map((e) => (e.albumSlug ? this.albums.bySlug(e.albumSlug) : undefined))
      .filter((a, i, all): a is Album => !!a && all.indexOf(a) === i)
      .slice(0, 3),
  );

  protected toggle(key: string | null): void {
    this.month.set(this.month() === key ? null : key);
  }
}
