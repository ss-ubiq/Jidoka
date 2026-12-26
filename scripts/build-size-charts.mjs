/**
 * Extracts the size tables in the Component Configurator into data/sizeCharts.json, one entry
 * per product type in the same order as data/catalogueItems.json. The configurator is a
 * noindex iframe, so these pages are the only place search engines can read the sizes.
 *
 * Run after scripts/build-catalogue-items.mjs: node scripts/build-size-charts.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("public/tools/component-configurator.embed.html", "utf8");
const start = html.indexOf("const CAT = ") + "const CAT = ".length;
let depth = 0, inString = false, end = start;
for (; end < html.length; end++) {
  const c = html[end];
  if (inString) {
    if (c === "\\") end++;
    else if (c === '"') inString = false;
  } else if (c === '"') inString = true;
  else if (c === "{") depth++;
  else if (c === "}" && --depth === 0) break;
}
const { catalogues } = JSON.parse(html.slice(start, end + 1));

const MAX_COLUMNS = 7;
const MAX_ROWS = 400;
/** Fields that are options, notes or shop-floor detail rather than a size. */
const SKIP = /^(color|notFor|mass.*|tol|.*tol|DtolNi|ecc|perp|ballRows|r|r1|r3|ra|rb|C|da|db|Da|Db|dbmin|dbmax|Damax|Damin|r1max|deflTable|twist|joint|screw)$/;

const text = (v) => {
  if (v === null || v === undefined || v === "" || v === "-") return "";
  if (Array.isArray(v)) return v.map(text).filter(Boolean).join(", ");
  if (typeof v === "object") {
    if (v.min !== undefined && v.max !== undefined) return `${v.min} to ${v.max}`;
    if (v.min !== undefined) return `from ${v.min}`;
    if (v.max !== undefined) return `up to ${v.max}`;
    return "";
  }
  return String(v);
};

const charts = [];
for (const c of catalogues) {
  for (const f of c.families) {
    const labels = { ...(f.paramLabels ?? {}), ...(f.columnLabels ?? {}) };
    const chosen = [];
    for (const v of f.variants) for (const x of v.fields ?? []) {
      const key = typeof x === "string" ? x : x.key;
      if (typeof x !== "string") labels[key] = labels[key] ?? x.label;
      if (!chosen.includes(key)) chosen.push(key);
    }
    const all = f.variants.flatMap((v) => v.rows ?? []);
    const has = (k) => all.some((r) => text(r[k]));
    // What the buyer picks comes first, then the other labelled dimensions.
    const keys = [...chosen, ...all.flatMap((r) => Object.keys(r)).filter((k, i, a) => a.indexOf(k) === i && !chosen.includes(k) && labels[k])]
      .filter((k) => !SKIP.test(k) || (chosen.includes(k) && k !== "color"))
      .filter(has)
      .slice(0, MAX_COLUMNS);
    const seen = new Set();
    const rows = [];
    for (const r of all) {
      const row = keys.map((k) => text(r[k]));
      const id = row.join("|");
      if (seen.has(id) || row.every((x) => !x)) continue;
      seen.add(id);
      rows.push(row);
    }
    const materials = [...new Set(f.variants.map((v) => v.material).filter((m) => m && m !== "-" && m !== "None"))];
    charts.push({
      section: c.key,
      code: f.variants[0].code,
      columns: keys.map((k) => (labels[k] ?? k).replace(/\s+/g, " ").trim()),
      rows: rows.slice(0, MAX_ROWS),
      total: rows.length,
      materials: materials.slice(0, 6),
    });
  }
}
writeFileSync("data/sizeCharts.json", "[\n" + charts.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n");
console.log(`${charts.length} types, ${charts.reduce((n, x) => n + x.total, 0)} different sizes, ${charts.filter((x) => !x.rows.length).length} types without a table`);
