import { DOCUMENT, inject } from '@angular/core';
import { ThemeToken } from '../models';
import { tenantIconBase } from './manifest';
import { siteStyle } from './site-style';
import { readableTheme } from './readable-theme';
import { TenantService } from './tenant.service';

const STYLE_ID = 'tenant-theme';
// Valeurs CSS simples uniquement (couleurs) : pas d'injection via les données du dahira.
const SAFE_VALUE = /^[#\w\s(),.%/-]+$/;

export function themeCss(theme: Partial<Record<ThemeToken, string>>): string {
  const declarations = Object.entries(theme)
    .filter(([token, value]) => /^[a-z-]+$/.test(token) && !!value && SAFE_VALUE.test(value))
    .map(([token, value]) => `--${token}:${value};`)
    .join('');
  return declarations ? `:root{${declarations}}` : '';
}

/**
 * Écrit les surcharges de tokens du dahira dans un <style> du <head>.
 * Même chemin côté serveur (HTML rendu) et navigateur (hydratation).
 * À appeler dans un contexte d'injection ; la fonction renvoyée s'exécute après `TenantService.load()`.
 */
export function applyTenantTheme(): () => void {
  const document = inject(DOCUMENT);
  const tenant = inject(TenantService);
  return () => {
    const dahira = tenant.dahira();
    writeTheme(document, readableTheme(dahira.theme));
    writeStyle(document, siteStyle(dahira), dahira.apparence?.haut?.modele === 'diapos');
    writeIcons(document, dahira.slug, dahira.theme['color-primary'], dahira.logoUrl);
  };
}

/** Favicon, icône iPhone et couleur de barre du dahira courant. */
function writeIcons(document: Document, slug: string, primary?: string, logoUrl?: string): void {
  const base = tenantIconBase(slug);
  if (slug !== 'moutahabina') {
    // L'icône générale est celle de Moutahabina : un autre dahira montre seulement son logo.
    document.getElementById('default-icon')?.remove();
    document.getElementById('tenant-icon')?.removeAttribute('type');
    document.getElementById('tenant-icon')?.removeAttribute('sizes');
  }
  document
    .getElementById('tenant-icon')
    ?.setAttribute('href', slug === 'moutahabina' ? `${base}/favicon-96.png` : (logoUrl ?? ''));
  document
    .getElementById('tenant-apple-icon')
    ?.setAttribute(
      'href',
      slug === 'moutahabina' ? `${base}/apple-touch-icon.png` : (logoUrl ?? ''),
    );
  if (primary && SAFE_VALUE.test(primary)) {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', primary);
  }
}

function writeTheme(document: Document, theme: Partial<Record<ThemeToken, string>>): void {
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = themeCss(theme);
}

/** Thème du site sur <html> : styles/_themes.scss s'appuie sur cet attribut. */
function writeStyle(document: Document, style: string, diapos: boolean): void {
  if (style === 'traditionnel') document.documentElement.removeAttribute('data-style');
  else document.documentElement.setAttribute('data-style', style);
  // Accueil en diapos : toutes les photos du site prennent la même forme de carte
  document.documentElement.toggleAttribute('data-diapos', diapos);
}
