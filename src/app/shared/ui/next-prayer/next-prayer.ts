import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { PrayerService } from '../../../core/data/prayer.service';
import { fmtMinutes, fmtWait } from '../../../core/utils/prayer-times';
import { PrayerScene } from './prayer-scene';

/** La prochaine prière, en très grand : le ciel du moment, un nom, une heure. */
@Component({
  selector: 'app-next-prayer',
  imports: [PrayerScene],
  template: `
    @if (next(); as n) {
      <span class="scene"><app-prayer-scene [prayer]="n.prayer.id" /></span>
      <span class="body">
        <span class="name">{{ n.prayer.wolof }}</span>
        <time class="time" [attr.datetime]="fmtMinutes(n.prayer.minutes)">{{ fmtMinutes(n.prayer.minutes) }}</time>
        <span class="wait">{{ wait() }}</span>
        @if (more()) {
          <span class="more">{{ more() }}&nbsp;<span aria-hidden="true">→</span></span>
        }
      </span>
    }
  `,
  styleUrl: './next-prayer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-wide]': '!!more()' },
})
export class NextPrayer {
  /** Accueil : invitation à ouvrir la page ; la carte s'étale alors sur ordinateur. */
  readonly more = input('');
  protected readonly next = inject(PrayerService).next;
  protected readonly fmtMinutes = fmtMinutes;
  protected readonly wait = computed(() => {
    const n = this.next();
    return n ? fmtWait(n.wait) : '';
  });
}
