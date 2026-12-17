import type { Metadata, Viewport } from "next";
import { RootShell } from "@/components/RootShell";
import { site } from "@/lib/site";

// English pages: the home page at "/", plus the Privacy Policy and Terms (English only).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
};

export const viewport: Viewport = { themeColor: "#172554" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
