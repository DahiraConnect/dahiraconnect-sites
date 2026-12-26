import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PrayerService } from '../../../core/data/prayer.service';
import { fmtMinutes, fmtWait } from '../../../core/utils/prayer-times';
import { PrayerSky } from './prayer-sky';

/** La prochaine prière, en très grand : une image, un nom, une heure. */
@Component({
  selector: 'app-next-prayer',
  imports: [PrayerSky],
  template: `
    @if (next(); as n) {
      <span class="sky"><app-prayer-sky [prayer]="n.prayer.id" /></span>
      <span class="body">
        <span class="name">{{ n.prayer.wolof }}</span>
        <time class="time" [attr.datetime]="fmtMinutes(n.prayer.minutes)">{{ fmtMinutes(n.prayer.minutes) }}</time>
        <span class="wait">{{ wait() }}</span>
      </span>
    }
  `,
  styleUrl: './next-prayer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NextPrayer {
  protected readonly next = inject(PrayerService).next;
  protected readonly fmtMinutes = fmtMinutes;
  protected readonly wait = computed(() => {
    const n = this.next();
    return n ? fmtWait(n.wait) : '';
  });
}
