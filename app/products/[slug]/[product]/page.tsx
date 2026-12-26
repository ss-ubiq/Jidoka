import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText, HelpCircle, Link2, Factory, Package, ClipboardList, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ShareLinks } from "@/components/site/ShareLinks";
import { motifFor } from "@/components/site/HeaderVisual";
import { CtaBand, PlaceholderNotice } from "@/components/site/CtaBand";
import { CatalogueDownload } from "@/components/products/CatalogueDownload";
import { JsonLd } from "@/components/site/JsonLd";
import { TrackOnMount } from "@/components/analytics/TrackOnMount";
import { productLd } from "@/lib/jsonld";
import { allProductPaths, resolveProduct, catalogueProducts, relatedProducts, relatedFamilies } from "@/lib/catalog";
import { catalogueHref, metaText } from "@/lib/utils";
import { groupsForProduct } from "@/lib/catalogueItems";
import { guidesForProduct } from "@/lib/guides";
import { CatalogueGroups } from "@/components/products/CatalogueGroups";
import { OpenTargetGroup } from "@/components/products/OpenTargetGroup";
import { industriesForFamily } from "@/data/discovery";
import { productPhotos } from "@/data/productPhotos";
import { toolsByProduct, toolHrefForProduct } from "@/data/tools";

export function generateStaticParams() {
  return allProductPaths();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; product: string }>;
}): Promise<Metadata> {
  const { slug, product } = await params;
  const resolved = resolveProduct(slug, product);
  if (!resolved) return {};
  const { family, product: p } = resolved;
  const groups = groupsForProduct(p.code);
  const parts = catalogueProducts.filter((x) => x.partOf === p.code);
  const inside = [...parts, ...groups].slice(0, 3).map((g) => g.name).join(", ");
  return {
    title: p.name.length <= 26 ? `${p.name} – Types & Part Numbers` : p.name.length <= 38 ? `${p.name} – Catalogue` : p.name,
    description: metaText(
      groups.length
        ? `${p.name}: types, order codes and PDF catalogue. Request a price from JIDOKA India. Includes ${inside}.`
        : `${p.name} from JIDOKA India. Download the catalogue and request a price. ${family.tagline}.`,
    ),
    alternates: { canonical: `/products/${family.slug}/${p.slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string; product: string }>;
}) {
  const { slug, product } = await params;
  const resolved = resolveProduct(slug, product);
  if (!resolved) notFound();
  const { family, product: p } = resolved;
  const related = relatedProducts(p);
  const relFamilies = relatedFamilies(family);
  const industries = industriesForFamily(family.id);

  const refLabel = `${p.name} (${p.code})`;
  const groups = groupsForProduct(p.code);
  // A category with sub-categories also shows their guides.
  const guides = [...new Set([...catalogueProducts.filter((x) => x.partOf === p.code), p].flatMap((x) => guidesForProduct(x.code, family.id)))].slice(0, 6);
  // Built from the catalogue itself, so each product page says something of its own.
  const parts = catalogueProducts
    .filter((x) => x.partOf === p.code)
    .map((x) => ({ ...x, groups: groupsForProduct(x.code) }));
  const parent = catalogueProducts.find((x) => x.code === p.partOf);
  const allGroups = [...parts.flatMap((x) => x.groups), ...groups];
  const types = allGroups.reduce((n, g) => n + g.items.length, 0);
  const codes = allGroups.reduce((n, g) => n + g.items.reduce((m, i) => m + i.codes.length, 0), 0);
  const topics = [...parts, ...groups].map((g) => g.name);
  const names = topics.slice(0, 4).join(", ");
  const summary =
    types > 0
      ? `${names}${topics.length > 4 ? " and more" : ""}: ${types} ${types === 1 ? "type" : "types"} and ${codes} order ${codes === 1 ? "code" : "codes"} in the ${p.name} catalogue, quoted by JIDOKA for customers across India.`
      : `${p.name} from JIDOKA's ${family.name} range, quoted for customers across India.`;
  const productTools = toolsByProduct[p.code] ?? [];

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: family.name, href: `/products/${family.slug}` },
    ...(parent ? [{ label: parent.name, href: `/products/${family.slug}/${parent.slug}` }] : []),
    { label: p.name },
  ];

  return (
    <>
      <JsonLd data={[productLd(p, family, summary)]} />
      <TrackOnMount event="product_view" props={{ code: p.code, family: family.id }} />
      <PageHeader
        eyebrow={`${family.name} · ${p.code}`}
        title={p.name}
        lead={summary}
        crumbs={crumbs}
        motif={motifFor(`${p.name} ${family.slug}`)}
        photo={productPhotos[p.code]}
      >
        <div className="flex flex-wrap items-center gap-3">
          {productTools.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-accent bg-accent-soft/60 px-5 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
            >
              <SlidersHorizontal className="h-4 w-4" /> Configure part number
            </Link>
          ))}
          <Link
            href={`/request-a-quote?ref=${encodeURIComponent(refLabel)}`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg transition-all hover:brightness-110"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/engineering-desk" className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong bg-surface px-5 text-sm font-medium text-fg transition-colors hover:bg-surface-2">
            <HelpCircle className="h-4 w-4" /> Ask an Engineer
          </Link>
        </div>
        <ShareLinks path={`/products/${family.slug}/${p.slug}`} title={p.name} />
      </PageHeader>

      <div className="container-page grid grid-cols-1 gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-14">
          {/* Engineering context (§27) */}
          <section>
            <h2 className="text-xl font-semibold text-fg">Engineering context</h2>
            <dl className="mt-5 divide-y divide-border rounded-lg border border-border bg-surface">
              {[
                { q: "What is it?", a: p.about ? p.about : guides[0] && groups.length > 0 ? guides[0].intro : family.blurb },
                { q: "Where is it used?", a: `Commonly used in ${family.applications.map((a) => a.replace(/-/g, " ")).join(", ")}.` },
                { q: "What specifications matter?", a: "Type/size, material, load or motion parameters, tolerance and finish as applicable. Full dimensions, materials and variants are in the product catalogue below." },
                { q: "What does JIDOKA need to quote it?", a: "The variant/size and quantity, plus your application. Send a drawing, photo or part number if you have one — we'll fill any gaps." },
              ].map((row) => (
                <div key={row.q} className="grid grid-cols-1 gap-1 p-5 sm:grid-cols-[14rem_1fr]">
                  <dt className="text-sm font-medium text-fg">{row.q}</dt>
                  <dd className="text-sm leading-relaxed text-fg-subtle">{row.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {parts.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-fg">Choose a category</h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {parts.map((x) => (
                  <Link key={x.code} href={`/products/${family.slug}/${x.slug}`} className="group rounded-lg border border-border bg-surface p-4 shadow-card transition-colors hover:border-accent/40">
                    <h3 className="text-sm font-semibold text-fg group-hover:text-accent">{x.name}</h3>
                    <p className="mt-1 text-xs text-muted">{x.groups.length > 1 ? x.groups.map((g) => g.name).join(", ") : `${x.groups[0].items.length} types with order codes`}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Everything printed in this catalogue, as searchable text */}
          {groups.length > 0 && (
            <section>
              <OpenTargetGroup />
              <h2 className="text-xl font-semibold text-fg">{parts.length > 0 ? "Also in this catalogue" : "Types and part numbers in this catalogue"}</h2>
              <p className="mt-1 text-sm text-muted">Open a group to see each type with its order codes.</p>
              <CatalogueGroups groups={groups} />
            </section>
          )}

          {/* Interactive configurator (where one exists for this product) */}
          {productTools.map((t) => (
            <section key={t.slug}>
              <h2 className="text-xl font-semibold text-fg">Build a part number</h2>
              <Link
                href={toolHrefForProduct(t, p.code)}
                className="group mt-5 flex flex-col justify-between gap-4 rounded-xl border border-accent/30 bg-accent-soft/40 p-6 shadow-card transition-all hover:border-accent/50 hover:shadow-card-hover sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="text-base font-semibold text-fg group-hover:text-accent">{t.name}</p>
                  <p className="mt-1 text-sm text-fg-subtle">{t.short}</p>
                  <p className="mt-2 text-xs text-muted">Rules transcribed from the {t.source}.</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent">
                  Open configurator <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </section>
          ))}

          {/* Technical documents — REAL catalogue (§26, §36) */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-semibold text-fg">
              <FileText className="h-5 w-5 text-accent" /> Technical documents
            </h2>
            <div className="mt-5 space-y-4">
              {p.catalogueFile ? (
                <>
                  <CatalogueDownload href={p.catalogueFile} title={`${p.name} — Product Catalogue`} sizeMB={p.catalogueSizeMB} productCode={p.code} downloadName={`${p.name.replace(/\//g, "-")}.pdf`} />
                  {p.extraDocs?.map((d) => (
                    <CatalogueDownload key={d.file} href={d.file} title={d.title} sizeMB={d.sizeMB} productCode={p.code} downloadName={`${d.title.replace(/[—/]/g, "-")}.pdf`} />
                  ))}
                </>
              ) : (
                <PlaceholderNotice>
                  The catalogue for {p.name} is being prepared. Request it and we&apos;ll send it directly.
                </PlaceholderNotice>
              )}
              <p className="text-xs text-muted">
                Datasheets and CAD for this product are published where available — request what you need via the
                Engineering Desk.
              </p>
            </div>
          </section>

          {/* Technical specifications — never invented (§3, §26) */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-semibold text-fg">
              <ClipboardList className="h-5 w-5 text-accent" /> Technical specifications
            </h2>
            <div className="mt-5">
              <PlaceholderNotice>
                Structured specifications, dimensions and variant tables for {p.name} come directly from the product
                catalogue above — JIDOKA never publishes fabricated specification data. Tell us the size or variant you
                need and we&apos;ll confirm the exact technical data.
              </PlaceholderNotice>
            </div>
          </section>

          {/* Related products (same family) */}
          {related.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xl font-semibold text-fg">
                <Package className="h-5 w-5 text-accent" /> Related products
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <Link
                    key={r.code}
                    href={`/products/${family.slug}/${r.slug}`}
                    className="group rounded-lg border border-border bg-surface p-4 shadow-card transition-colors hover:border-accent/40"
                  >
                    <p className="text-sm font-medium text-fg group-hover:text-accent">{r.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted">{r.code}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Commonly used with (families §28) */}
          {relFamilies.length > 0 && (
            <section>
              <h2 className="flex items-center gap-2 text-xl font-semibold text-fg">
                <Link2 className="h-5 w-5 text-accent" /> Commonly used with
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {relFamilies.map((r) => (
                  <Link key={r.id} href={`/products/${r.slug}`} className="group rounded-lg border border-border bg-surface p-4 shadow-card transition-colors hover:border-accent/40">
                    <p className="text-sm font-medium text-fg group-hover:text-accent">{r.name}</p>
                    <p className="mt-1 text-xs text-muted">{r.tagline}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
            <h3 className="text-sm font-semibold text-fg">Get this specified</h3>
            <p className="mt-1 text-sm text-fg-subtle">Tell us the variant and quantity — we&apos;ll quote or recommend.</p>
            <div className="mt-4 flex flex-col gap-2">
              <Link href={`/request-a-quote?ref=${encodeURIComponent(refLabel)}`} className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-all hover:brightness-110">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/engineering/find-an-alternative" className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-fg transition-colors hover:bg-surface-2">
                Find an Alternative
              </Link>
            </div>
          </div>
          {guides.length > 0 && (
            <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
              <h3 className="text-sm font-semibold text-fg">Selection guides</h3>
              <ul className="mt-2">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/components/${g.slug}`} className="inline-block py-1 text-sm text-accent hover:underline">{g.term}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.catalogueFile && (
            <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-fg"><FileText className="h-4 w-4 text-accent" /> Catalogue</h3>
              <a href={catalogueHref(p.catalogueFile)} download={`${p.name.replace(/\//g, "-")}.pdf`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                Download PDF ({p.catalogueSizeMB} MB) <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
          <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-fg"><Factory className="h-4 w-4 text-accent" /> Applications</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {family.applications.map((a) => (
                <li key={a}>
                  <Link href={`/applications/${a}`} className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-fg-subtle hover:border-accent/40 hover:text-accent">
                    {a.replace(/-/g, " ")}
                  </Link>
                </li>
              ))}
            </ul>
            {industries.length > 0 && (
              <>
                <h3 className="mt-5 text-sm font-semibold text-fg">Industries</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {industries.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/industries/${i.slug}`} className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs text-fg-subtle hover:border-accent/40 hover:text-accent">
                        {i.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>

      <CtaBand
        title={`Need ${p.name}?`}
        body="Send the variant, quantity and application — or a drawing — and get a considered technical response."
        primary={{ label: "Request a Quote", href: `/request-a-quote?ref=${encodeURIComponent(refLabel)}` }}
        secondary={{ label: `Back to ${family.name}`, href: `/products/${family.slug}` }}
      />
    </>
  );
}
