import type { TenantBundle } from '../data/tenant-bundle';
import { unbreakableDeep } from '../utils/typo';

/** Logo neutre, tant que le dahira n'a pas mis le sien. */
export const DEFAULT_LOGO = '/assets/logo-attente.svg';

/**
 * Un site tout neuf n'a encore ni textes, ni logo, ni contact : on complète avec des valeurs
 * vides pour que chaque page s'affiche. Ce que le dahira a écrit n'est jamais remplacé.
 */
export function completeBundle(raw: TenantBundle): TenantBundle {
  const bundle = unbreakableDeep(raw);
  const d = bundle.dahira;
  const c = (bundle.content ?? {}) as Partial<TenantBundle['content']>;
  const name = d.name || 'Dahira';
  const charter = c.charter
    ? { ...c.charter, rules: c.charter.rules ?? [], schedule: c.charter.schedule ?? [] }
    : undefined;
  return {
    ...bundle,
    dahira: {
      ...d,
      name,
      shortName: d.shortName || name.replace(/^Dahira\s+/i, ''),
      motto: d.motto || name,
      ringText: d.ringText || `${name.toUpperCase()} •`,
      guideName: d.guideName ?? '',
      logoUrl: d.logoUrl || DEFAULT_LOGO,
      logoAlt: d.logoAlt || `Logo du ${name}`,
      theme: d.theme ?? {},
      contact: { ...d.contact, address: d.contact?.address ?? '', phone: d.contact?.phone ?? '' },
      join: {
        ...d.join,
        mode: d.join?.mode ?? 'chat',
        whatsappNumber: d.join?.whatsappNumber ?? '',
        prefilledMessage: d.join?.prefilledMessage ?? '',
      },
    },
    events: bundle.events ?? [],
    albums: bundle.albums ?? [],
    board: {
      people: bundle.board?.people ?? [],
      executive: bundle.board?.executive ?? [],
      commissions: bundle.board?.commissions ?? [],
    },
    content: {
      ...c,
      home: { ...c.home, aboutTitle: c.home?.aboutTitle ?? '', aboutText: c.home?.aboutText ?? '' },
      about: { ...c.about, heroTitle: c.about?.heroTitle ?? '', history: c.about?.history ?? [] },
      guide: {
        ...c.guide,
        intro: c.guide?.intro ?? '',
        bio: c.guide?.bio ?? '',
        lineageTitle: c.guide?.lineageTitle ?? '',
        lineageIntro: c.guide?.lineageIntro ?? '',
        lineage: c.guide?.lineage ?? [],
        didYouKnow: c.guide?.didYouKnow ?? '',
        sources: c.guide?.sources ?? '',
      },
      join: { ...c.join, intro: c.join?.intro ?? '', steps: (c.join?.steps ?? []).filter((s) => !!s?.trim()) },
      // Une charte vide n'est pas une charte : le lien ne s'affiche pas.
      charter: charter && (charter.rules.length || charter.schedule.length) ? charter : undefined,
    },
  };
}
