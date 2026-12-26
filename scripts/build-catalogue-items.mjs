/**
 * Extracts every product family in the Component Configurator into data/catalogueItems.json,
 * so product pages and site search can list them as plain text. The configurator itself is
 * a noindex iframe, so without this neither customers nor search engines can find them.
 *
 * Run after publishing a new configurator: node scripts/build-catalogue-items.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("public/tools/component-configurator.embed.html", "utf8");

/** End index of the JSON object starting at `start`. */
function objectEnd(start) {
  let depth = 0, inString = false;
  for (let i = start; i < html.length; i++) {
    const c = html[i];
    if (inString) {
      if (c === "\\") i++;
      else if (c === '"') inString = false;
    } else if (c === '"') inString = true;
    else if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return i + 1;
  }
  throw new Error("Unterminated section object");
}

/** Sizes customers search by: standard bearing numbers and profile sections. */
const SIZE_FIELDS = new Set(["Bearing Part Number", "Bearing Specifications", "Part Number No.", "Bearings No."]);
function sizesOf(section, family) {
  const sizes = new Set();
  const bearings = /^(Bearing-and-Cam-Followers|Mounted-Support-Bearing)$/.test(section);
  for (const v of family.variants) {
    const keys = bearings ? (v.fields ?? []).filter((f) => SIZE_FIELDS.has(f.label)).map((f) => f.key) : [];
    for (const row of v.rows ?? []) {
      for (const k of keys) for (const size of String(row[k] ?? "").split(",")) if (size.trim().length >= 3) sizes.add(size.trim());
      if (section === "Aluminium-Profile" && family.group === "Aluminium Profiles" && /^\d+x\d+$/.test(row.dim ?? "")) sizes.add(row.dim);
    }
  }
  return [...sizes];
}

const items = [];
let photos = 0;
for (const m of html.matchAll(/\{"key": "[^"]+", "title": "[^"]+", "pdf"/g)) {
  const section = JSON.parse(html.slice(m.index, objectEnd(m.index)));
  for (const f of section.families) {
    const sizes = sizesOf(section.key, f);
    // Only a photo filed under this exact type. The configurator also falls back to "a photo
    // from the same page", which could show a different product.
    const photo = f.photoKey && section.photos?.[f.photoKey];
    if (photo) photos++;
    items.push({ section: section.key, group: f.group, title: f.title.trim(), codes: f.variants.map((v) => v.code), ...(sizes.length ? { sizes } : {}), ...(photo ? { photo } : {}) });
  }
}
writeFileSync("data/catalogueItems.json", "[\n" + items.map((i) => JSON.stringify(i)).join(",\n") + "\n]\n");
console.log(`${items.length} families, ${items.reduce((n, i) => n + i.codes.length, 0)} codes, ${photos} photos`);
