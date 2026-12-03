import { homeBlocks, siteStyle } from './site-style';

describe('siteStyle', () => {
  it('garde le thème choisi', () => {
    expect(siteStyle({ apparence: { style: 'sobre' } })).toBe('sobre');
  });

  it('donne « traditionnel » sans choix', () => {
    expect(siteStyle({})).toBe('traditionnel');
  });

  it('refuse un thème inconnu', () => {
    expect(siteStyle({ apparence: { style: 'rouge' as never } })).toBe('traditionnel');
  });
});

describe('homeBlocks', () => {
  it("garde l'ordre par défaut sans choix", () => {
    expect(homeBlocks({})).toEqual(['agenda', 'presentation', 'galerie', 'apprendre', 'soutien']);
  });

  it("suit l'ordre choisi et masque les blocs décochés", () => {
    expect(
      homeBlocks({
        apparence: {
          accueil: [
            { bloc: 'galerie', visible: true },
            { bloc: 'agenda', visible: true },
            { bloc: 'soutien', visible: false },
            { bloc: 'presentation', visible: true },
            { bloc: 'apprendre', visible: true },
          ],
        },
      }),
    ).toEqual(['galerie', 'agenda', 'presentation', 'apprendre']);
  });

  it('ajoute à la fin un bloc pas encore réglé et ignore les inconnus', () => {
    expect(
      homeBlocks({
        apparence: {
          accueil: [
            { bloc: 'soutien', visible: true },
            { bloc: 'soutien', visible: false },
            { bloc: 'pub' as never, visible: true },
          ],
        },
      }),
    ).toEqual(['soutien', 'agenda', 'presentation', 'galerie', 'apprendre']);
  });
});
