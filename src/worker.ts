/// <reference path="../worker-configuration.d.ts" />
import { AngularAppEngine, createRequestHandler } from '@angular/ssr';
import { avecProtections, createSiteHandler, estAutreApplication, loadPublicSite, requestForPreview, versBureau, versHttps } from './worker/public-site';
import type { TenantBundle } from './app/core/data/tenant-bundle';
import { buildIcs } from '../scripts/agenda-ics.mjs';

const angular = new AngularAppEngine();

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    if (estAutreApplication(request.url, env.SITES_SUR_PAGES)) return fetch(request);
    const securise = versHttps(request.url);
    if (securise) return Response.redirect(securise, 308);
    const bureau = versBureau(request.url);
    if (bureau)
      return avecProtections(
        new Response(null, { status: 302, headers: { Location: bureau, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } }),
      );
    const originalRequest = request;
    request = requestForPreview(request, env.PREVIEW_HOST, env.PREVIEW_SITE);
    // Cache par défaut : un cache nommé est à part, la purge par URL peut ne pas l'atteindre.
    const cache = (caches as unknown as { default: Cache }).default;
    let age = 0;
    const handler = createSiteHandler({
      assets: (request) => env.ASSETS.fetch(request),
      render: (request, tenantBundle) => angular.handle(request, { tenantBundle }),
      calendar: (bundle) => buildIcs(bundle.dahira, bundle.events, bundle.dahira.siteUrl ?? ''),
      load: async (slug, request) => {
        // Une seule clé publique par hôte : site-publier peut l'invalider par URL.
        const cacheUrl = new URL('/api/site', originalRequest.url);
        if (cacheUrl.hostname === 'localhost' || cacheUrl.hostname === '127.0.0.1')
          cacheUrl.searchParams.set('tenant', slug);
        const key = new Request(cacheUrl, { method: 'GET' });
        const cached = await cache.match(key);
        if (cached) {
          const cree = Number(cached.headers.get('X-Copie-Creee'));
          age = cree ? Math.max(0, Math.round((Date.now() - cree) / 1000)) : 0;
          return cached.json() as Promise<TenantBundle>;
        }
        const bundle = await loadPublicSite(slug, env.SUPABASE_URL, env.SUPABASE_ANON_KEY);
        ctx.waitUntil(
          cache
            .put(
              key,
              new Response(JSON.stringify(bundle), {
                headers: {
                  'Content-Type': 'application/json',
                  'Cache-Control': 'public, max-age=120',
                  'X-Copie-Creee': String(Date.now()),
                },
              }),
            )
            .catch(() => console.error(JSON.stringify({ event: 'site-cache-write-failed', slug }))),
        );
        return bundle;
      },
    });
    const chemin = new URL(request.url).pathname;
    const response = avecProtections(await handler(request));
    // Âge de la copie en secondes (0 = lue à l'instant) : permet de vérifier la purge.
    if (chemin === '/api/site') response.headers.set('X-Copie-Age', String(age));
    if (request === originalRequest) return response;
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, { status: response.status, headers });
  },
} satisfies ExportedHandler<Env>;

// Contrat du serveur utilisé par Angular pendant la découverte des routes.
export const reqHandler = createRequestHandler((request: Request) => angular.handle(request));
