import { Dahira, DahiraEvent } from '../models';

const absolute = (siteUrl: string, path?: string) => (path ? new URL(path, siteUrl).toString() : undefined);

/** schema.org Organization : le dahira (nom, logo, adresse, réseaux). */
export function organizationLd(dahira: Dahira, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: dahira.name,
    alternateName: dahira.nameArabic,
    url: siteUrl,
    logo: absolute(siteUrl, dahira.logoUrl),
    description: dahira.motto,
    foundingDate: dahira.foundedYear ? String(dahira.foundedYear) : undefined,
    foundingLocation: dahira.foundedPlace || undefined,
    telephone: dahira.contact.phone || undefined,
    address: { '@type': 'PostalAddress', addressLocality: dahira.contact.address, addressCountry: 'SN' },
    sameAs: (dahira.social ?? []).map((s) => s.url),
  };
}

/** schema.org Event : un rendez-vous du dahira (date seule si l'heure est à confirmer). */
export function eventLd(event: DahiraEvent, dahira: Dahira, siteUrl: string) {
  const day = (iso: string) => iso.slice(0, 10);
  const start = event.timeTbc ? day(event.startsAt) : event.startsAt;
  // Google attend une fin : sans heure de fin connue, l'événement tient sur la journée de son début.
  const end = event.endsAt ? (event.timeTbc ? day(event.endsAt) : event.endsAt) : day(event.startsAt);
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: start,
    endDate: end,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: event.place, address: { '@type': 'PostalAddress', addressLocality: event.place, addressCountry: 'SN' } },
    image: (event.images ?? []).map((img) => absolute(siteUrl, img.url)),
    description: event.description,
    url: absolute(siteUrl, `/agenda/${event.slug}/`),
    organizer: { '@type': 'Organization', name: dahira.name, url: siteUrl },
    // Le dahira anime lui-même ses rendez-vous (chants, causeries).
    performer: { '@type': 'PerformingGroup', name: dahira.name, url: siteUrl },
  };
}
