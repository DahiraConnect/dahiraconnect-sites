import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { PrayerId } from '../../../core/utils/prayer-times';

/** Le ciel à l'heure de la prière : se reconnaît sans lire. */
@Component({
  selector: 'app-prayer-sky',
  template: `
    <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      @switch (prayer()) {
        @case ('fajr') {
          <path class="moon" d="M58 14a24 24 0 1 0 20 36A20 20 0 0 1 58 14Z" />
          <circle class="star" cx="24" cy="26" r="3" />
          <circle class="star" cx="34" cy="48" r="2.5" />
          <path class="line" d="M10 80h76" />
        }
        @case ('sobh') {
          <path class="sun" d="M28 70a20 20 0 0 1 40 0Z" />
          <path class="ray" d="M48 40V28M27 49l-8-8M69 49l8-8" />
          <path class="line" d="M10 80h76" />
        }
        @case ('dhuhr') {
          <circle class="sun" cx="48" cy="48" r="18" />
          <path
            class="ray"
            d="M48 20V8M48 88V76M20 48H8M88 48H76M28 28l-8-8M76 76l-8-8M28 68l-8 8M76 20l-8 8"
          />
        }
        @case ('asr') {
          <circle class="sun" cx="58" cy="44" r="16" />
          <path class="ray" d="M58 18V9M84 44h9M39 25l-6-6M77 25l6-6M32 44h-9" />
          <path class="line" d="M10 80h76" />
        }
        @case ('maghrib') {
          <path class="sun" d="M24 68a24 24 0 0 1 48 0Z" />
          <path class="line" d="M10 68h76M24 80h48" />
        }
        @case ('isha') {
          <path class="moon" d="M56 14a32 32 0 1 0 28 48A27 27 0 0 1 56 14Z" />
          <circle class="star" cx="72" cy="26" r="3.5" />
          <circle class="star" cx="84" cy="42" r="2.5" />
        }
      }
    </svg>
  `,
  styles: `
    :host,
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    .sun,
    .moon,
    .star {
      fill: currentColor;
    }

    .ray,
    .line {
      fill: none;
      stroke: currentColor;
      stroke-width: 5;
      stroke-linecap: round;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrayerSky {
  readonly prayer = input.required<PrayerId>();
}
