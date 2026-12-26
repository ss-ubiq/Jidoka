import Link from "next/link";
import { itemHref, showCataloguePhotos, type CatalogueGroup } from "@/lib/catalogueItems";

/**
 * Plain-text list of what a catalogue contains, with order codes. Uses <details> so long
 * catalogues stay readable; the contents are in the HTML whether open or not.
 */
export function CatalogueGroups({ groups, linkItems = false }: { groups: CatalogueGroup[]; linkItems?: boolean }) {
  return (
    <div className="mt-5 space-y-3">
      {groups.map((g, n) => (
        <details key={g.id} id={g.id} open={n === 0} className="scroll-mt-24 rounded-lg border border-border bg-surface">
          <summary className="cursor-pointer px-5 py-4 text-sm font-semibold text-fg hover:text-accent">
            <h3 className="inline">{g.name}</h3> <span className="font-normal text-muted">({g.items.length})</span>
          </summary>
          <ul className="divide-y divide-border border-t border-border">
            {g.items.map((i, k) => (
              <li key={k} className="flex gap-4 px-5 py-3">
                {showCataloguePhotos && i.photo && (
                  // eslint-disable-next-line @next/next/no-img-element -- already small, pre-compressed files
                  <img src={`/tools/${i.photo}`} alt={i.title} width={80} height={80} loading="lazy" decoding="async" className="h-20 w-20 shrink-0 rounded-md border border-border bg-white object-contain p-1" />
                )}
                <div className="min-w-0">
                <p className="text-sm text-fg">
                  {linkItems ? <Link href={itemHref(i)} className="hover:text-accent hover:underline">{i.title}</Link> : i.title}
                </p>
                <p className="mt-0.5 break-words font-mono text-xs text-muted">{i.codes.join(", ")}</p>
                {i.sizes && <p className="mt-1 break-words text-xs text-fg-subtle">Sizes: {i.sizes.join(", ")}</p>}
                </div>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
