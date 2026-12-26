import type { TenantBundle } from '../data/tenant-bundle';
import { newerBundle } from './live-content';

const event = { id: 'e1', slug: 'e1', title: 'Ziar' };
const current = { version: 3, dahira: { name: 'A' }, events: [event], albums: [], quiz: { intro: 'vieux', themes: [] } } as unknown as TenantBundle;
const answers = (...list: object[]) => {
  const spy = spyOn(window, 'fetch');
  spy.and.returnValues(...list.map((x) => Promise.resolve(new Response(JSON.stringify([x])))));
  return spy;
};
const light = (version: number, title = 'Ziar') => ({ version, events: [{ id: 'x', slug: 'e1', data: { id: 'e1', title, slug: 'e1' } }], albums: [] });

describe('contenu publié depuis le bureau', () => {
  it('ne relit pas tout si rien n’a changé', async () => {
    const same = { ...current, events: [{ id: 'e1', title: 'Ziar', slug: 'e1' }] } as unknown as TenantBundle;
    const fetch = answers(light(3));
    expect(await newerBundle('a', same)).toBeNull();
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('prend un événement modifié', async () => {
    answers(light(3, 'Gamou'));
    const b = await newerBundle('a', current);
    expect(b?.events[0].title).toBe('Gamou');
    expect(b?.quiz?.intro).toBe('vieux');
  });

  it('relit tout si la version a changé', async () => {
    answers(light(4), { dahira: { name: 'B' }, content: {}, board: {}, quiz: { intro: 'neuf', themes: [] } });
    const b = await newerBundle('a', current);
    expect([b?.dahira.name, b?.quiz?.intro, b?.version]).toEqual(['B', 'neuf', 4]);
  });
});
