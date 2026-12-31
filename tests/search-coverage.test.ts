import { describe, expect, it } from "vitest";
import { catalogueSections, productHref } from "@/data/catalogueSections";
import { keywordExtras } from "@/data/keywordExtras";
import { keywordBySlug, keywordPages } from "@/data/keywords";
import { correctSpelling, searchGuides } from "@/lib/guides";
import { chartName, sizeChartPages, sizeCharts, sizeTablesFor } from "@/lib/sizeCharts";
import { metaText } from "@/lib/utils";
import { catalogueItems, groupsForProduct, groupsForSlices, itemHref, normaliseQuery, searchItems } from "@/lib/catalogueItems";

describe("catalogue items", () => {
  it("covers every section with the family and code counts the site states", () => {
    for (const s of catalogueSections) {
      const items = catalogueItems.filter((i) => i.section === s.key);
      expect(items.length, s.key).toBe(s.families);
      expect(items.reduce((n, i) => n + i.codes.length, 0), s.key).toBe(s.codes);
    }
  });

  it("links every item to a group that its product page lists", () => {
    for (const i of catalogueItems) {
      const [path, id] = itemHref(i).split("#");
      const product = Object.keys(productHref).find((code) => productHref[code] === path);
      expect(product, path).toBeDefined();
      expect(groupsForProduct(product!).some((g) => g.id === id && g.items.includes(i)), itemHref(i)).toBe(true);
    }
  });

  it("finds every item by its own order code", () => {
    for (const i of catalogueItems) for (const c of i.codes) {
      if (c.length >= 3 && /\d/.test(c) && !c.includes(" ")) expect(searchItems(c), c).toContain(i);
    }
  });

  it("ignores words that say nothing about the product", () => {
    expect(normaliseQuery("Timing Belts near me")).toBe("timing belt");
    expect(searchItems("gear supplier in india")).toEqual(searchItems("gear"));
    expect(searchItems("zzqqxx")).toEqual([]);
    expect(searchItems("levelling mounts").length).toBeGreaterThan(10);
    expect(searchItems("levelling mounts")).toEqual(searchItems("leveling mount"));
  });
});

describe("site search", () => {
  it("finds bearing numbers and profile sizes", () => {
    expect(searchItems("6204").length).toBeGreaterThan(0);
    expect(searchItems("6204ZZ bearing").length).toBeGreaterThan(0);
    expect(searchItems("6204 zz")).toEqual(searchItems("6204ZZ"));
    expect(searchItems("6204ZZ").every((i) => i.title.includes("Shielded"))).toBe(true);
    expect(searchItems("6204-2RS").every((i) => i.title.includes("Seal"))).toBe(true);
    expect(searchItems("608zz").length).toBeGreaterThan(0);
    expect(searchItems("40 x 40 profile").every((i) => i.section === "Aluminium-Profile")).toBe(true);
    expect(searchItems("40x40 profile").length).toBeGreaterThan(0);
  });

  it("repairs common misspellings and leaves real words alone", () => {
    expect(correctSpelling("bering")).toBe("bearing");
    expect(correctSpelling("timming belt")).toBe("timing belt");
    expect(correctSpelling("couplng")).toBe("coupling");
    expect(correctSpelling("worm gear")).toBeNull();
    expect(correctSpelling("zzqqxx")).toBeNull();
  });

  it("puts the page for a product first", () => {
    for (const [q, slug] of [["gear", "gears"], ["hinge", "hinges"], ["circlip", "circlips"], ["lm guide", "linear-guide-rails"], ["timing pulley", "timing-pulleys"]]) {
      expect(searchGuides(q)[0]?.guide.slug, q).toBe(slug);
    }
  });
});

describe("component pages", () => {
  it("has unique slugs and titles, and related links that exist", () => {
    expect(new Set(keywordPages.map((k) => k.slug)).size).toBe(keywordPages.length);
    expect(new Set(keywordPages.map((k) => k.searchTitle)).size).toBe(keywordPages.length);
    for (const k of keywordPages) expect(k.searchTitle.length, k.searchTitle).toBeLessThanOrEqual(50);
    for (const k of keywordPages) for (const r of k.related) expect(keywordBySlug.has(r), `${k.slug} → ${r}`).toBe(true);
  });

  it("covers every catalogue item with at least one component page", () => {
    const covered = new Set(Object.values(keywordExtras).flatMap((e) => groupsForSlices(e.catalogue ?? []).flatMap((g) => g.items)));
    expect(catalogueItems.filter((i) => !covered.has(i)).map((i) => i.title)).toEqual([]);
  });

  it("lists something for every catalogue entry it names", () => {
    for (const [slug, e] of Object.entries(keywordExtras)) for (const s of e.catalogue ?? []) expect(groupsForSlices([s]).length, slug).toBeGreaterThan(0);
  });

  it("names only catalogue sections and groups that exist", () => {
    for (const [slug, e] of Object.entries(keywordExtras)) {
      expect(keywordBySlug.has(slug), slug).toBe(true);
      for (const s of e.catalogue ?? []) {
        expect(catalogueItems.some((i) => i.section === s.section), s.section).toBe(true);
        for (const g of s.groups ?? []) expect(catalogueItems.some((i) => i.section === s.section && i.group === g), `${s.section}: ${g}`).toBe(true);
      }
    }
  });
});

