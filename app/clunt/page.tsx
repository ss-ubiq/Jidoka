import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ShareLinks } from "@/components/site/ShareLinks";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { FaqList } from "@/components/site/FaqList";
import { Badge } from "@/components/ui/Primitives";
import { clunt } from "@/data/clunt";
import { faqLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "CLUNT Bearings India – Sole Distributor",
  description: "JIDOKA is the sole distributor in India for CLUNT bearings and accessories. Send a bearing number or size for a price.",
  alternates: { canonical: clunt.href },
};

const crumbs = [{ label: "Home", href: "/" }, { label: "CLUNT" }];

const faqs = [
  { q: "Who is the CLUNT distributor in India?", a: "Jidoka Automation India LLP (JIDOKA), Noida, is the authorized and sole distributor for CLUNT bearings and accessories in India." },
  { q: "Who makes CLUNT bearings?", a: "CLUNT is a brand of Shandong Hanke Bearing Co., Ltd., China." },
  { q: "How do I get a price for CLUNT bearings?", a: "Send the bearing number, or its bore, outside diameter and width, with the quantity you need. JIDOKA confirms availability and replies with a quotation." },
  { q: "Can CLUNT replace the bearing I use now?", a: "Send us the number and maker of your current bearing and how it is used. Our engineers check whether a suitable CLUNT bearing is available before quoting." },
];

export default function CluntPage() {
  return (
    <>
      <JsonLd data={[faqLd(faqs)]} />
      <PageHeader eyebrow="CLUNT · Bearings" title="CLUNT bearings and accessories in India" lead={clunt.summary} crumbs={crumbs} motif="bearing">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="positive">Sole distributor</Badge>
          <Link href={clunt.quoteHref} className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-all hover:brightness-110">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/components/ball-bearings" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            Bearing selection guide <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ShareLinks path={clunt.href} title="CLUNT bearings" />
      </PageHeader>
      <div className="container-page py-14">
        <p className="text-sm text-muted">{clunt.validity}</p>
        <div className="mt-8"><FaqList faqs={faqs} /></div>
      </div>
      <CtaBand
        title="Have a bearing number?"
        body="Send it with the quantity you need, or a photo of the old bearing."
        primary={{ label: "Request a Quote", href: clunt.quoteHref }}
        secondary={{ label: "Ask an Engineer", href: "/engineering-desk" }}
      />
    </>
  );
}
