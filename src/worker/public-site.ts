import type { TenantBundle } from '../app/core/data/tenant-bundle';
import { resolveTenantSlug } from '../app/core/tenant/tenant.config';
import { buildManifest } from '../app/core/tenant/manifest';
import { hasLesson, hasQuiz } from '../app/core/models/quiz.model';

export class SiteUnavailable extends Error {
  constructor(readonly status: number) {
    super('Site indisponible');
  }
}

/** Lecture anonyme : les règles RLS restent applicables, aucun jeton visiteur transmis. */
export async function loadPublicSite(
  slug: string,
  supabaseUrl: string,
  publicKey: string,
  fetcher: typeof fetch = fetch,
): Promise<TenantBundle> {
  const get = async <T>(table: string, params: Record<string, string>): Promise<T[]> => {
    const url = new URL(`/rest/v1/${table}`, supabaseUrl);
    url.search = new URLSearchParams(params).toString();
    const response = await fetcher(url, {
      headers: { apikey: publicKey },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new SiteUnavailable(503);
    return response.json() as Promise<T[]>;
  };
  type Site = {
    dahira_id: string;
    profil: TenantBundle['dahira'];
    contenu: TenantBundle['content'];
    bureau: TenantBundle['board'];
    quiz?: TenantBundle['quiz'];
  };
  const [site] = await get<Site>('sites', {
    adresse: `eq.${slug}`,
    en_ligne: 'eq.true',
    select: 'dahira_id,profil,contenu,bureau,quiz',
    limit: '1',
  });
  if (!site) throw new SiteUnavailable(404);
  type EventRow = { id: string; slug: string; data: TenantBundle['events'][number] };
  type AlbumRow = { id: string; slug: string; data: TenantBundle['albums'][number] };
  const [events, albums] = await Promise.all([
    get<EventRow>('site_evenements', {
      dahira_id: `eq.${site.dahira_id}`,
      select: 'id,slug,data',
      order: 'debut',
    }),
    get<AlbumRow>('site_albums', {
      dahira_id: `eq.${site.dahira_id}`,
      select: 'id,slug,data',
      order: 'date.desc',
    }),
  ]);
  return {
    dahira: { ...site.profil, slug, siteUrl: `https://${slug}.akkili.sn` },
    content: site.contenu,
    board: site.bureau,
    ...(site.quiz ? { quiz: site.quiz } : {}),
    events: events.map((e) => ({ ...e.data, id: e.data.id ?? e.id, slug: e.slug })),
    albums: albums.map((a) => ({ ...a.data, id: a.data.id ?? a.id, slug: a.slug })),
  };
}

const escapeXml = (text: string) =>
  text.replace(
    /[<>&"']/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]!,
  );

export function siteSitemap(bundle: TenantBundle): string {
  const paths = [
    '/',
    '/agenda/',
    '/galerie/',
    '/le-dahira/',
    '/le-dahira/notre-guide/',
    '/le-dahira/bureau/',
    '/le-dahira/charte/',
    '/rejoindre/',
    '/mentions-legales/',
    '/confidentialite/',
    '/apprendre/',
    '/prieres/',
    ...bundle.events.map((e) => `/agenda/${encodeURIComponent(e.slug)}/`),
    ...bundle.albums.map((a) => `/galerie/${encodeURIComponent(a.slug)}/`),
    ...(bundle.quiz?.themes ?? []).filter(hasLesson).map((t) => `/apprendre/${encodeURIComponent(t.id)}/`),
    ...(bundle.quiz?.themes ?? []).filter(hasQuiz).map((t) => `/quiz/${encodeURIComponent(t.id)}/`),
  ];
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths
      .map((path) => `  <url><loc>${escapeXml(bundle.dahira.siteUrl + path)}</loc></url>`)
      .join('\n') +
    '\n</urlset>\n'
  );
}

export interface SiteHandlerDependencies {
  load(slug: string, request: Request): Promise<TenantBundle>;
  render(request: Request, bundle: TenantBundle): Promise<Response | null>;
  assets(request: Request): Promise<Response>;
  calendar(bundle: TenantBundle): string;
}

/** Le rendu HTML reste privé au cache : seul /api/site est mis en cache côté Worker. */
export function createSiteHandler(deps: SiteHandlerDependencies) {
  return async (request: Request): Promise<Response> => {
    const url = new URL(request.url);
    if (!['GET', 'HEAD'].includes(request.method))
      return new Response(null, {
        status: 405,
        headers: { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' },
      });
    // Aucun HTML pré-généré ou JSON de démonstration ne peut contourner la sélection du site.
    const asset =
      /^\/(?:assets\/(?!mock\/)|(?:chunk|main|polyfills|styles)-[\w.-]+\.(?:js|css)(?:\.map)?$|(?:ngsw-worker|safety-worker|worker-basic.min)\.js$)/.test(
        url.pathname,
      );
    if (asset) return deps.assets(request);
    const slug = resolveTenantSlug(url);
    if (!slug) return unavailable(404, request.method);
    try {
      const bundle = await deps.load(slug, request);
      let response: Response | null;
      const text = (value: string, type: string) =>
        new Response(value, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
      switch (url.pathname) {
        // Moutahabina a son fichier ; les autres dahiras montrent leur logo.
        case '/favicon.ico':
          if (slug === 'moutahabina') return deps.assets(request);
          return new Response(null, {
            status: 302,
            headers: {
              Location: new URL(bundle.dahira.logoUrl || '/assets/logo-attente.svg', url).href,
              'Cache-Control': 'public, max-age=120',
            },
          });
        case '/api/site':
          response = text(JSON.stringify(bundle), 'application/json');
          break;
        case '/manifest.webmanifest':
          response = text(
            JSON.stringify(buildManifest(bundle.dahira)),
            'application/manifest+json',
          );
          break;
        case '/sitemap.xml':
          response = text(siteSitemap(bundle), 'application/xml');
          break;
        case '/robots.txt':
          response = text(
            `User-agent: *\nAllow: /\n\nSitemap: ${bundle.dahira.siteUrl}/sitemap.xml\n`,
            'text/plain',
          );
          break;
        case '/agenda.ics':
          response = text(deps.calendar(bundle), 'text/calendar');
          break;
        // Les anciennes installations doivent abandonner leur manifeste statique.
        case '/ngsw.json':
          return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
        default:
          if (/\.(?:html|json|xml|webmanifest|ics)$/.test(url.pathname))
            return unavailable(404, request.method);
          response = await deps.render(request, bundle);
      }
      if (!response) return unavailable(404, request.method);
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'no-store');
      return new Response(request.method === 'HEAD' ? null : response.body, {
        status: response.status,
        headers,
      });
    } catch (error) {
      const status = error instanceof SiteUnavailable ? error.status : 503;
      if (status !== 404)
        console.error(JSON.stringify({ event: 'site-request-failed', slug, status }));
      return unavailable(status, request.method);
    }
  };
}

function unavailable(status: number, method: string): Response {
  const title =
    status === 404 ? 'Ce site n’est pas disponible' : 'Le site est momentanément indisponible';
  return new Response(
    method === 'HEAD'
      ? null
      : `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${title}</title><body><main><h1>${title}</h1><p>Veuillez réessayer plus tard.</p></main></body></html>`,
    {
      status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        ...(status === 503 ? { 'Retry-After': '60' } : {}),
      },
    },
  );
}

/** Hôte de prévisualisation fixé par configuration, jamais par un en-tête visiteur. */
export function requestForPreview(request: Request, host: string, site: string): Request {
  const url = new URL(request.url);
  if (!host || !site || url.hostname !== host || !host.endsWith('.workers.dev')) return request;
  if (!/^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(site)) return request;
  url.hostname = `${site}.akkili.sn`;
  const mapped = new Request(url, request);
  mapped.headers.set('Host', url.host);
  mapped.headers.delete('X-Forwarded-Host');
  mapped.headers.delete('Forwarded');
  return mapped;
}

/** Les autres applications du domaine : le Worker ne leur répond jamais, même si une route l'appelle. */
const AUTRES_APPLICATIONS = new Set([
  'akkili.sn',
  'www.akkili.sn',
  'ftp.akkili.sn',
  'dahiraconnect.akkili.sn',
  'bureau-dahiraconnect.akkili.sn',
  'pcym2nag2r.akkili.sn',
  'send.akkili.sn',
  'img.send.akkili.sn',
  'r.send.akkili.sn',
]);

/** `surPages` : sites encore servis par Pages pendant la bascule (« moutahabina,autre »). */
export function estAutreApplication(url: string, surPages = ''): boolean {
  const hote = new URL(url).hostname.toLowerCase().replace(/\.$/, '');
  return (
    AUTRES_APPLICATIONS.has(hote) ||
    surPages.split(',').some((s) => s.trim() !== '' && hote === `${s.trim()}.akkili.sn`)
  );
}

/** L'adresse en https d'un site public, ou null si elle l'est déjà (ou en local). */
export function versHttps(adresse: string): string | null {
  const url = new URL(adresse);
  if (url.protocol !== 'http:' || !url.hostname.endsWith('.akkili.sn')) return null;
  url.protocol = 'https:';
  return url.href;
}

/** Les mêmes protections que sur Pages (public/_headers), sur toutes les réponses d'un site. */
export function avecProtections(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set('Strict-Transport-Security', 'max-age=31536000');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set(
    'Permissions-Policy',
    'camera=(), geolocation=(self), payment=(), usb=(), microphone=(self)',
  );
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

const BUREAU = 'https://bureau-dahiraconnect.akkili.sn';

/** L'ancien espace `/admin` : les liens gardés par les équipes mènent au bureau (chantier 4.7). */
export function versBureau(adresse: string): string | null {
  const { pathname } = new URL(adresse);
  if (!/^\/admin(?:\/|$)/.test(pathname)) return null;
  const rubrique = pathname.split('/')[2] ?? '';
  const connues = ['agenda', 'galerie', 'bureau', 'textes', 'annonce', 'parametres'];
  if (connues.includes(rubrique)) return `${BUREAU}/site/${rubrique}`;
  if (rubrique === 'activite') return `${BUREAU}/site/historique`;
  return `${BUREAU}/site`;
}
