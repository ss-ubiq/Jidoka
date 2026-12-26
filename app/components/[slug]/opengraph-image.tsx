import { keywordBySlug, keywordPages } from "@/data/keywords";
import { shareImage, shareImageSize } from "@/lib/shareImage";

export const alt = "JIDOKA component guide";
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return keywordPages.map((k) => ({ slug: k.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return shareImage(keywordBySlug.get(slug)?.term ?? "Industrial Components", "Types, sizes and part numbers. Request a price.");
}
