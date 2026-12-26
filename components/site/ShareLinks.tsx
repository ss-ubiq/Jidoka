import { site } from "@/lib/site";

/** Plain share links (no third-party script or tracking). */
export function ShareLinks({ path, title }: { path: string; title: string }) {
  const url = `${site.url}${path}`;
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} – JIDOKA India\n${url}`)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent(`${title} – JIDOKA India`)}&body=${encodeURIComponent(url)}` },
  ];
  return (
    <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span>Share this page:</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="py-1 font-medium text-fg-subtle hover:text-accent hover:underline">
          {l.label}
        </a>
      ))}
    </p>
  );
}
