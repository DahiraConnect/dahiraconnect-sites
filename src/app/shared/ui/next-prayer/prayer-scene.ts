import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { PrayerId } from '../../../core/utils/prayer-times';
import { MOSQUE_PATH } from './mosque';

interface Sky {
  top: string;
  bottom: string;
  mosque: string;
  /** Soleil : centre et rayon ; absent : lune et étoiles */
  sun?: { x: number; y: number; r: number; color: string };
}

/** Couleurs du ciel réel, les mêmes pour tous les dahiras : on reconnaît le moment sans lire. */
const SKIES: Record<PrayerId, Sky> = {
  fajr: { top: '#16213f', bottom: '#6a6699', mosque: '#0d1530' },
  sobh: { top: '#5b82b5', bottom: '#f8cf9f', mosque: '#33496d', sun: { x: 320, y: 300, r: 74, color: '#fff0c9' } },
  dhuhr: { top: '#4a9bd3', bottom: '#d6eef9', mosque: '#33617f', sun: { x: 320, y: 88, r: 40, color: '#fff3c4' } },
  asr: { top: '#6fafd6', bottom: '#fce6b8', mosque: '#5b6a62', sun: { x: 500, y: 128, r: 42, color: '#ffe9a3' } },
  maghrib: { top: '#5a3868', bottom: '#f59a58', mosque: '#2c1b38', sun: { x: 320, y: 262, r: 84, color: '#ffd08a' } },
  isha: { top: '#0b1230', bottom: '#34407a', mosque: '#060a1d' },
};

/** Le ciel au-dessus de la mosquée, à l'heure de la prière. */
@Component({
  selector: 'app-prayer-scene',
  template: `
    @let s = sky();
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient [attr.id]="'ciel-' + prayer()" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" [attr.stop-color]="s.top" />
          <stop offset="1" [attr.stop-color]="s.bottom" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" [attr.fill]="'url(#ciel-' + prayer() + ')'" />
      @if (s.sun; as sun) {
        <circle [attr.cx]="sun.x" [attr.cy]="sun.y" [attr.r]="sun.r * 1.5" [attr.fill]="sun.color" opacity="0.25" />
        <circle [attr.cx]="sun.x" [attr.cy]="sun.y" [attr.r]="sun.r" [attr.fill]="sun.color" />
      } @else {
        <path d="M330 62a46 46 0 1 0 40 68A39 39 0 0 1 330 62Z" fill="#fbeec1" />
        <g fill="#fbeec1">
          <circle cx="210" cy="90" r="4" />
          <circle cx="250" cy="160" r="3" />
          <circle cx="430" cy="80" r="4" />
          <circle cx="470" cy="150" r="3" />
          <circle cx="120" cy="140" r="3" />
          <circle cx="550" cy="110" r="3" />
        </g>
      }
      <path [attr.d]="mosque" transform="translate(0 200)" [attr.fill]="s.mosque" />
    </svg>
  `,
  styles: `
    :host,
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrayerScene {
  readonly prayer = input.required<PrayerId>();
  protected readonly sky = computed(() => SKIES[this.prayer()]);
  protected readonly mosque = MOSQUE_PATH;
}
