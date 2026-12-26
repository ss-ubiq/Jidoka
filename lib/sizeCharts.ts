import rawCharts from "@/data/sizeCharts.json";
import { keywordPages, type KeywordPage } from "@/data/keywords";
import { catalogueItems, itemHref, type CatalogueItem } from "@/lib/catalogueItems";
import { itemsForGuide } from "@/lib/guides";

/** Size tables printed in the catalogues. Server only: the data file is large. */
type RawChart = { section: string; code: string; columns: string[]; rows: string[][]; total: number; materials: string[] };
export type SizeTable = RawChart & { title: string; codes: string[]; href: string };

/** Same order as catalogueItems; both come from the configurator (tested in search-coverage). */
export const sizeCharts = rawCharts as RawChart[];
const chartOf = new Map<CatalogueItem, RawChart>(catalogueItems.map((i, n) => [i, sizeCharts[n]]));

/** Rows shown on one page. More makes it slow on a phone without helping the reader. */
const PAGE_ROWS = 500;

// Each product type is charted on one page only: the most specific guide that covers it.
const itemsBySlug = new Map(keywordPages.map((k) => [k.slug, itemsForGuide(k.slug)]));
const owner = new Map<CatalogueItem, string>();
for (const [slug, items] of [...itemsBySlug].sort((a, b) => a[1].length - b[1].length)) {
  for (const i of items) if (!owner.has(i)) owner.set(i, slug);
}

/** Shares the page's rows out so that small tables stay whole and only long ones are cut. */
function share(totals: number[]): number[] {
  let left = PAGE_ROWS;
  const given = totals.map(() => 0);
  [...totals.keys()].sort((a, b) => totals[a] - totals[b]).forEach((n, i, order) => {
    given[n] = Math.min(totals[n], Math.max(8, Math.floor(left / (order.length - i))));
    left -= given[n];
  });
  return given;
}

export function sizeTablesFor(slug: string): SizeTable[] {
  const items = (itemsBySlug.get(slug) ?? []).filter((i) => owner.get(i) === slug && chartOf.get(i)!.rows.length > 1 && chartOf.get(i)!.columns.length > 1);
  const rows = share(items.map((i) => chartOf.get(i)!.rows.length));
  return items.map((i, n) => {
    const c = chartOf.get(i)!;
    return { ...c, rows: c.rows.slice(0, rows[n]), title: i.title, codes: i.codes, href: itemHref(i) };
  });
}

/** Pages with too few sizes to be worth a visit of their own get no chart. */
const MIN_ROWS = 10;
export const sizeChartPages: KeywordPage[] = keywordPages.filter((k) => sizeTablesFor(k.slug).reduce((n, t) => n + t.rows.length, 0) >= MIN_ROWS);
export const hasSizeChart = new Set(sizeChartPages.map((k) => k.slug));

/** The name buyers put before "size chart", where it differs from the guide's own title. */
const searchName: Record<string, string> = {
  "linear-guide-rails": "LM Guide",
  "linear-bearings": "LM Bearing",
  "coil-springs": "Compression Spring",
  "roller-bearings": "Roller Bearing",
  "pillow-block-bearings": "Pillow Block Bearing",
  casters: "Castor Wheel",
  "allen-bolts": "Allen Bolt",
  "eye-bolts": "Eye Bolt",
  "t-nuts": "T-Nut",
  "timing-belts-and-pulleys": "Timing Belt",
  "chain-and-sprockets": "Roller Chain & Sprocket",
  "open-end-timing-belts": "Open End Belt",
  "belt-pulleys": "Flat & Round Belt Pulley",
  "bevel-and-helical-gears": "Bevel & Helical Gear",
  "stand-posts-and-clamps": "Post & Rod Clamp",
  "aluminium-profile-accessories": "Aluminium Profile Bracket",
  "shock-absorbers-and-dampers": "Shock Absorber & Bumper",
  "washers-and-shims": "Washer & Shim",
  "o-rings-and-seals": "O-Ring",
  "hex-standoffs": "Hex Standoff",
  "speed-control-valves": "Speed Control Valve",
  "draw-latches": "Draw Latch",
  "oil-free-slide-plates": "Slide Plate",
};
const singular = (w: string) => w.replace(/(ch|sh)es$/, "$1").replace(/([^s])s$/, "$1");
export const chartName = (k: KeywordPage) =>
  searchName[k.slug] ?? k.term.split(" & ").map((p) => p.split(" ").map((w, i, a) => (i === a.length - 1 ? singular(w) : w)).join(" ")).join(" & ");
export const chartHref = (slug: string) => `/components/${slug}/size-chart`;
