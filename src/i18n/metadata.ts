import type { Metadata } from "next";
import { site } from "@/lib/site";
import { localePath, locales, ogLocales, type Locale } from "./config";
import { getDictionary } from "./dictionaries";

/** Links every language version to the others, so search engines show the right one. */
export const languageAlternates = {
  ...Object.fromEntries(locales.map((l) => [l, localePath(l)])),
  "x-default": "/",
};

export function homeMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const path = localePath(locale);
  return {
    metadataBase: new URL(site.url),
    title: { absolute: t.meta.title },
    description: t.meta.description,
    applicationName: site.name,
    alternates: { canonical: path, languages: languageAlternates },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}
