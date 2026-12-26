/**
 * AS ONE Corporation (Japan) range, sold through JIDOKA.
 *
 * Wording follows AS ONE's certification letter of 1 April 2025: JIDOKA is "importing and
 * reselling the products supplied on individual order basis by AS ONE Corporation" in India.
 * That letter does not say "authorized", and was valid for one year only, so do not claim
 * authorized status or cite the letter unless AS ONE issues a new one. Category and example names come from AXEL GLOBAL's publicly indexed listings and are not a complete
 * list. No AS ONE images, specs or item codes are published here: those need AS ONE's
 * own product data and written permission.
 */
export const asOne = {
  href: "/as-one",
  status: "AS ONE products in India",
  catalogueUrl: "https://www.axel-gl.com/en/asone/",
  summary:
    "JIDOKA imports and resells AS ONE Corporation (Japan) products in India: laboratory, measuring, testing and factory products, supplied to individual order.",
} as const;

export type AsOneCategory = { code: string; name: string; examples: string[] };

export const asOneCategories: AsOneCategory[] = [
  { code: "MI", name: "Measuring Instruments", examples: ["Oscilloscopes", "Multimeters", "Calibrators", "Pressure measurement", "Particle counters"] },
  { code: "FT", name: "Factory Work Tools & Supplies", examples: [] },
  { code: "AT", name: "Analyzers & Testing Equipment", examples: [] },
  { code: "LI", name: "Laboratory Instruments", examples: ["Heating & cooling", "Separation", "Dispensing", "Agitation", "Water purification", "Pumps", "Pulverization & mixing"] },
  { code: "LS", name: "Laboratory Supplies & Glassware", examples: [] },
  { code: "LF", name: "Laboratory Facilities & Furnishing", examples: ["Laboratory benches", "Chemical cabinets", "Clean benches", "Safety cabinets", "Fume hoods", "Glove boxes", "Desiccators"] },
  { code: "DE", name: "Delivery Equipment", examples: [] },
  { code: "MN", name: "Medical, Nursing & Care Products", examples: [] },
];

export const asOneQuoteHref = (name?: string) =>
  `/request-a-quote?ref=${encodeURIComponent(name ? `AS ONE · ${name}` : "AS ONE")}`;

/** Categories matching a site search; every category when the brand itself is searched. */
export function searchAsOne(query: string): AsOneCategory[] {
  const q = query.trim().toLowerCase();
  if (q.length < 3) return [];
  if (/\bas[\s-]?one\b|\baxel\b/.test(q)) return asOneCategories;
  return asOneCategories.filter((c) => [c.name, ...c.examples].some((t) => t.toLowerCase().includes(q)));
}
