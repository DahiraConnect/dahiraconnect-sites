import { ApplicationRef, APP_BOOTSTRAP_LISTENER, DOCUMENT, EnvironmentProviders, inject, makeEnvironmentProviders } from '@angular/core';
import { SUPABASE } from '../../../environments/supabase';
import type { TenantBundle } from '../data/tenant-bundle';
import type { Album, DahiraEvent } from '../models';
import { isLocalHost, resolveTenantSlug } from './tenant.config';
import { unbreakableDeep } from '../utils/typo';
import { TenantService } from './tenant.service';
import { applyTenantTheme } from './theme.initializer';

interface Row<T> {
  id: string;
  slug: string;
  data: T;
}

async function read<T>(slug: string, select: string): Promise<T | undefined> {
  const query = `sites?adresse=eq.${encodeURIComponent(slug)}&select=${select}`;
  const res = await fetch(`${SUPABASE.url}/rest/v1/${query}`, { headers: { apikey: SUPABASE.anonKey }, cache: 'no-store' });
  if (!res.ok) throw new Error(`contenu : HTTP ${res.status}`);
  return ((await res.json()) as T[])[0];
}

// Même mise en forme que completeBundle : sinon un contenu identique paraît toujours changé
const rows = <T extends { id?: string }>(list: Row<T>[]) =>
  unbreakableDeep(list.map((r) => ({ ...r.data, id: r.data.id ?? r.id, slug: r.slug })));
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Le contenu publié depuis la construction du site, ou null si rien n'a changé.
 * D'abord une petite lecture (version, événements, albums : 3 Ko) ; le reste seulement si la version a changé.
 */
export async function newerBundle(slug: string, current: TenantBundle): Promise<TenantBundle | null> {
  const light = await read<{ version: number; events: Row<DahiraEvent>[]; albums: Row<Album>[] }>(
    slug,
    'version,events:site_evenements(id,slug,data),albums:site_albums(id,slug,data)&events.order=debut&albums.order=date.desc',
  );
  if (!light) return null;
  const events = rows(light.events) as DahiraEvent[];
  const albums = rows(light.albums) as Album[];
  const changed = light.version !== current.version;
  if (!changed && same(events, current.events) && same(albums, current.albums)) return null;
  const full = changed
    ? await read<Pick<TenantBundle, 'dahira' | 'content' | 'board' | 'quiz'>>(slug, 'dahira:profil,content:contenu,board:bureau,quiz')
    : undefined;
  return { ...current, ...full, quiz: (full ? full.quiz : current.quiz) ?? undefined, version: light.version, events, albums };
}

/**
 * Site pré-généré : ce que le bureau publie apparaît dès l'ouverture de la page (ou au retour dessus),
 * sans attendre la reconstruction. Sans réseau, la page garde son contenu.
 * En local, seulement avec `?direct`.
 */
export function provideLiveContent(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: APP_BOOTSTRAP_LISTENER,
      multi: true,
      useFactory: () => {
        const tenant = inject(TenantService);
        const app = inject(ApplicationRef);
        const document = inject(DOCUMENT);
        const applyTheme = applyTenantTheme();
        return () => {
          const url = new URL(document.location.href);
          const slug = resolveTenantSlug(url);
          if (typeof window === 'undefined' || !slug || (isLocalHost(url.hostname) && !url.searchParams.has('direct'))) return;
          let last = 0;
          const refresh = async () => {
            if (Date.now() - last < 5000) return;
            last = Date.now();
            try {
              const bundle = await newerBundle(slug, tenant.bundle());
              if (!bundle) return;
              tenant.replace(bundle);
              applyTheme();
            } catch {
              /* pas de réseau : on garde le contenu de la page */
            }
          };
          // Une fois la page prête : la remplacer pendant l'hydratation la ferait clignoter
          void Promise.race([app.whenStable(), new Promise((r) => setTimeout(r, 4000))]).then(refresh);
          document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') void refresh();
          });
        };
      },
    },
  ]);
}
