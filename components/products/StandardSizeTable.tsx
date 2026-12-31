import type { StandardSizes } from "@/data/keywords";

/** Dimension drawing of a headed pin (H, T, D, L) and the published sizes it refers to. */
export function StandardSizeTable({ sizes }: { sizes: StandardSizes }) {
  return (
    <section id="size-chart" className="scroll-mt-24">
      <h2 className="text-xl font-semibold text-fg">{sizes.title}</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-fg-subtle">{sizes.intro}</p>
      <div className="mt-5 rounded-lg border border-border bg-surface p-5 text-fg">
        <svg viewBox="0 0 520 150" className="mx-auto w-full max-w-xl" role="img" aria-label="Pin drawing: head diameter H, head thickness T, pin diameter D and overall length L">
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="70" y="30" width="22" height="60" />
            <rect x="92" y="45" width="368" height="30" />
          </g>
          <g stroke="currentColor" strokeWidth="0.75" opacity="0.6">
            <path d="M56 60H474" strokeDasharray="14 4 3 4" />
            <path d="M40 30H66M40 90H66M46 30V90M464 45H490M464 75H490M484 45V75" />
            <path d="M70 26V10M92 26V10M70 16H92M70 94V130M460 79V130M70 124H460" />
          </g>
          <g fill="currentColor" fontSize="14" fontWeight="600" textAnchor="middle">
            <text x="30" y="65">H</text>
            <text x="104" y="20">T</text>
            <text x="502" y="65">D</text>
            <text x="265" y="118">L</text>
          </g>
        </svg>
      </div>
      <div className="mt-3 overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{sizes.title}, in mm</caption>
          <thead className="bg-surface-2">
            <tr>{sizes.columns.map((c) => <th key={c} scope="col" className="px-3 py-2 align-bottom font-semibold text-fg">{c}</th>)}</tr>
          </thead>
          <tbody>
            {sizes.rows.map((row) => (
              <tr key={row[0]} className="border-t border-border">
                {row.map((cell, i) => <td key={i} className="px-3 py-1.5 text-fg-subtle">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-sm text-muted">{sizes.note}</p>
    </section>
  );
}
