import { PrayerDay, fmtMinutes } from '../../core/utils/prayer-times';

/** Full HD vertical : le format des statuts WhatsApp. */
export const IMAGE_WIDTH = 1080;
export const IMAGE_HEIGHT = 1920;

export interface PrayerImage {
  dahira: string;
  logoUrl?: string;
  city: string;
  date: string;
  day: PrayerDay;
  site: string;
}

const loadLogo = (url: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    // Sans CORS, le logo rendrait l'image impossible à enregistrer.
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    setTimeout(() => resolve(null), 6000);
    img.src = url;
  });

function box(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Dessine l'affiche du jour, aux couleurs et avec les polices du dahira. */
export async function drawPrayerImage(data: PrayerImage): Promise<Blob> {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(name).trim();
  const display = (size: number) => `${v('--fw-display') || 400} ${size}px ${v('--font-display')}`;
  const body = (size: number, weight = 400) => `${weight} ${size}px ${v('--font-body')}`;

  const [logo] = await Promise.all([
    data.logoUrl ? loadLogo(data.logoUrl) : null,
    ...[display(100), body(40), body(40, 600), body(40, 700)].map((f) =>
      document.fonts.load(f, 'Aé0').catch(() => []),
    ),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = IMAGE_WIDTH;
  canvas.height = IMAGE_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Image impossible à dessiner');
  ctx.textBaseline = 'alphabetic';

  /** Écrit une ligne, réduite si elle dépasse `max`. */
  const text = (
    s: string,
    x: number,
    y: number,
    font: (size: number) => string,
    size: number,
    color: string,
    align: CanvasTextAlign = 'center',
    max = 920,
  ) => {
    ctx.font = font(size);
    const width = ctx.measureText(s).width;
    if (width > max) ctx.font = font(Math.floor((size * max) / width));
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(s, x, y);
  };
  const cx = IMAGE_WIDTH / 2;

  ctx.fillStyle = v('--color-surface');
  ctx.fillRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT);
  ctx.fillStyle = v('--color-primary');
  ctx.fillRect(0, 0, IMAGE_WIDTH, 800);

  // Haut et bas laissés libres : WhatsApp y pose ses boutons sur un statut.
  if (logo) {
    const r = 76;
    const cy = 216;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.clip();
    const scale = (r * 2) / Math.min(logo.naturalWidth, logo.naturalHeight);
    const w = logo.naturalWidth * scale;
    const h = logo.naturalHeight * scale;
    ctx.drawImage(logo, cx - w / 2, cy - h / 2, w, h);
    ctx.restore();
  }
  const onDark = v('--color-text-on-dark');
  text(data.dahira, cx, 358, (s) => body(s, 600), 38, onDark);
  text('Heures de prière', cx, 486, display, 108, onDark);
  text(`${data.city} · ${data.date}`, cx, 566, (s) => body(s), 42, onDark);

  // Carte des prières : cinq par calcul, six avec le calendrier (Sobh)
  const left = 72;
  const top = 636;
  const count = data.day.prayers.length;
  const row = Math.floor(880 / count);
  const k = row / 176;
  const width = IMAGE_WIDTH - left * 2;
  ctx.save();
  ctx.shadowColor = 'rgb(0 0 0 / 0.14)';
  ctx.shadowBlur = 48;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = v('--color-surface-card');
  box(ctx, left, top, width, row * count + 32, 44);
  ctx.fill();
  ctx.restore();

  const ink = v('--color-text-primary');
  const soft = v('--color-text-secondary');
  data.day.prayers.forEach((p, i) => {
    const y = top + 16 + row * i;
    if (i) {
      ctx.fillStyle = v('--color-border-dashed');
      ctx.fillRect(left + 56, y, width - 112, 2);
    }
    text(p.name, left + 56, y + 88 * k, (s) => body(s, 700), 56 * k, ink, 'left', 420);
    text(p.wolof, left + 56, y + 136 * k, (s) => body(s), 36 * k, soft, 'left', 420);
    text(fmtMinutes(p.minutes), left + width - 56, y + 120 * k, (s) => body(s, 700), 92 * k, ink, 'right', 400);
  });

  const under = top + row * count + 32;
  text(`Lever du soleil : ${fmtMinutes(data.day.sunrise)}`, cx, under + 78, (s) => body(s, 600), 38, ink);
  const source = data.day.calendar
    ? `Calendrier ${data.day.calendar}`
    : 'Début de l’heure de chaque prière, par calcul';
  text(source, cx, under + 132, (s) => body(s), 32, soft);
  text(data.site, cx, under + 180, (s) => body(s, 600), 32, soft);

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Image vide'))), 'image/png'),
  );
}
