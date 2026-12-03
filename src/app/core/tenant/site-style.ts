import type { Dahira, HomeBlock, SiteStyle } from '../models';

export const SITE_STYLES: readonly SiteStyle[] = [
  'traditionnel',
  'solennel',
  'sobre',
  'chaleureux',
  'evenementiel',
];

/** Thème du dahira ; une valeur inconnue ou absente donne l'apparence par défaut. */
export function siteStyle(dahira: Pick<Dahira, 'apparence'>): SiteStyle {
  const style = dahira.apparence?.style;
  return style && SITE_STYLES.includes(style) ? style : 'traditionnel';
}

/** Ordre par défaut des blocs de l'accueil (celui de Moutahabina). */
export const HOME_BLOCKS: readonly HomeBlock[] = ['agenda', 'presentation', 'galerie', 'apprendre', 'soutien'];

/**
 * Blocs à montrer, dans l'ordre choisi. Les blocs inconnus ou en double sont ignorés ;
 * un bloc que le dahira n'a pas encore réglé (ajouté plus tard) est montré à la fin.
 */
export function homeBlocks(dahira: Pick<Dahira, 'apparence'>): HomeBlock[] {
  const choix = (dahira.apparence?.accueil ?? []).filter(
    (c, i, tous) => HOME_BLOCKS.includes(c?.bloc) && tous.findIndex((d) => d.bloc === c.bloc) === i,
  );
  const absents = HOME_BLOCKS.filter((b) => !choix.some((c) => c.bloc === b));
  return [...choix.filter((c) => c.visible !== false).map((c) => c.bloc), ...absents];
}
