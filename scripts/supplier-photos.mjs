/**
 * Publishes or withdraws the supplier's catalogue photos across the whole site.
 *
 *   node scripts/supplier-photos.mjs off   photos are not served anywhere (the default)
 *   node scripts/supplier-photos.mjs on    only once JIDOKA has the supplier's permission
 *
 * "off" keeps the files in /supplier-photos, which is not served, so nothing is lost.
 * JIDOKA's own photographs do not use this: see data/productPhotos.ts.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";

const mode = process.argv[2];
if (mode !== "on" && mode !== "off") throw new Error("Usage: node scripts/supplier-photos.mjs on|off");
const on = mode === "on";

const STORE = "supplier-photos";
const COMPONENT = "public/tools/component-configurator.embed.html";
const SHAFT = "public/tools/shaft-configurator.embed.html";
const SHAFT_STORE = `${STORE}/shaft-configurator.json`;
const FLAG = "lib/catalogueItems.ts";
mkdirSync(`${STORE}/component-configurator`, { recursive: true });

function edit(file, pattern, replacement) {
  const text = readFileSync(file, "utf8");
  if (!pattern.test(text)) throw new Error(`${file}: expected text not found, nothing changed`);
  writeFileSync(file, text.replace(pattern, () => replacement));
}

// Component Configurator: separate image files, listed under "photos" in its data.
const html = readFileSync(COMPONENT, "utf8");
const filesUnder = (name) =>
  new Set([...html.matchAll(new RegExp(`"${name}": \\{([^}]*)\\}`, "g"))].flatMap((m) => [...m[1].matchAll(/": "([^"]+)"/g)].map((x) => x[1])));
const drawings = filesUnder("drawings");
let moved = 0;
for (const file of filesUnder("photos")) {
  if (drawings.has(file)) continue;
  const [from, to] = on ? [path.join(STORE, file), path.join("public/tools", file)] : [path.join("public/tools", file), path.join(STORE, file)];
  if (existsSync(from)) { renameSync(from, to); moved++; }
}
edit(COMPONENT, /const SHOW_PHOTOS = (true|false);/, `const SHOW_PHOTOS = ${on};`);

// Shaft Configurator: photos are embedded in the page itself.
const shaft = readFileSync(SHAFT, "utf8");
const embedded = shaft.match(/"photos": (\{[^}]*\})/);
if (!embedded) throw new Error("Shaft configurator: photos not found");
if (!on && embedded[1] !== "{}") writeFileSync(SHAFT_STORE, embedded[1]);
edit(SHAFT, /"photos": \{[^}]*\}/, `"photos": ${on ? readFileSync(SHAFT_STORE, "utf8") : "{}"}`);

edit(FLAG, /showCataloguePhotos: boolean = (true|false);/, `showCataloguePhotos: boolean = ${on};`);
console.log(`Supplier photos ${mode}: ${moved} files moved.`);
