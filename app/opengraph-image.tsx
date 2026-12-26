import { shareImage, shareImageSize } from "@/lib/shareImage";

export const alt = "JIDOKA – industrial components in India";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage("Industrial Components", "Gears, bearings, belts, springs, pins, clamps and more");
}
