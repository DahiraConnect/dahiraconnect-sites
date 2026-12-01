import { tenantIcon } from './manifest';

describe('tenantIcon', () => {
  it('garde les fichiers de Moutahabina', () =>
    expect(tenantIcon({ slug: 'moutahabina', logoUrl: '/x.png' })).toBe('/assets/tenants/moutahabina/icons/icon-192.png'));
  it('montre le logo des autres dahiras, jamais un fichier absent', () => {
    expect(tenantIcon({ slug: 'a', logoUrl: '/l.webp', logoSmallUrl: '/s.webp' })).toBe('/s.webp');
    expect(tenantIcon({ slug: 'a', logoUrl: '/l.webp' })).toBe('/l.webp');
    expect(tenantIcon({ slug: 'a', logoUrl: '' })).toBe('/assets/logo-attente.svg');
  });
});
