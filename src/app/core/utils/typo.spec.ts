import { unbreakable, unbreakableDeep } from './typo';

describe('unbreakable', () => {
  it('garde un prix entier', () => {
    expect(unbreakable('donne 4 000 F CFA le jour')).toBe('donne 4\u00a0000\u00a0F\u00a0CFA le jour');
    expect(unbreakable('1 250 000 F')).toBe('1\u00a0250\u00a0000\u00a0F');
  });
  it('colle les guillemets au mot', () => {
    expect(unbreakable('Sy « Borom Daaraji ».')).toBe('Sy «\u00a0Borom Daaraji\u00a0».');
  });
  it('garde la ponctuation avec le mot', () => {
    expect(unbreakable('la meilleure : Salatul Fatihi ?')).toBe('la meilleure\u00a0: Salatul Fatihi\u00a0?');
  });
  it('ne touche ni aux numéros, ni aux adresses, ni aux dates', () => {
    for (const t of ['77 440 44 36', 'https://a.sn/x « y »', 'en 2026 Fête', '20 h 30']) expect(unbreakable(t)).toBe(t);
  });
  it('parcourt tout un contenu, et une seconde fois sans rien changer', () => {
    const once = unbreakableDeep({ a: ['5 000 F'], n: 2, v: null });
    expect(once).toEqual({ a: ['5\u00a0000\u00a0F'], n: 2, v: null });
    expect(unbreakableDeep(once)).toEqual(once);
  });
});