describe("searched names", () => {
  it("adds names only to pages that exist, and asks no question twice on a page", async () => {
    const { searchedFor } = await import("@/data/searchedFor");
    for (const slug of Object.keys(searchedFor)) expect(keywordBySlug.has(slug), slug).toBe(true);
    for (const k of keywordPages) expect(new Set(k.faqs.map((f) => f.q)).size, k.slug).toBe(k.faqs.length);
    for (const k of keywordPages) expect(metaText(k.metaDescription).length, k.slug).toBeLessThanOrEqual(165);
  });

  it("opens the right page for what buyers type", () => {
    for (const [q, slug] of [
      ["t slot nut", "t-nuts"], ["idler pulley", "idler-pulleys"], ["clamping lever", "clamp-levers"], ["toggle latch", "draw-latches"],
      ["taper roller bearing", "roller-bearings"], ["flow control valve", "speed-control-valves"], ["belleville washer", "disc-springs"],
      ["shaft collar price", "shaft-collars"], ["die spring color chart", "die-springs"], ["ball screw hsn code", "ball-screws"], ["ucp204", "pillow-block-bearings"],
    ]) expect(searchGuides(normaliseQuery(q))[0]?.guide.slug, q).toBe(slug);
  });
});

describe("size charts", () => {
  it("line up with the catalogue items", () => {
    expect(sizeCharts.length).toBe(catalogueItems.length);
    sizeCharts.forEach((c, n) => expect([c.section, c.code]).toEqual([catalogueItems[n].section, catalogueItems[n].codes[0]]));
    for (const c of sizeCharts) for (const r of c.rows) expect(r.length, c.code).toBe(c.columns.length);
  });

  it("have short unique titles and list each type once", () => {
    const names = sizeChartPages.map(chartName);
    expect(new Set(names).size).toBe(names.length);
    for (const n of names) expect(n.length, n).toBeLessThanOrEqual(34);
    const listed = sizeChartPages.flatMap((k) => sizeTablesFor(k.slug)).map((t) => `${t.section} ${t.codes.join()} ${t.title}`);
    expect(new Set(listed).size).toBe(listed.length);
    for (const k of sizeChartPages) expect(sizeTablesFor(k.slug).reduce((n, t) => n + t.rows.length, 0), k.slug).toBeLessThanOrEqual(900);
  });

  it("show the standard 6205 bearing", () => {
    const rows = sizeTablesFor("ball-bearings").flatMap((t) => t.rows);
    expect(rows.some((r) => r[0].startsWith("6205") && r[1] === "25" && r[2] === "52" && r[3] === "15")).toBe(true);
  });
});

describe("standard sizes", () => {
  it("fill every column and list each size once", () => {
    const pages = keywordPages.filter((k) => k.standardSizes);
    expect(pages.map((k) => k.slug)).toContain("ejector-pins");
    for (const { slug, standardSizes: s } of pages) {
      for (const r of s!.rows) expect(r.length, slug).toBe(s!.columns.length);
      expect(new Set(s!.rows.map((r) => r[0])).size, slug).toBe(s!.rows.length);
    }
  });
});

describe("photos", () => {
  it("serves no supplier photo while they are switched off", async () => {
    const { showCataloguePhotos } = await import("@/lib/catalogueItems");
    const { existsSync, readFileSync } = await import("node:fs");
    if (showCataloguePhotos) return;
    for (const i of catalogueItems) if (i.photo) expect(existsSync(`public/tools/${i.photo}`), i.photo).toBe(false);
    expect(readFileSync("public/tools/component-configurator.embed.html", "utf8")).toContain("const SHOW_PHOTOS = false;");
    expect(readFileSync("public/tools/shaft-configurator.embed.html", "utf8")).toContain('"photos": {}');
  });

  it("has a file and a description for each JIDOKA photo", async () => {
    const { productPhotos } = await import("@/data/productPhotos");
    const { existsSync } = await import("node:fs");
    for (const [code, photo] of Object.entries(productPhotos)) {
      expect(productHref[code], code).toBeDefined();
      expect(photo.alt.length, code).toBeGreaterThan(10);
      expect(existsSync(`public${photo.src}`), photo.src).toBe(true);
    }
  });
});

describe("shared books", () => {
  it("lists every item on one product page only, and leaves no product page empty", () => {
    const seen = new Map<unknown, string>();
    for (const code of ["JID-HANDLES-SLIDE-RAILS", "JID-HINGES", "JID-PULL-HANDLES", "JID-SLIDE-RAILS", "JID-DISC-COUPLINGS", "JID-UNIVERSAL-JOINTS"]) {
      const items = groupsForProduct(code).flatMap((g) => g.items);
      expect(items.length, code).toBeGreaterThan(0);
      for (const i of items) { expect(seen.get(i), i.title).toBeUndefined(); seen.set(i, code); }
    }
  });
});

describe("business and product facts confirmed by JIDOKA", () => {
  it("uses office 1104 in both address forms", async () => {
    const { site } = await import("@/lib/site");
    expect(site.address.full).toContain("1104, 11th Floor");
    expect(site.address.street).toContain("1104, 11th Floor");
  });

  it("sends every renamed product URL to a page that exists", async () => {
    const { redirects } = await import("@/data/redirects");
    const { productHref } = await import("@/data/catalogueSections");
    const live = new Set(Object.values(productHref));
    const renamed = redirects.filter((r) => r.source.startsWith("/products/"));
    expect(renamed).toHaveLength(4);
    for (const r of renamed) {
      expect(live.has(r.source), r.source).toBe(false);
      expect(live.has(r.destination), r.destination).toBe(true);
    }
  });
});
