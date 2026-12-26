import { shareImage, shareImageSize } from "@/lib/shareImage";

export const alt = "CLUNT Bearings – JIDOKA India";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage("CLUNT Bearings", "Sole distributor in India");
}
