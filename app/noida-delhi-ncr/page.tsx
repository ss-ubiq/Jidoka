import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { FaqList } from "@/components/site/FaqList";
import { JsonLd } from "@/components/site/JsonLd";
import { keywordPages } from "@/data/keywords";
import { faqLd } from "@/lib/jsonld";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industrial Components Supplier, Noida & Delhi NCR",
  description:
    "Gears, bearings, LM guides, timing belts, springs, aluminium profile and mould parts from JIDOKA, Sector 132, Noida. Call or WhatsApp for a price.",
  alternates: { canonical: "/noida-delhi-ncr" },
};

const crumbs = [{ label: "Home", href: "/" }, { label: "Noida & Delhi NCR" }];

const faqs = [
  { q: "Where is JIDOKA's office?", a: `${site.address.full}.` },
  { q: "Can I visit without an appointment?", a: "Please call or WhatsApp first, so that an engineer is available and your part number or drawing can be checked before you travel." },
  { q: "Can I order from outside Delhi NCR?", a: "Yes. Send your requirement and delivery city, and we include the delivery details in the quotation." },
  { q: "Can you identify a part I have in my hand?", a: "Often, yes. WhatsApp a clear photo with a ruler beside the part, any marking on it, and what machine it came from." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[faqLd(faqs)]} />
      <PageHeader
        eyebrow="Noida · Delhi NCR"
        title="Industrial components supplier in Noida and Delhi NCR"
        lead="JIDOKA's office is in Sector 132, Noida. Send a part number, photo or drawing and our engineers reply with a quotation."
        crumbs={crumbs}
        motif="factory"
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href={telHref} className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-all hover:brightness-110">
            <Phone className="h-4 w-4" /> Call {site.phone}
          </a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a href={site.maps.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            <MapPin className="h-4 w-4" /> Get directions
          </a>
        </div>
      </PageHeader>
      <div className="container-page space-y-14 py-14">
        <section>
          <h2 className="text-xl font-semibold text-fg">What you can ask us for</h2>
          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {keywordPages.map((k) => (
              <li key={k.slug}>
                <Link href={`/components/${k.slug}`} className="inline-block py-1 text-sm text-fg-subtle hover:text-accent hover:underline">{k.term}</Link>
              </li>
            ))}
          </ul>
          <Link href="/products" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
            All product families <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
        <FaqList faqs={faqs} />
      </div>
      <CtaBand
        title="Need a part?"
        body="Send the part number, size, photo or drawing with the quantity."
        primary={{ label: "Request a Quote", href: "/request-a-quote" }}
        secondary={{ label: "Contact JIDOKA", href: "/contact" }}
      />
    </>
  );
}
