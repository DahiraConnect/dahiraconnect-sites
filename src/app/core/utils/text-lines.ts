/** Une phrase d'une carte ; `lead` = ce qui se lit en premier (« Quand ? », « Le matin : »). */
export interface TextLine {
  lead?: string;
  text: string;
}

const START = '(?=[\\p{Lu}\\p{Lo}«\\d])';
// Fin de phrase, sauf après un chiffre (« 1. Astaghfirullah »). Pas de « lookbehind » : vieux iPhone.
const END = new RegExp(`([^\\d\\s][\\s\\u00a0]?[.?!؟])\\s+${START}`, 'gu');

/** Un texte de leçon, une phrase par ligne : plus facile à suivre qu'un bloc. */
export function textLines(text: string): TextLine[] {
  // Une citation reste entière
  const quotes: string[] = [];
  const safe = text.replace(/«[^»]*»/g, (q) => `«${quotes.push(q) - 1}»`);
  const back = (s: string) => s.replace(/«(\d+)»/g, (_, i) => quotes[+i]).trim();
  const parts = safe.replace(END, '$1\n').split('\n');

  const lines: TextLine[] = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();
    // Question courte + sa réponse : sur la même ligne, la question en gras
    if (/[?؟]$/.test(part) && part.length <= 60 && parts[i + 1]) {
      lines.push({ lead: back(part), text: back(parts[++i]) });
      continue;
    }
    const m = /^([^:(]{2,34}[\s\u00a0]?:)\s+(.+)$/u.exec(part);
    if (m) lines.push({ lead: back(m[1]), text: back(m[2]) });
    else if (part) lines.push({ text: back(part) });
  }
  return lines;
}
