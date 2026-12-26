/** Un prix, un guillemet : ces espaces ne doivent jamais couper la ligne (« 4 000 | F CFA »). */
export function unbreakable(text: string): string {
  if (text.includes('://')) return text;
  return text
    .replace(/« /g, '«\u00a0')
    .replace(/ ([»:;?!])/g, '\u00a0$1')
    .replace(/(\d) (?=(?:\d{3}[ \u00a0])*(?:\d{3}[ \u00a0])?F(?:CFA)?(?!\p{L}))/gu, '$1\u00a0')
    .replace(/\bF CFA\b/g, 'F\u00a0CFA');
}

/** La même règle sur tous les textes d'un contenu. Rend une copie. */
export function unbreakableDeep<T>(value: T): T {
  if (typeof value === 'string') return unbreakable(value) as T;
  if (Array.isArray(value)) return value.map((v) => unbreakableDeep(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, unbreakableDeep(v)])) as T;
  }
  return value;
}
