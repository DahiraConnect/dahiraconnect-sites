import type { Dahira, HeroAction, HeroModel } from '../models';
import { DEFAULT_LOGO } from './complete-bundle';
import { siteStyle } from './site-style';

export const HERO_MODELS: readonly HeroModel[] = ['medaillon', 'diapos', 'plein', 'cote', 'banniere', 'rdv', 'simple'];
export const HERO_ACTIONS: readonly HeroAction[] = [
  'rejoindre',
  'agenda',
  'soutenir',
  'appeler',
  'histoire',
  'apprendre',
];
const PHOTO_MODELS: readonly HeroModel[] = ['plein', 'cote', 'banniere'];

/** Ce que l'accueil a sous la main pour remplir le haut de page. */
export interface HeroContext {
  hasNextEvent: boolean;
  hasSupport: boolean;
  hasQuiz: boolean;
  /** Au moins une photo en largeur dans les albums (modèle « Diapos ») */
  hasPhotos?: boolean;
}

export interface HeroAction$ {
  id: HeroAction;
  label: string;
  /** Lien interne (routerLink) */
  link?: string;
  fragment?: string;
  /** Lien externe (tel:) */
  href?: string;
  icon: string;
}

export interface ResolvedHero {
  model: HeroModel;
  photo?: { url: string; alt: string };
  position: 'bas' | 'centre' | 'haut';
  actions: HeroAction$[];
}

/** Numéro à appeler : celui du bouton « Rejoindre », sinon le téléphone du contact. */
function callHref(dahira: Pick<Dahira, 'join' | 'contact'>): string | undefined {
  const raw = dahira.join?.callNumber || dahira.contact?.phone || '';
  const digits = raw.replace(/[^\d+]/g, '');
  return digits.replace(/\D/g, '').length >= 7 ? `tel:${digits}` : undefined;
}

function action(id: HeroAction, dahira: Pick<Dahira, 'join' | 'contact'>, ctx: HeroContext): HeroAction$ | null {
  switch (id) {
    case 'rejoindre':
      return { id, label: 'Nous rejoindre', icon: 'ph-whatsapp-logo' };
    case 'agenda':
      return { id, label: "Voir l'agenda", link: '/agenda', icon: 'ph-calendar-blank' };
    case 'histoire':
      return { id, label: 'Notre histoire', link: '/le-dahira', icon: 'ph-book-open-text' };
    case 'soutenir':
      return ctx.hasSupport
        ? { id, label: 'Soutenir le dahira', link: '/', fragment: 'soutenir', icon: 'ph-hand-heart' }
        : null;
    case 'apprendre':
      return ctx.hasQuiz ? { id, label: 'Écouter une leçon', link: '/apprendre', icon: 'ph-speaker-high' } : null;
    case 'appeler': {
      const href = callHref(dahira);
      return href ? { id, label: 'Appeler', href, icon: 'ph-phone' } : null;
    }
  }
}

/**
 * Haut de page de l'accueil tel qu'il sera affiché. Un choix impossible retombe sur un choix sûr :
 * pas de photo → Médaillon (ou Simple sans logo), pas de rendez-vous à venir → idem,
 * bouton sans destination → retiré, aucun bouton → « Écouter une leçon » (« Rejoindre » est déjà
 * dans le menu), ou « Nous rejoindre » si le dahira n'a pas de leçon.
 */
export function homeHero(
  dahira: Pick<Dahira, 'apparence' | 'logoUrl' | 'join' | 'contact'>,
  ctx: HeroContext,
): ResolvedHero {
  const settings = dahira.apparence?.haut ?? {};
  const hasLogo = !!dahira.logoUrl && dahira.logoUrl !== DEFAULT_LOGO;
  const fallback: HeroModel = hasLogo ? 'medaillon' : 'simple';
  // Avant le choix du haut de page, le thème « Événementiel » mettait déjà le rendez-vous en tête.
  let model: HeroModel =
    settings.modele && HERO_MODELS.includes(settings.modele)
      ? settings.modele
      : siteStyle(dahira) === 'evenementiel'
        ? 'rdv'
        : fallback;
  const url = settings.photo?.url?.trim();
  if (PHOTO_MODELS.includes(model) && !url) model = fallback;
  if (model === 'diapos' && !url && !ctx.hasPhotos) model = fallback;
  if (model === 'rdv' && !ctx.hasNextEvent) model = fallback;
  if (model === 'medaillon' && !hasLogo) model = 'simple';

  const actions = (settings.boutons ?? [])
    .filter((id, i, all) => HERO_ACTIONS.includes(id) && all.indexOf(id) === i)
    .map((id) => action(id, dahira, ctx))
    .filter((a): a is HeroAction$ => !!a)
    .slice(0, 2);

  return {
    model,
    photo: (PHOTO_MODELS.includes(model) || model === 'diapos') && url ? { url, alt: settings.photo?.alt ?? '' } : undefined,
    position: settings.position ?? 'bas',
    actions: actions.length ? actions : [(action('apprendre', dahira, ctx) ?? action('rejoindre', dahira, ctx))!],
  };
}
