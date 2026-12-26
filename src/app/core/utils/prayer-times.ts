/**
 * Entrée de l'heure des prières, calculée sur l'appareil (aucun service extérieur).
 * Ligue islamique mondiale : Fajr à 18°, Icha à 17° sous l'horizon ; Asr : ombre égale à l'objet.
 * Le Sénégal est à UTC+0 toute l'année : les minutes UTC sont l'heure locale.
 */
export type PrayerId = 'fajr' | 'sobh' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface City {
  id: string;
  name: string;
  lat: number;
  lng: number;
  /** Autres noms reconnus dans l'adresse du dahira */
  aliases?: string[];
  /** Agglomération de Dakar : mêmes heures que Dakar */
  suburb?: boolean;
}

export interface Prayer {
  id: PrayerId;
  name: string;
  wolof: string;
  /** Minutes depuis minuit */
  minutes: number;
}

export interface PrayerDay {
  prayers: Prayer[];
  sunrise: number;
}

export const CITIES: readonly City[] = [
  { id: 'dakar', name: 'Dakar', lat: 14.6937, lng: -17.4441 },
  { id: 'bakel', name: 'Bakel', lat: 14.905, lng: -12.457 },
  { id: 'bignona', name: 'Bignona', lat: 12.81, lng: -16.226 },
  { id: 'diourbel', name: 'Diourbel', lat: 14.655, lng: -16.231 },
  { id: 'fatick', name: 'Fatick', lat: 14.339, lng: -16.411 },
  { id: 'guediawaye', name: 'Guédiawaye', lat: 14.776, lng: -17.395, suburb: true },
  { id: 'kaffrine', name: 'Kaffrine', lat: 14.106, lng: -15.551 },
  { id: 'kaolack', name: 'Kaolack', lat: 14.152, lng: -16.073 },
  { id: 'kedougou', name: 'Kédougou', lat: 12.557, lng: -12.175 },
  { id: 'keur-massar', name: 'Keur Massar', lat: 14.783, lng: -17.311, suburb: true },
  { id: 'kolda', name: 'Kolda', lat: 12.884, lng: -14.95 },
  { id: 'linguere', name: 'Linguère', lat: 15.395, lng: -15.119 },
  { id: 'louga', name: 'Louga', lat: 15.614, lng: -16.225 },
  { id: 'matam', name: 'Matam', lat: 15.656, lng: -13.255 },
  { id: 'mbour', name: 'Mbour', lat: 14.42, lng: -16.964 },
  { id: 'pikine', name: 'Pikine', lat: 14.755, lng: -17.391, suburb: true },
  { id: 'podor', name: 'Podor', lat: 16.652, lng: -14.959 },
  { id: 'richard-toll', name: 'Richard-Toll', lat: 16.462, lng: -15.7 },
  { id: 'rufisque', name: 'Rufisque', lat: 14.716, lng: -17.273, suburb: true },
  { id: 'saint-louis', name: 'Saint-Louis', lat: 16.033, lng: -16.489, aliases: ['ndar'] },
  { id: 'sedhiou', name: 'Sédhiou', lat: 12.708, lng: -15.557 },
  { id: 'tambacounda', name: 'Tambacounda', lat: 13.771, lng: -13.667 },
  { id: 'thies', name: 'Thiès', lat: 14.791, lng: -16.926 },
  { id: 'tivaouane', name: 'Tivaouane', lat: 14.952, lng: -16.822 },
  { id: 'touba', name: 'Touba', lat: 14.866, lng: -15.883, aliases: ['mbacke'] },
  { id: 'yeumbeul', name: 'Yeumbeul', lat: 14.772, lng: -17.351, suburb: true },
  { id: 'ziguinchor', name: 'Ziguinchor', lat: 12.583, lng: -16.272 },
];

const plain = (s: string) =>
  ` ${s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]+/g, ' ')
    .trim()} `;

/** Ville du dahira d'après ses textes (ville, adresse…), dans l'ordre donné ; Dakar en dernier recours. */
export function cityFor(...texts: (string | undefined)[]): City {
  for (const text of texts) {
    if (!text) continue;
    const words = plain(text);
    const found = CITIES.filter((c) =>
      [c.name, ...(c.aliases ?? [])].some((n) => words.includes(plain(n))),
    );
    // « Yeumbeul, Dakar » : la ville la plus précise l'emporte sur Dakar.
    if (found.length) return found.find((c) => c.id !== 'dakar') ?? found[0];
  }
  return CITIES[0];
}

/** Au-delà, la position n'est pas au Sénégal (ou tout proche). */
const MAX_DISTANCE_KM = 120;

/** Ville de la liste la plus proche d'une position ; null si elle est trop loin. */
export function nearestCity(lat: number, lng: number): City | null {
  const km = (c: City) => Math.hypot((c.lat - lat) * 111, (c.lng - lng) * 107);
  const nearest = CITIES.reduce((a, b) => (km(b) < km(a) ? b : a));
  return km(nearest) <= MAX_DISTANCE_KM ? nearest : null;
}

const RAD = Math.PI / 180;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);

/** Déclinaison du soleil (degrés) et équation du temps (heures) au jour julien donné. */
function sun(jd: number): { decl: number; eqt: number } {
  const d = jd - 2451545;
  const g = 357.529 + 0.98560028 * d;
  const q = 280.459 + 0.98564736 * d;
  const l = q + 1.915 * sin(g) + 0.02 * sin(2 * g);
  const e = 23.439 - 0.00000036 * d;
  const ra = Math.atan2(cos(e) * sin(l), cos(l)) / RAD / 15;
  const eqt = q / 15 - ra;
  return {
    decl: Math.asin(sin(e) * sin(l)) / RAD,
    eqt: eqt - 24 * Math.round(eqt / 24),
  };
}

