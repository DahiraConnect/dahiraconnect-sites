/** Nom de fichier lisible : « Gamou Tivaoune 2026 » → « gamou-tivaoune-2026 » */
export const fileSlug = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'image';

/** Lien direct ; une image de Supabase ne se télécharge que si on le lui demande (`?download=`). */
export const downloadHref = (url: string, name: string): string =>
  url.includes('/storage/v1/') ? `${url}${url.includes('?') ? '&' : '?'}download=${encodeURIComponent(name)}` : url;

/**
 * Image en JPEG : le WebP du site devient un autocollant sur WhatsApp
 * et ne s'ouvre pas sur les vieux téléphones. Renvoie null si ce n'est pas possible.
 */
async function toJpeg(url: string): Promise<Blob | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const bitmap = await createImageBitmap(await res.blob());
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#fff'; // le JPEG n'a pas de transparence
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    return await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.92));
  } catch {
    return null;
  }
}

/** Télécharge l'image, en JPEG si possible, sinon telle quelle. */
export async function downloadImage(url: string, title: string): Promise<void> {
  const name = fileSlug(title);
  const blob = await toJpeg(url);
  if (blob) saveBlob(blob, `${name}.jpg`);
  else save(downloadHref(url, name), name);
}

/** iPhone et iPad : une seule fenêtre « Enregistrer les images », au lieu d'une question par photo. */
const isApple = () => /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/**
 * Prépare toutes les photos d'un album, une par une (réseau lent, petite mémoire).
 * Sur iPhone, renvoie les fichiers à enregistrer d'un seul geste ; ailleurs, chaque photo
 * est enregistrée dès qu'elle est prête et la liste renvoyée est vide.
 */
export async function downloadAll(
  urls: string[],
  title: string,
  progress: (done: number) => void,
): Promise<{ files: File[]; failed: number }> {
  const slug = fileSlug(title);
  const share = isApple() && !!navigator.canShare?.({ files: [new File([], 'a.jpg', { type: 'image/jpeg' })] });
  const files: File[] = [];
  let failed = 0;
  for (const [i, url] of urls.entries()) {
    const name = `${slug}-${i + 1}.jpg`;
    const blob = await toJpeg(url);
    if (!blob) failed++;
    else if (share) files.push(new File([blob], name, { type: 'image/jpeg' }));
    else {
      saveBlob(blob, name);
      // Laisse le navigateur enregistrer avant la photo suivante
      await new Promise((r) => setTimeout(r, 350));
    }
    progress(i + 1);
  }
  return { files, failed };
}

function saveBlob(blob: Blob, name: string): void {
  const href = URL.createObjectURL(blob);
  save(href, name);
  setTimeout(() => URL.revokeObjectURL(href), 10_000);
}

function save(href: string, name: string): void {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  a.click();
}
