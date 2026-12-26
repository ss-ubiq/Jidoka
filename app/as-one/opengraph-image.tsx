import { shareImage, shareImageSize } from "@/lib/shareImage";

export const alt = "AS ONE & AXEL GLOBAL – JIDOKA India";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage("AS ONE & AXEL GLOBAL", "Imported and resold in India to individual order");
}
