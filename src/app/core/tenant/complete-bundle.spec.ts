import type { TenantBundle } from '../data/tenant-bundle';
import { DEFAULT_LOGO, completeBundle } from './complete-bundle';

const brut = (x: unknown) => x as TenantBundle;

describe('completeBundle', () => {
  it('complète un site tout neuf', () => {
    const b = completeBundle(brut({ dahira: { name: 'Dahira Essai', slug: 'essai' }, content: {} }));
    expect(b.content.home.aboutTitle).toBe('');
    expect(b.content.guide.lineage).toEqual([]);
    expect(b.content.join.steps).toEqual([]);
    expect(b.content.charter).toBeUndefined();
    expect(b.dahira.logoUrl).toBe(DEFAULT_LOGO);
    expect(b.dahira.contact.phone).toBe('');
    expect(b.dahira.motto).toBe('Dahira Essai');
    expect(b.board.people).toEqual([]);
  });

  it('supporte un contenu absent', () => {
    expect(() => completeBundle(brut({ dahira: {}, content: null }))).not.toThrow();
  });

  it('garde ce que le dahira a écrit, même les champs inconnus', () => {
    const b = completeBundle(
      brut({
        dahira: { name: 'A', motto: 'M', logoUrl: '/l.png', contact: { phone: '1', others: [] }, extra: 1 },
        content: { home: { aboutTitle: 'T', aboutText: 'X', autre: 2 }, charter: { intro: '', rules: [{ title: 'R' }] } },
      }),
    );
    expect(b.dahira.motto).toBe('M');
    expect((b.dahira as unknown as { extra: number }).extra).toBe(1);
    expect((b.content.home as unknown as { autre: number }).autre).toBe(2);
    expect(b.content.charter?.rules.length).toBe(1);
  });

  it('une charte vide ne s’affiche pas', () => {
    const b = completeBundle(brut({ dahira: {}, content: { charter: { intro: '', rules: [], schedule: [] } } }));
    expect(b.content.charter).toBeUndefined();
  });
});
