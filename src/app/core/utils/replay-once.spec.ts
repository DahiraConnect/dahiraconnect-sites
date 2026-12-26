import { TestBed } from '@angular/core/testing';
import { replayOnce } from './replay-once';

describe('replayOnce', () => {
  const w = window as unknown as { _ejsas?: Record<string, { q: { event: Event }[] }> };
  afterEach(() => delete w._ejsas);

  it('retire de la file le toucher déjà servi, garde les autres', async () => {
    const q: { event: Event }[] = [];
    w._ejsas = { ng: { q } };
    TestBed.runInInjectionContext(() => replayOnce());
    const tap = (ready: boolean) => {
      const button = document.createElement('button');
      if (ready) Object.assign(button, { __jsaction_fns: new Map([['click', []]]) });
      document.body.appendChild(button);
      const event = new MouseEvent('click', { bubbles: true });
      q.push({ event });
      button.dispatchEvent(event);
      button.remove();
      return event;
    };
    tap(true);
    const early = tap(false);
    await new Promise((r) => setTimeout(r, 5));
    expect(q.map((x) => x.event)).toEqual([early]);
  });
});
