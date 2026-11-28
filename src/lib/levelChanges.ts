/*
  Co se mezi úrovněmi mění: automatické porovnání textu úrovně s předchozí úrovní.
  Čeština silně skloňuje, proto se slova porovnávají podle společného začátku (viz sameWord);
  běžná spojovací slova se nezvýrazňují. Je to vodítko pro čtení, ne odborný výklad.
*/

const STOP = new Set(('a i o u v ve s se z ze k ke na do je jsou to tak aby by bych při pro po od za či nebo jako jejich jeho své svou svůj svých svým '
  + 'mi mě mé mou mým jim již už také ale však které který která jak jaké jsem zda jich jim jej ji je-li tom tomu toho tím ten tento že').split(' '));

const WORD = /[\p{L}\p{N}/-]+/gu;
const lower = (word: string) => word.toLocaleLowerCase('cs-CZ');
/* Dva tvary považujeme za totéž slovo, když sdílejí začátek: aspoň 3 písmena, u delších slov až 5
   (žáky/žákům, chyby/chybou, ověřit/ověřitelné). Předpona „ne-“ význam mění, takže ji necháváme rozlišit. */
function sameWord(a: string, b: string) {
  const x = lower(a);
  const y = lower(b);
  if (x === y) return true;
  const need = Math.min(5, Math.min(x.length, y.length) - 1);
  if (need < 3) return false;
  return x.slice(0, need) === y.slice(0, need);
}
const contains = (words: string[], word: string) => words.some((other) => sameWord(other, word));
const MAX_REMOVED = 5;
const meaningful = (word: string) => !STOP.has(lower(word)) && !/^\d+$/.test(word);

export interface Segment { text: string; added: boolean }
export interface LevelChange { segments: Segment[]; removed: string[] }

export function levelChanges(levels: string[]): LevelChange[] {
  return levels.map((text, index) => {
    if (index === 0) return { segments: [{ text, added: false }], removed: [] };
    const previous = levels[index - 1];
    const previousWords = [...previous.matchAll(WORD)].map((match) => match[0]);
    const currentWords = [...text.matchAll(WORD)].map((match) => match[0]);

    const segments: Segment[] = [];
    let cursor = 0;
    for (const match of text.matchAll(WORD)) {
      const word = match[0];
      if (!meaningful(word) || contains(previousWords, word)) continue;
      const start = match.index!;
      if (start > cursor) segments.push({ text: text.slice(cursor, start), added: false });
      segments.push({ text: word, added: true });
      cursor = start + word.length;
    }
    if (cursor < text.length) segments.push({ text: text.slice(cursor), added: false });
    /* Sousední zvýrazněná slova spojíme i s mezerou mezi nimi, aby se zvýraznění četlo jako fráze. */
    const merged: Segment[] = [];
    for (const segment of segments) {
      const last = merged[merged.length - 1];
      const beforeLast = merged[merged.length - 2];
      if (segment.added && last && !last.added && /^\s+$/.test(last.text) && beforeLast?.added) {
        merged.pop();
        beforeLast.text += last.text + segment.text;
      } else {
        merged.push({ ...segment });
      }
    }

    const removed: string[] = [];
    for (const word of previousWords) {
      if (meaningful(word) && !contains(currentWords, word) && !contains(removed, word)) removed.push(word);
    }
    /* Dlouhý seznam ubylých slov znamená, že je úroveň celá přeformulovaná: pak by byl jen šumem. */
    return { segments: merged, removed: removed.length <= MAX_REMOVED ? removed : [] };
  });
}
