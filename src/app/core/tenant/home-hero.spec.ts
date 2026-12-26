import { homeHero } from './home-hero';
import type { Dahira } from '../models';

const base: Pick<Dahira, 'apparence' | 'logoUrl' | 'join' | 'contact'> = {
  logoUrl: '/logo.webp',
  join: { mode: 'chat', whatsappNumber: '221770000000', prefilledMessage: '' },
  contact: { address: '', phone: '+221 77 000 00 00' },
};
const ctx = { hasNextEvent: true, hasSupport: true, hasQuiz: true };
const ids = (h: ReturnType<typeof homeHero>) => h.actions.map((a) => a.id);

describe('homeHero', () => {
  it('sans choix : médaillon et « Écouter une leçon »', () => {
    const h = homeHero(base, ctx);
    expect(h.model).toBe('medaillon');
    expect(ids(h)).toEqual(['apprendre']);
  });

  it('sans choix ni leçon : « Nous rejoindre »', () => {
    expect(ids(homeHero(base, { ...ctx, hasQuiz: false }))).toEqual(['rejoindre']);
  });

  it('prend « Simple » sans logo', () => {
    expect(homeHero({ ...base, logoUrl: '/assets/logo-attente.svg' }, ctx).model).toBe('simple');
  });

  it('montre la photo plein écran choisie, avec sa position', () => {
    const h = homeHero(
      { ...base, apparence: { haut: { modele: 'plein', photo: { url: 'https://x/p.webp' }, position: 'centre' } } },
      ctx,
    );
    expect(h.model).toBe('plein');
    expect(h.photo?.url).toBe('https://x/p.webp');
    expect(h.position).toBe('centre');
  });

  it('retombe sur le médaillon quand la photo manque', () => {
    expect(homeHero({ ...base, apparence: { haut: { modele: 'cote' } } }, ctx).model).toBe('medaillon');
  });

  it('retombe sur le médaillon sans rendez-vous à venir', () => {
    const h = homeHero({ ...base, apparence: { haut: { modele: 'rdv' } } }, { ...ctx, hasNextEvent: false });
    expect(h.model).toBe('medaillon');
  });

  it('reprend le rendez-vous en tête de l’ancien thème Événementiel', () => {
    expect(homeHero({ ...base, apparence: { style: 'evenementiel' } }, ctx).model).toBe('rdv');
  });

  it('montre les diapos s’il y a des photos, sinon le médaillon', () => {
    const d = { ...base, apparence: { haut: { modele: 'diapos' as const } } };
    expect(homeHero(d, { ...ctx, hasPhotos: true }).model).toBe('diapos');
    expect(homeHero(d, ctx).model).toBe('medaillon');
  });

  it('garde deux boutons au plus, sans doublon ni bouton impossible', () => {
    const h = homeHero(
      {
        ...base,
        contact: { address: '', phone: '' },
        apparence: { haut: { boutons: ['appeler', 'agenda', 'agenda', 'soutenir', 'histoire'] } },
      },
      ctx,
    );
    expect(ids(h)).toEqual(['agenda', 'soutenir']);
  });

  it('retire « Soutenir » et « Apprendre » quand il n’y a rien derrière', () => {
    const h = homeHero(
      { ...base, apparence: { haut: { boutons: ['soutenir', 'apprendre'] } } },
      { ...ctx, hasSupport: false, hasQuiz: false },
    );
    expect(ids(h)).toEqual(['rejoindre']);
  });

  it('appelle le numéro du bouton « Rejoindre » en priorité', () => {
    const h = homeHero(
      {
        ...base,
        join: { ...base.join, callNumber: '+221 78 111 22 33' },
        apparence: { haut: { boutons: ['appeler'] } },
      },
      ctx,
    );
    expect(h.actions[0].href).toBe('tel:+221781112233');
  });
});
