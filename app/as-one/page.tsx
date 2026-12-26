import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { Badge } from "@/components/ui/Primitives";
import { asOne, asOneCategories, asOneQuoteHref } from "@/data/asOne";
import { breadcrumbLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "AS ONE Authorized Supplier — Laboratory, Measuring & Factory Products",
  description: asOne.summary,
};

const crumbs = [{ label: "Home", href: "/" }, { label: "AS ONE" }];

const steps = [
  { title: "Find the product", body: "Browse AXEL GLOBAL, AS ONE's product site for overseas customers, and note the item code." },
  { title: "Send it to JIDOKA", body: "Add the item code and quantity to a quote request. No code? Describe what you need." },
  { title: "Get your quotation", body: "We confirm the product and its availability, then reply with a quotation." },
];

export default function AsOnePage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs)]} />
      <PageHeader
        eyebrow="AS ONE · Japan"
        title="Laboratory, measuring and factory products from AS ONE"
        lead="JIDOKA is an authorized supplier of AS ONE Corporation, Japan. Send us an AS ONE item code or describe what you need, and we'll come back with a quotation."
        crumbs={crumbs}
        motif="caliper"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="positive">Authorized supplier</Badge>
          <Link href={asOneQuoteHref()} className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-all hover:brightness-110">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={asOne.catalogueUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-fg transition-colors hover:bg-surface-2">
            Browse AXEL GLOBAL <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </PageHeader>

      <div className="container-page py-14">
        <h2 className="text-xl font-semibold text-fg">How to order</h2>
        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-surface p-6 shadow-card">
              <span className="font-mono text-sm font-semibold text-accent">{i + 1}</span>
              <h3 className="mt-2 text-base font-semibold text-fg">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-subtle">{s.body}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-14 text-xl font-semibold text-fg">Product categories</h2>
        <p className="mt-1 text-sm text-muted">
          A selection of the range. If you don&apos;t see what you need, ask us.
        </p>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {asOneCategories.map((c) => (
            <Link
              key={c.code}
              href={asOneQuoteHref(c.name)}
              className="group flex gap-5 rounded-xl border border-border bg-surface p-6 shadow-card transition-all hover:border-accent/40 hover:shadow-card-hover"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-border bg-surface-2 font-mono text-base font-semibold text-muted group-hover:text-accent">
                {c.code}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-lg font-semibold text-fg group-hover:text-accent">{c.name}</span>
                <span className="mt-1.5 text-sm leading-relaxed text-fg-subtle">
                  {c.examples.length ? c.examples.join(", ") : "Send an item code or description."}
                </span>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-medium text-accent">
                  Request a quote <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">
          AS ONE and AXEL are names of AS ONE Corporation. Products from other manufacturers in the range remain
          under their own brands.
        </p>
      </div>

      <CtaBand
        title="Have an AS ONE item code?"
        body="Send it with the quantity you need, or describe the application if you don't have one."
        primary={{ label: "Request a Quote", href: asOneQuoteHref() }}
        secondary={{ label: "Ask an Engineer", href: "/engineering-desk" }}
      />
    </>
  );
}
