import { isLocale } from "@/i18n/config";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Xomile Dispatch";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "uz" }, { lang: "ru" }];
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return ogImage(isLocale(lang) ? lang : "en");
}