/** Horaires d'un jour ('AAAA-MM-JJ') dans une ville du Sénégal. */
export function prayerDay(day: string, city: Pick<City, 'lat' | 'lng'>): PrayerDay {
  const jd = Date.parse(`${day}T00:00:00Z`) / 86_400_000 + 2440587.5;
  const at = (hour: number) => sun(jd + hour / 24);
  const noon = (hour: number) => 12 - city.lng / 15 - at(hour).eqt;
  /** Heure où le soleil est à `altitude` degrés, avant (-1) ou après (1) midi. */
  const when = (altitude: (decl: number) => number, side: 1 | -1, guess: number) => {
    let hour = guess;
    for (let i = 0; i < 3; i++) {
      const { decl } = at(hour);
      const c = (sin(altitude(decl)) - sin(city.lat) * sin(decl)) / (cos(city.lat) * cos(decl));
      hour = noon(hour) + (side * Math.acos(c)) / RAD / 15;
    }
    return hour;
  };
  const asrAltitude = (decl: number) =>
    Math.atan(1 / (1 + Math.tan(Math.abs(city.lat - decl) * RAD))) / RAD;
  const min = (hour: number) => Math.round(hour * 60);

  return {
    sunrise: min(when(() => -0.833, -1, 7)),
    prayers: [
      { id: 'fajr', name: 'Fajr', wolof: 'Fadjr', minutes: min(when(() => -18, -1, 6)) },
      { id: 'dhuhr', name: 'Dohr', wolof: 'Tisbar', minutes: min(noon(13)) },
      { id: 'asr', name: 'Asr', wolof: 'Takussan', minutes: min(when(asrAltitude, 1, 16)) },
      { id: 'maghrib', name: 'Maghrib', wolof: 'Timis', minutes: min(when(() => -0.833, 1, 19)) },
      { id: 'isha', name: 'Icha', wolof: 'Guéé', minutes: min(when(() => -17, 1, 20)) },
    ],
  };
}

/** Heures suivies par les mosquées au Sénégal, tirées des horaires publiés (2017, 2018, 2026). */
const TISBAR = 14 * 60 + 15;
const TAKUSSAN = 16 * 60 + 45;
const TAKUSSAN_LATE = 17 * 60;
/** Du 20 février (constaté) au 30 septembre (supposé : aucun relevé entre mars et novembre). */
const isLateSeason = (day: string) => day.slice(5) >= '02-20' && day.slice(5) <= '09-30';
/** Timis est annoncé 7 minutes après le coucher du soleil, Guéé une heure après Timis. */
const TIMIS_DELAY = 7;
const GUEE_DELAY = 60;
const SOUBBAH_DELAY = 15;

/** Heures du jour telles que les mosquées les annoncent, sans saisie : soleil du jour et usages du pays. */
export function prayerTimes(day: string, city: City): PrayerDay {
  const dakar = CITIES[0];
  const { sunrise, prayers } = prayerDay(day, city.suburb ? dakar : city);
  const [fajr, dhuhr, asr, maghrib, isha] = prayers;
  // Heures fixes à Dakar ; ailleurs, décalées comme le soleil (Tambacounda : -15 min).
  const shift = Math.round(city.suburb ? 0 : (dakar.lng - city.lng) * 4);
  const timis = maghrib.minutes + TIMIS_DELAY;
  return {
    sunrise,
    prayers: [
      fajr,
      { id: 'sobh', name: 'Sobh', wolof: 'Soubbah', minutes: fajr.minutes + SOUBBAH_DELAY },
      { ...dhuhr, minutes: TISBAR + shift },
      { ...asr, minutes: (isLateSeason(day) ? TAKUSSAN_LATE : TAKUSSAN) + shift },
      { ...maghrib, minutes: timis },
      { ...isha, minutes: timis + GUEE_DELAY },
    ],
  };
}

export interface NextPrayer {
  prayer: Prayer;
  /** Minutes à attendre ; 0 ou moins : c'est l'heure. */
  wait: number;
}

/** « C'est l'heure » reste affiché quelques minutes. */
const DUE_MINUTES = 10;

/** Prochaine prière ; après la dernière du jour, la première du lendemain. */
export function nextPrayer(now: Date, city: City): NextPrayer {
  const day = senegalDay(now);
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const today = prayerTimes(day, city).prayers.find((p) => p.minutes > minutes - DUE_MINUTES);
  if (today) return { prayer: today, wait: today.minutes - minutes };
  const first = prayerTimes(addDays(day, 1), city).prayers[0];
  return { prayer: first, wait: first.minutes + 1440 - minutes };
}

/** 135 → 'dans 2 h 15', 12 → 'dans 12 min', 0 → 'C’est l’heure' */
export function fmtWait(wait: number): string {
  if (wait <= 0) return 'C’est l’heure';
  if (wait < 60) return `dans ${wait} min`;
  const m = wait % 60;
  return `dans ${Math.floor(wait / 60)} h${m ? ` ${String(m).padStart(2, '0')}` : ''}`;
}

/** 376 → '06:16' */
export const fmtMinutes = (m: number) =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** Jour 'AAAA-MM-JJ' au Sénégal (UTC+0). */
export const senegalDay = (now = new Date()) => now.toISOString().slice(0, 10);

/** '2026-12-31' + 1 → '2027-01-01' */
export const addDays = (day: string, n: number) =>
  new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

/** Texte du partage, lisible même sans l'image. */
export function prayerText(date: string, city: string, day: PrayerDay): string {
  return [
    `*Heures de prière, ${city}*`,
    date,
    '',
    ...day.prayers.map((p) => `${p.wolof} (${p.name}) : ${fmtMinutes(p.minutes)}`),
  ].join('\n');
}
