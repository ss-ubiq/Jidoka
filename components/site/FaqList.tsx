/** Question-and-answer list; pair it with faqLd() for structured data. */
export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-fg">Frequently asked questions</h2>
      <dl className="mt-5 divide-y divide-border rounded-lg border border-border bg-surface">
        {faqs.map((f) => (
          <div key={f.q} className="p-5">
            <dt className="text-sm font-semibold text-fg">{f.q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-fg-subtle">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
