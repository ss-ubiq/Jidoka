import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/PageHeader";
import { CtaBand } from "@/components/site/CtaBand";
import { familyById } from "@/lib/catalog";
import { chartHref, chartName, sizeChartPages } from "@/lib/sizeCharts";

export const metadata: Metadata = {
  title: "Size Charts – Bearings, Springs, Belts & More",
  description: "Size charts in mm for bearings, springs, timing belts, pulleys, gears, shafts, O-rings, fittings and more, with order codes. JIDOKA, India.",
  alternates: { canonical: "/components/size-charts" },
};

export default function SizeChartsPage() {
  const groups = new Map<string, typeof sizeChartPages>();
  for (const k of sizeChartPages) groups.set(k.familyId, [...(groups.get(k.familyId) ?? []), k]);
  return (
    <>
      <PageHeader
        eyebrow="Size Charts"
        title="Size charts for industrial components"
        lead="Pick a product to see its sizes in millimetres, with the order codes from our catalogues."
        crumbs={[{ label: "Home", href: "/" }, { label: "Components", href: "/components" }, { label: "Size Charts" }]}
        motif="caliper"
      />
      <div className="container-page grid grid-cols-1 gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {[...groups].map(([id, pages]) => (
          <section key={id}>
            <h2 className="text-base font-semibold text-fg">{familyById.get(id)?.name}</h2>
            <ul className="mt-3 space-y-2">
              {pages.map((k) => (
                <li key={k.slug}><Link href={chartHref(k.slug)} className="text-sm text-fg-subtle hover:text-accent hover:underline">{chartName(k)} size chart</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand title="Size not listed?" body="Send the measurements, a drawing or a photo of the old part." primary={{ label: "Request a Quote", href: "/request-a-quote" }} secondary={{ label: "Send Requirement", href: "/send-requirement" }} />
    </>
  );
}
