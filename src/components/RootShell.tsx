import { Geist } from "next/font/google";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "@/app/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext", "cyrillic"] });

const htmlLang: Record<Locale, string> = { en: "en", uz: "uz-Latn", ru: "ru" };

/** The <html> and <body> shared by every language's root layout. */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={`${geistSans.variable} antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:shadow"
        >
          {getDictionary(locale).skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
