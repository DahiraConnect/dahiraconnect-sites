import type { ThemeToken } from '../models';

type Theme = Partial<Record<ThemeToken, string>>;
type Rgb = [number, number, number];

const isHex = (v?: string): v is string => /^#[0-9a-f]{6}$/i.test(v ?? '');
const toRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const toHex = (rgb: Rgb) =>
  '#' + rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('').toUpperCase();
const mix = (a: string, b: string, part: number) => {
  const [x, y] = [toRgb(a), toRgb(b)];
  return toHex(x.map((c, i) => c + (y[i] - c) * part) as Rgb);
};

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Rapport de contraste WCAG (1 à 21). */
export const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
};

/** Éclaircit une couleur jusqu'à ce qu'elle se lise sur le fond sombre (4,5:1). */
export function readableOn(color: string, dark: string): string {
  for (let i = 0; i <= 20; i++) {
    const c = mix(color, '#FFFFFF', i * 0.05);
    if (contrast(c, dark) >= 4.5) return c;
  }
  return '#FFFFFF';
}

/**
 * La couleur d'accent porte du texte principal, ou s'écrit sur le fond principal : si les deux
 * sont trop proches (bleu sur bleu), on l'éclaircit. Les couleurs déjà lisibles ne changent pas.
 */
export function readableTheme(theme: Theme): Theme {
  const { 'color-primary': primary, 'color-gold': gold, 'color-gold-line': line } = theme;
  if (!isHex(primary) || !isHex(gold)) return theme;
  const readable: Theme = { ...theme };
  if (contrast(gold, primary) < 4.5) readable['color-gold'] = readableOn(gold, primary);
  if (isHex(line) && contrast(line, primary) < 4.5) {
    readable['color-gold-line'] = readableOn(line, primary);
  }
  return readable;
}
