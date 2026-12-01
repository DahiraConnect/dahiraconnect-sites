import { contrast, readableTheme } from './readable-theme';

describe('readableTheme', () => {
  it('ne change pas des couleurs déjà lisibles', () => {
    const t = { 'color-primary': '#0A3A1B', 'color-gold': '#E2B743', 'color-gold-line': '#D7AE40' };
    expect(readableTheme(t)).toEqual(t);
  });

  it('éclaircit un accent bleu sur un fond bleu nuit', () => {
    const t = readableTheme({ 'color-primary': '#011142', 'color-gold': '#023BE6', 'color-gold-line': '#0238DB' });
    expect(contrast(t['color-gold']!, '#011142')).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t['color-gold-line']!, '#011142')).toBeGreaterThanOrEqual(4.5);
    expect(t['color-primary']).toBe('#011142');
  });

  it('laisse tel quel un thème vide ou inconnu', () => {
    expect(readableTheme({})).toEqual({});
    expect(readableTheme({ 'color-primary': 'red', 'color-gold': '#023BE6' })).toEqual({
      'color-primary': 'red',
      'color-gold': '#023BE6',
    });
  });
});
