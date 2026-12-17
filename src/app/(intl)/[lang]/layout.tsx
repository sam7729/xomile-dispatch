import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { RootShell } from "@/components/RootShell";
import { isLocale } from "@/i18n/config";
import { site } from "@/lib/site";

// Uzbek (/uz) and Russian (/ru) pages. English is served from the (en) group at "/".
export function generateStaticParams() {
  return [{ lang: "uz" }, { lang: "ru" }];
}

export const metadata: Metadata = { metadataBase: new URL(site.url) };

export const viewport: Viewport = { themeColor: "#172554" };

export default async function TranslatedLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang) || lang === "en") notFound();
  return <RootShell locale={lang}>{children}</RootShell>;
}
