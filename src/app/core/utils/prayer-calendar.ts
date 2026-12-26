/**
 * Calendriers de prière publiés au Sénégal, semaine par semaine (heures de Dakar).
 * Ils passent avant le calcul : ce sont les heures suivies par les mosquées.
 */
export interface CalendarWeek {
  from: string;
  to: string;
  label: string;
  times: { fajr: string; sobh: string; dhuhr: string; asr: string; maghrib: string; isha: string };
}

export const CALENDAR: readonly CalendarWeek[] = [
  {
    from: '2026-12-25',
    to: '2026-12-31',
    label: 'du 25 au 31 décembre 2026',
    times: { fajr: '06:18', sobh: '06:33', dhuhr: '14:15', asr: '16:45', maghrib: '18:56', isha: '19:56' },
  },
];

/** Minutes à ajouter aux heures de Dakar. Une ville absente n'a pas de règle publiée : calcul. */
export const CALENDAR_OFFSETS: Readonly<Record<string, number>> = {
  dakar: 0,
  // Agglomération de Dakar
  guediawaye: 0,
  'keur-massar': 0,
  pikine: 0,
  rufisque: 0,
  yeumbeul: 0,
  thies: -1,
  'saint-louis': -3,
  louga: -3,
  diourbel: -5,
  fatick: -6,
  kaolack: -6,
  ziguinchor: -7,
  kolda: -12,
  matam: -15,
  tambacounda: -15,
};
