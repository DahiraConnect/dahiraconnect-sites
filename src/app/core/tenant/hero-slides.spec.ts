import type { Album, DahiraEvent, Photo } from '../models';
import { heroSlides } from './hero-slides';

const photo = (url: string, width = 1280, height = 960): Photo => ({ url, alt: url, width, height });
const album = (title: string, date: string, photos: Photo[]): Album => ({
  id: title,
  slug: title,
  title,
  date,
  kind: 'photos',
  photos,
});
const event = { id: 'e', slug: 'e', title: 'Conférence annuelle', startsAt: '2027-02-14T10:00:00Z', place: '' } as DahiraEvent;
const albums = [
  album('Conférence 2026', '2026-02-22', [photo('conf')]),
  album('Ziar 2026', '2026-12-20', [photo('haute', 960, 1280), photo('ziar')]),
  album('Gamou 2026', '2026-08-25', [photo('gamou')]),
];
const urls = (list: ReturnType<typeof heroSlides>) => list.map((s) => `${s.id}:${s.photo.url}`);

describe('heroSlides', () => {
  it('le dahira, le prochain rendez-vous, le dernier album, chacun sa photo', () => {
    expect(urls(heroSlides({}, albums, [event]))).toEqual(['dahira:gamou', 'rendez-vous:conf', 'album:ziar']);
  });

  it('la photo choisie dans le bureau passe en premier', () => {
    expect(heroSlides({ photo: { url: 'choix', alt: '' } }, albums, [event])[0].photo.url).toBe('choix');
  });

  it('sans rendez-vous : pas de diapo vide', () => {
    expect(heroSlides({}, albums).map((s) => s.id)).toEqual(['dahira', 'album']);
  });

  it('jamais deux fois la même photo', () => {
    expect(urls(heroSlides({}, [albums[1]], [event]))).toEqual(['dahira:ziar']);
  });

  it('aucune photo en largeur : aucune diapo', () => {
    expect(heroSlides({}, [album('A', '2026-01-01', [photo('h', 900, 1200)])], [event])).toEqual([]);
  });

  it('deux rendez-vous au plus, une photo de fond et jamais l’affiche', () => {
    const avec = (id: string) => ({ ...event, id, images: [photo(id, 850, 1280)] });
    const list = heroSlides({}, [...albums, album('Sortie', '2025-01-01', [photo('s')])], [avec('a'), avec('b'), avec('c')]);
    expect(list.map((s) => `${s.key}:${s.look}`)).toEqual(['dahira:photo', 'a:photo', 'b:photo', 'album:photo']);
    expect(list.slice(1, 3).map((s) => s.photo.url)).toEqual(['conf', 's']);
    expect(list[1].first).toBe(true);
    expect(list[2].first).toBe(false);
  });

  it('le guide a sa diapo seulement avec un nom et un portrait', () => {
    expect(heroSlides({}, albums, [], { name: 'G', photoUrl: '/g.webp' }).map((s) => s.id)).toEqual(['dahira', 'guide', 'album']);
    expect(heroSlides({}, albums, [], { name: 'G' }).map((s) => s.id)).toEqual(['dahira', 'album']);
  });
});
