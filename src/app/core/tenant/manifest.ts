import { Dahira } from '../models';

/** Dossier des icônes d'application d'un dahira (générées depuis son logo HD). */
export const tenantIconBase = (slug: string) => `/assets/tenants/${slug}/icons`;

/** Petite icône d'un dahira : ses fichiers s'il en a (Moutahabina), sinon son logo. */
export const tenantIcon = (d: Pick<Dahira, 'slug' | 'logoUrl' | 'logoSmallUrl'>) =>
  d.slug === 'moutahabina'
    ? `${tenantIconBase(d.slug)}/icon-192.png`
    : d.logoSmallUrl || d.logoUrl || '/assets/logo-attente.svg';

const titleCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

/**
 * Manifeste PWA propre à chaque dahira : nom, couleurs et icônes de son sous-domaine.
 * Servi par le serveur sur /manifest.webmanifest (voir server.ts).
 */
export function buildManifest(profil: Dahira) {
  const name = profil.name || 'Dahira';
  const dahira = {
    ...profil,
    name,
    shortName: profil.shortName || name,
    motto: profil.motto || name,
    theme: profil.theme ?? {},
    logoUrl: profil.logoUrl || '/assets/logo-attente.svg',
  };
  const icons = tenantIconBase(dahira.slug);
  const primary = dahira.theme['color-primary'] ?? '#0A3A1B';
  return {
    id: '/',
    name: dahira.name,
    short_name: titleCase(dahira.shortName),
    description: dahira.motto,
    lang: 'fr',
    dir: 'ltr',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: primary,
    theme_color: primary,
    categories: ['lifestyle', 'social'],
    icons:
      dahira.slug !== 'moutahabina'
        ? [{ src: dahira.logoUrl, sizes: 'any', purpose: 'any' }]
        : [
            { src: `${icons}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: `${icons}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
            {
              src: `${icons}/maskable-192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: `${icons}/maskable-512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
    // Appui long sur l'icône (Android)
    shortcuts: [
      {
        name: 'Agenda',
        url: '/agenda',
        icons: [
          {
            src: dahira.slug === 'moutahabina' ? `${icons}/icon-192.png` : dahira.logoUrl,
            sizes: 'any',
          },
        ],
      },
      {
        name: 'Galerie',
        url: '/galerie',
        icons: [
          {
            src: dahira.slug === 'moutahabina' ? `${icons}/icon-192.png` : dahira.logoUrl,
            sizes: 'any',
          },
        ],
      },
      {
        name: 'Rejoindre',
        url: '/rejoindre',
        icons: [
          {
            src: dahira.slug === 'moutahabina' ? `${icons}/icon-192.png` : dahira.logoUrl,
            sizes: 'any',
          },
        ],
      },
    ],
  };
}
