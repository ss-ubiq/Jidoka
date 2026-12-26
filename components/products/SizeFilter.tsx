"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

/**
 * Hides the rows of the size tables below that do not match. It works on the printed tables, so
 * the page is complete without JavaScript. Every number typed must be in the row: "25 52 15".
 */
export function SizeFilter({ example }: { example: string }) {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<number | null>(null);

  // Until something is typed every row is already showing, so there is nothing to go through.
  const used = useRef(false);

  useEffect(() => {
    if (!query && !used.current) return;
    used.current = true;
    const wanted = query.toLowerCase().split(/[\s,x×*]+/).filter(Boolean);
    let count = 0;
    document.querySelectorAll<HTMLElement>("[data-size-table]").forEach((table) => {
      let shown = 0;
      table.querySelectorAll<HTMLTableRowElement>("tbody tr").forEach((row) => {
        const cells = [...row.cells].flatMap((c) => (c.textContent ?? "").toLowerCase().split(/,\s*|\s+to\s+/));
        const match = wanted.every((w) => cells.some((c) => c === w || (/[a-z]/.test(w) || w.length > 2 ? c.startsWith(w) : false)));
        row.hidden = !match;
        if (match) shown++;
      });
      table.hidden = wanted.length > 0 && shown === 0;
      count += shown;
    });
    setFound(wanted.length ? count : null);
  }, [query]);

  return (
    <div className="rounded-lg border border-border bg-surface p-5 shadow-card">
      <label htmlFor="size-filter" className="text-sm font-semibold text-fg">Find your size</label>
      <div className="relative mt-2 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          id="size-filter"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Example: ${example}`}
          autoComplete="off"
          className="h-11 w-full rounded-md border border-border-strong bg-surface pl-9 pr-3 text-base text-fg placeholder:text-muted"
        />
      </div>
      <p className="mt-2 text-sm text-muted" role="status">
        {found === null ? "Type one or more sizes with a space between them." : found === 0 ? "No match in these tables. Send us the size and we will check." : `${found} matching ${found === 1 ? "row" : "rows"}`}
      </p>
    </div>
  );
}
