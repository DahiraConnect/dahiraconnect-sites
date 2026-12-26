import { downloadHref, fileSlug } from './download-image';

describe('téléchargement des images', () => {
  it('donne un nom de fichier simple', () => {
    expect(fileSlug('Gamou Tivaoune 2026')).toBe('gamou-tivaoune-2026');
    expect(fileSlug('Fête à Yeumbeul !')).toBe('fete-a-yeumbeul');
    expect(fileSlug('العربية')).toBe('image');
  });

  it('demande le téléchargement à Supabase, garde les autres liens', () => {
    expect(downloadHref('https://x.supabase.co/storage/v1/object/public/a.webp', 'gamou')).toBe(
      'https://x.supabase.co/storage/v1/object/public/a.webp?download=gamou',
    );
    expect(downloadHref('/assets/a.webp', 'gamou')).toBe('/assets/a.webp');
  });
});
