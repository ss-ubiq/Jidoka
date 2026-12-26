import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { asOne, asOneCategories, asOneQuoteHref, searchAsOne } from "@/data/asOne";
import { clunt } from "@/data/clunt";
import { familyById } from "@/data/families";
import { mainNav } from "@/lib/site";
import sitemap from "@/app/sitemap";

describe("brand claims match the letters JIDOKA holds", () => {
  it("does not call JIDOKA an authorized AS ONE supplier", () => {
    const copy = JSON.stringify(asOne) + readFileSync("app/as-one/page.tsx", "utf8");
    expect(copy).not.toMatch(/authori[sz]ed/i);
  });

  it("points CLUNT at a real product family", () => {
    expect(familyById.has(clunt.familyId)).toBe(true);
  });
});

describe("AS ONE range", () => {
  it("has unique category codes and names", () => {
    expect(new Set(asOneCategories.map((c) => c.code)).size).toBe(asOneCategories.length);
    expect(new Set(asOneCategories.map((c) => c.name)).size).toBe(asOneCategories.length);
  });

  it("is reachable from the menu and the sitemap", () => {
    expect(mainNav.some((n) => n.href === asOne.href)).toBe(true);
    expect(sitemap().some((s) => s.url.endsWith(asOne.href))).toBe(true);
  });

  it("is found by brand, category and example, but not by unrelated terms", () => {
    for (const q of ["AS ONE", "as-one", "axel global"]) expect(searchAsOne(q)).toHaveLength(asOneCategories.length);
    expect(searchAsOne("fume hood").map((c) => c.code)).toEqual(["LF"]);
    for (const q of ["", "a", "ejector pin", "axle"]) expect(searchAsOne(q)).toEqual([]);
  });

  it("carries the category into the quote form", () => {
    const url = new URL(asOneQuoteHref("Factory Work Tools & Supplies"), "https://jidoka.in");
    expect(url.searchParams.get("ref")).toBe("AS ONE · Factory Work Tools & Supplies");
  });
});
