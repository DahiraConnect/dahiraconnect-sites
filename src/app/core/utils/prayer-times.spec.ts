import { CITIES, addDays, cityFor, fmtMinutes, fmtWait, nextPrayer, prayerDay, prayerText, prayerTimes } from './prayer-times';

const toMin = (s: string) => +s.slice(0, 2) * 60 + +s.slice(3);
const order = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;

describe('heures de prière', () => {
  // Référence : aladhan.com, méthode Ligue islamique mondiale, relevée le 26/12/2026
  const reference: [string, number, number, string, string][] = [
    ['Dakar', 14.6937, -17.4441, '2026-12-26', '06:16 07:32 13:10 16:24 18:48 20:00'],
    ['Dakar', 14.6937, -17.4441, '2027-06-21', '05:21 06:42 13:12 16:37 19:42 20:57'],
    ['Dakar', 14.6937, -17.4441, '2027-03-20', '06:03 07:14 13:17 16:37 19:21 20:28'],
    ['Touba', 14.8667, -15.8833, '2026-12-26', '06:10 07:27 13:04 16:17 18:42 19:54'],
    ['Touba', 14.8667, -15.8833, '2027-06-21', '05:15 06:35 13:05 16:31 19:36 20:51'],
    ['Ziguinchor', 12.5833, -16.2719, '2026-12-26', '06:08 07:24 13:06 16:22 18:47 19:59'],
    ['Ziguinchor', 12.5833, -16.2719, '2027-06-21', '05:22 06:41 13:07 16:33 19:33 20:47'],
  ];
  for (const [name, lat, lng, day, expected] of reference) {
    it(`suit la référence à une minute près : ${name}, ${day}`, () => {
      const r = prayerDay(day, { lat, lng });
      const got: Record<string, number> = { sunrise: r.sunrise };
      for (const p of r.prayers) got[p.id] = p.minutes;
      expected.split(' ').forEach((time, i) => {
        expect(Math.abs(got[order[i]] - toMin(time)))
          .withContext(`${order[i]} : ${fmtMinutes(got[order[i]])} au lieu de ${time}`)
          .toBeLessThanOrEqual(1);
      });
    });
  }

  it('donne cinq heures dans l’ordre, chaque jour et dans chaque ville', () => {
    for (const city of CITIES) {
      for (let i = 0; i < 366; i += 7) {
        const m = prayerDay(addDays('2027-01-01', i), city).prayers.map((p) => p.minutes);
        expect(m.every((v, j) => Number.isInteger(v) && v < 1440 && (j === 0 || v > m[j - 1]))).toBeTrue();
      }
    }
  });

  it('suit le calendrier publié, avec l’écart de la ville, puis revient au calcul', () => {
    const city = (id: string) => CITIES.find((c) => c.id === id)!;
    const times = (day: string, id: string) =>
      prayerTimes(day, city(id)).prayers.map((p) => fmtMinutes(p.minutes)).join(' ');
    expect(times('2026-12-25', 'dakar')).toBe('06:18 06:33 14:15 16:45 18:56 19:56');
    expect(times('2026-12-31', 'yeumbeul')).toBe('06:18 06:33 14:15 16:45 18:56 19:56');
    expect(times('2026-12-26', 'tambacounda')).toBe('06:03 06:18 14:00 16:30 18:41 19:41');
    expect(prayerTimes('2026-12-26', city('touba')).calendar).toBeUndefined();
    expect(prayerTimes('2027-01-01', city('dakar')).prayers.length).toBe(5);
    expect(prayerTimes('2026-12-24', city('dakar')).calendar).toBeUndefined();
  });

  it('annonce la prochaine prière, « c’est l’heure », puis le lendemain', () => {
    const at = (time: string) => {
      const n = nextPrayer(new Date(`${time}:00Z`), CITIES[0]);
      return `${n.prayer.wolof} ${fmtWait(n.wait)}`;
    };
    expect(at('2026-12-26T14:30')).toBe('Takussan dans 2 h 15');
    expect(at('2026-12-26T16:44')).toBe('Takussan dans 1 min');
    expect(at('2026-12-26T16:45')).toBe('Takussan C’est l’heure');
    expect(at('2026-12-26T16:55')).toBe('Timis dans 2 h 01');
    expect(at('2026-12-26T23:18')).toBe('Fadjr dans 7 h');
    expect(at('2026-12-31T23:00')).toContain('Fadjr dans 7 h 1');
  });

  it('trouve la ville du dahira', () => {
    expect(cityFor('Yeumbeul, Dakar').id).toBe('yeumbeul');
    expect(cityFor(undefined, 'THIES').id).toBe('thies');
    expect(cityFor('Keur Massar').id).toBe('keur-massar');
    expect(cityFor('Paris').id).toBe('dakar');
  });

  it('change d’année et écrit le texte partagé', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    const text = prayerText('Samedi 26 décembre 2026', 'Dakar', prayerDay('2026-12-26', CITIES[0]));
    expect(text).toContain('Tisbar (Dohr) : 13:');
  });
});
