import type { MetadataRoute } from "next";
import { localePath, locales } from "@/i18n/config";
import { languageAlternates } from "@/i18n/metadata";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates).map(([lang, path]) => [lang, new URL(path, site.url).toString()]),
  );
  return [
    ...locales.map((l) => ({
      url: new URL(localePath(l), site.url).toString(),
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: { languages },
    })),
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
