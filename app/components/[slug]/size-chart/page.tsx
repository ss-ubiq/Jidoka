import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ShareLinks } from "@/components/site/ShareLinks";
import { motifFor } from "@/components/site/HeaderVisual";
import { CtaBand } from "@/components/site/CtaBand";
import { SizeFilter } from "@/components/products/SizeFilter";
import { keywordBySlug } from "@/data/keywords";
import { chartHref, chartName, hasSizeChart, sizeChartPages, sizeTablesFor, type SizeTable } from "@/lib/sizeCharts";
import { metaText } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sizeChartPages.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const k = keywordBySlug.get(slug);
  if (!k || !hasSizeChart.has(slug)) return {};
  const name = chartName(k);
  const tables = sizeTablesFor(slug);
  const sizes = tables.reduce((n, t) => n + t.rows.length, 0);
  return {
    title: `${name} Size Chart in mm`,
    description: metaText(`${name} size chart with ${sizes} sizes and dimensions in mm, order codes and materials. Find your size and get a price from JIDOKA, India.`),
    alternates: { canonical: chartHref(slug) },
  };
}

/** The first row with two or more plain values, as an example of what to type. */
function exampleFor(tables: SizeTable[]): string {
  for (const t of tables) for (const row of t.rows) {
    const plain = row.filter((c) => /^[\w./-]{1,9}$/.test(c));
    if (plain.length > 1) return plain.slice(0, 2).join(" ");
  }
  return tables[0].rows[0][0];
}

export default async function SizeChartPage({ params }: Props) {
  const { slug } = await params;
  const k = keywordBySlug.get(slug);
  if (!k || !hasSizeChart.has(slug)) notFound();
  const name = chartName(k);
  const tables = sizeTablesFor(slug);
  const related = k.related.filter((s) => hasSizeChart.has(s)).map((s) => keywordBySlug.get(s)!);
  const quote = `/request-a-quote?ref=${encodeURIComponent(name)}`;

  return (
    <>
      <PageHeader
        eyebrow="Size Chart"
        title={`${name} size chart`}
        lead={`Sizes and order codes from our catalogues. All dimensions are in millimetres unless the column says otherwise.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Components", href: "/components" }, { label: k.term, href: `/components/${slug}` }, { label: "Size Chart" }]}
        motif={motifFor(slug)}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href={quote} className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg transition-all hover:brightness-110">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href={`/components/${slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            How to choose {k.term.toLowerCase()} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ShareLinks path={chartHref(slug)} title={`${name} size chart`} />
      </PageHeader>

      <div className="container-page space-y-10 py-14">
        <SizeFilter example={exampleFor(tables)} />

        {tables.map((t) => (
          <section key={`${t.section}-${t.code}-${t.title}`} data-size-table>
            <h2 className="text-lg font-semibold text-fg">{t.title}</h2>
            <p className="mt-1 text-sm text-muted">
              Order codes: <span className="font-mono text-xs">{t.codes.join(", ")}</span>
              {t.materials.length > 0 && <> · Material: {t.materials.join("; ")}</>}
            </p>
            <div className="mt-3 max-h-[32rem] overflow-auto rounded-lg border border-border bg-surface" tabIndex={0} role="region" aria-label={`${t.title} sizes`}>
              <table className="w-full border-collapse text-left text-sm">
                <thead className="sticky top-0 bg-surface-2">
                  <tr>
                    {t.columns.map((c) => <th key={c} scope="col" className="px-3 py-2 align-bottom font-semibold text-fg">{c}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((row, i) => (
                    <tr key={i} className="border-t border-border">
                      {row.map((cell, j) => <td key={j} className="px-3 py-1.5 text-fg-subtle">{cell || "–"}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-muted">
              {t.rows.length < t.total && <>Showing {t.rows.length} of {t.total} sizes. </>}
              <Link href={t.href} className="font-medium text-accent hover:underline">See this type in the catalogue</Link>
            </p>
          </section>
        ))}

        {related.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-fg">Other size charts</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {related.map((r) => (
                <li key={r.slug}><Link href={chartHref(r.slug)} className="text-sm font-medium text-accent hover:underline">{chartName(r)} size chart</Link></li>
              ))}
            </ul>
          </section>
        )}
        <p className="text-xs text-muted">Check the catalogue drawing before you machine a mating part. Not every combination of sizes can be made.</p>
      </div>

      <CtaBand
        title="Found your size, or not sure?"
        body="Send the size and quantity, or just a photo and measurements of the old part."
        primary={{ label: "Request a Quote", href: quote }}
        secondary={{ label: "Send Requirement", href: "/send-requirement" }}
      />
    </>
  );
}
