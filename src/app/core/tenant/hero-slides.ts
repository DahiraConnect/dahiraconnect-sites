import type { Album, DahiraEvent, Photo } from '../models';
import type { ResolvedHero } from './home-hero';

/** Une diapo du haut de l'accueil : une image, un titre, un bouton. */
export interface HeroSlide {
  key: string;
  id: 'dahira' | 'rendez-vous' | 'guide' | 'album';
  /** `photo` : plein cadre ; `portrait` : photo en hauteur (le guide), fondue à droite. */
  look: 'photo' | 'portrait';
  photo: Pick<Photo, 'url' | 'thumbUrl' | 'alt'>;
  event?: DahiraEvent;
  /** Le tout prochain rendez-vous (les autres : « Ensuite »). */
  first?: boolean;
  guide?: string;
  album?: Album;
}

/** Deux rendez-vous au plus : au-delà, l'agenda est fait pour ça. */
const MAX_EVENTS = 2;

/** Photos en largeur : une photo en hauteur serait coupée au milieu des visages. */
const wide = (album: Album | undefined): Photo[] =>
  (album?.photos ?? []).filter((p) => p.width >= p.height * 1.2);

const words = (title: string): string[] =>
  title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((w) => w.length > 3 && w !== 'dahira' && w !== 'chez');

/**
 * Compose les diapos avec ce que le bureau a déjà publié : le dahira, les deux prochains
 * rendez-vous, le guide, le dernier album. Ce qui manque n'a pas de diapo.
 */
export function heroSlides(
  hero: Pick<ResolvedHero, 'photo'>,
  albums: Album[],
  events: DahiraEvent[] = [],
  guide?: { name?: string; photoUrl?: string },
): HeroSlide[] {
  const recent = [...albums].sort((a, b) => b.date.localeCompare(a.date)).filter((a) => wide(a).length);
  const used = new Set<string>();
  const take = (list: Photo[]): Photo | undefined => {
    const photo = list.find((p) => !used.has(p.url));
    if (photo) used.add(photo.url);
    return photo;
  };
  const latest = recent[0];
  const others = recent.slice(1).flatMap(wide);

  const albumPhoto = take(wide(latest));
  const first = hero.photo ?? take(others) ?? albumPhoto;
  if (!first) return [];
  const slides: HeroSlide[] = [{ key: 'dahira', id: 'dahira', look: 'photo', photo: first }];

  events.slice(0, MAX_EVENTS).forEach((event, i) => {
    // Une photo de la dernière fois, si un album porte un nom proche. Jamais l'affiche :
    // son texte se mélangerait au titre.
    const near = recent.find((a) => words(a.title).some((w) => words(event.title).includes(w)));
    const photo = take(wide(near)) ?? take(others) ?? take(wide(latest));
    if (!photo) return;
    slides.push({
      key: event.id,
      id: 'rendez-vous',
      look: 'photo',
      photo,
      event,
      first: i === 0,
    });
  });

  if (guide?.name && guide.photoUrl) {
    slides.push({
      key: 'guide',
      id: 'guide',
      look: 'portrait',
      photo: { url: guide.photoUrl, alt: '' },
      guide: guide.name,
    });
  }
  if (latest && albumPhoto && albumPhoto !== first) {
    slides.push({ key: 'album', id: 'album', look: 'photo', photo: albumPhoto, album: latest });
  }
  return slides;
}
