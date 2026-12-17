import { getDictionary } from "@/i18n/dictionaries";
import { ogImage, ogSize } from "@/lib/og";

export const alt = getDictionary("en").meta.ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("en");
}
