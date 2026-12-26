import { keywordExtras } from "@/data/keywordExtras";
import { keywordPages, keywordsByFamily, type KeywordPage } from "@/data/keywords";
import { groupsForProduct, groupsForSlices, hasWords, normaliseQuery, type CatalogueItem } from "@/lib/catalogueItems";

export const itemsForGuide = (slug: string): CatalogueItem[] =>
  groupsForSlices(keywordExtras[slug]?.catalogue ?? []).flatMap((g) => g.items);

/** Guides that cover something in this product's catalogue, the closest match first. */
export function guidesForProduct(productCode: string, familyId: string): KeywordPage[] {
  const items = new Set(groupsForProduct(productCode).flatMap((g) => g.items));
  if (items.size === 0) return (keywordsByFamily[familyId] ?? []).slice(0, 5);
  return keywordPages
    .map((k) => ({ k, shared: itemsForGuide(k.slug).filter((i) => items.has(i)).length }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 6)
    .map((x) => x.k);
}

const guideNames = keywordPages.map((k) => ({
  k,
  names: [k.term, ...k.keywords, ...(keywordExtras[k.slug]?.alsoCalled ?? [])].map(normaliseQuery),
}));

/** How much of the catalogue a guide covers, so "t-slot nut" opens T-Nuts before all profile accessories. */
const breadth = new Map(keywordPages.map((k) => [k.slug, itemsForGuide(k.slug).length || Infinity]));
const narrower = (a: KeywordPage, b: KeywordPage) => (breadth.get(a.slug) === breadth.get(b.slug) ? 0 : breadth.get(a.slug)! - breadth.get(b.slug)!);

/** Guides with a name containing every word; an exact name ranks first, then the more specific guide. `words` is normalised. */
export function searchGuides(words: string): { guide: KeywordPage; exact: boolean }[] {
  if (words.length < 2) return [];
  return guideNames
    .filter((g) => g.names.some((n) => hasWords(n, words)))
    .map((g) => ({ guide: g.k, exact: g.names.includes(words), first: normaliseQuery(g.k.term) === words }))
    .sort((a, b) => Number(b.first) - Number(a.first) || Number(b.exact) - Number(a.exact) || (a.exact && b.exact ? narrower(a.guide, b.guide) : 0));
}

/** Every word used in a product or guide name, for correcting spelling. */
const vocabulary = new Set(guideNames.flatMap((g) => g.names).join(" ").split(/[^a-z]+/).filter((w) => w.length >= 4));

function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** "timming belt" → "timing belt"; null when nothing is close. Only used after a search finds nothing. */
export function correctSpelling(words: string): string | null {
  let changed = false;
  const fixed = words.split(" ").map((w) => {
    if (!/^[a-z]{4,}$/.test(w) || vocabulary.has(w)) return w;
    // Four-letter words sit too close to unrelated ones, so only a missing letter is repaired.
    const near = [...vocabulary]
      .filter((v) => v[0] === w[0] && (w.length > 4 || v.length === 5))
      .map((v) => ({ v, d: distance(w, v) }))
      .filter((x) => x.d <= (w.length >= 7 ? 2 : 1))
      .sort((a, b) => a.d - b.d || Math.abs(a.v.length - w.length) - Math.abs(b.v.length - w.length))[0];
    if (near) changed = true;
    return near?.v ?? w;
  });
  return changed ? fixed.join(" ") : null;
}
