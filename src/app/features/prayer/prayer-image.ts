import { PrayerDay, fmtMinutes } from '../../core/utils/prayer-times';
import { MOSQUE_PATH } from '../../shared/ui/next-prayer/mosque';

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

/** Étoile à huit branches (deux carrés croisés), motif des zelliges. */
function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  for (const turn of [0, Math.PI / 4]) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = turn + (i * Math.PI) / 2;
      ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
    }
    ctx.closePath();
    ctx.stroke();
  }
}

/** Arche de mihrab, de la base `bottom` à la pointe `top`. */
function arch(ctx: CanvasRenderingContext2D, inset: number, top: number, bottom: number) {
  const right = IMAGE_WIDTH - inset;
  const cx = IMAGE_WIDTH / 2;
  const spring = top + 330;
  ctx.beginPath();
  ctx.moveTo(inset, bottom);
  ctx.lineTo(inset, spring);
  ctx.bezierCurveTo(inset, top + 130, cx - 190, top + 90, cx, top);
  ctx.bezierCurveTo(cx + 190, top + 90, right, top + 130, right, spring);
  ctx.lineTo(right, bottom);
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
  // Haut : motif étoilé, puis une arche plus claire bordée d'or
  const header = 820;
  const night = ctx.createLinearGradient(0, 0, 0, header);
  night.addColorStop(0, v('--color-primary-deep'));
  night.addColorStop(1, v('--color-primary'));
  ctx.fillStyle = night;
  ctx.fillRect(0, 0, IMAGE_WIDTH, header);
  const gold = v('--color-gold-line');
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, IMAGE_WIDTH, header);
  ctx.clip();
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.4;
  for (let y = 0; y <= header; y += 90) {
    for (let x = 0; x <= IMAGE_WIDTH; x += 90) star(ctx, x, y, 45);
  }
  ctx.globalAlpha = 1;
  const glow = ctx.createLinearGradient(0, 60, 0, header);
  glow.addColorStop(0, v('--color-primary-mid'));
  glow.addColorStop(1, v('--color-primary'));
  ctx.fillStyle = glow;
  arch(ctx, 40, 50, header + 20);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.lineWidth = 2;
  arch(ctx, 58, 74, header + 20);
  ctx.stroke();
  ctx.restore();

  // Bas : silhouette de mosquée, très claire
  ctx.save();
  ctx.translate(0, IMAGE_HEIGHT - 150);
  ctx.scale(IMAGE_WIDTH / 640, 150 / 160);
  ctx.fillStyle = v('--color-border');
  ctx.globalAlpha = 0.6;
  ctx.fill(new Path2D(MOSQUE_PATH));
  ctx.restore();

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
  text('Heures de prière', cx, 486, display, 104, onDark, 'center', 860);
  text(`${data.city} · ${data.date}`, cx, 566, (s) => body(s), 42, onDark);

  // Carte des prières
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
    text(p.wolof, left + 56, y + 88 * k, (s) => body(s, 700), 56 * k, ink, 'left', 420);
    text(p.name, left + 56, y + 136 * k, (s) => body(s), 36 * k, soft, 'left', 420);
    text(fmtMinutes(p.minutes), left + width - 56, y + 120 * k, (s) => body(s, 700), 92 * k, ink, 'right', 400);
  });

  const under = top + row * count + 32;
  text(`Lever du soleil : ${fmtMinutes(data.day.sunrise)}`, cx, under + 66, (s) => body(s, 600), 38, ink);
  text('Heures estimées. Suivez l’appel de votre mosquée.', cx, under + 116, (s) => body(s), 32, soft);
  text(data.site, cx, under + 164, (s) => body(s, 600), 32, soft);

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Image vide'))), 'image/png'),
  );
}
