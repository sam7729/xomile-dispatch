import { ImageResponse } from "next/og";
import { fmt, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "./site";

export const ogSize = { width: 1200, height: 630 };

/** Social preview image (Open Graph and Twitter) in the given language. */
export function ogImage(locale: Locale) {
  const t = getDictionary(locale).meta;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0b1736", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <svg width="84" height="84" viewBox="0 0 64 64">
            <path d="M6 9 Q32 1 58 9 V34 Q58 53 32 62 Q6 53 6 34 Z" fill="#fbbf24" />
            <path d="M10 12 Q32 5.5 54 12 V34 Q54 50 32 58 Q10 50 10 34 Z" fill="none" stroke="#0b1736" strokeWidth="2" />
            <path d="M21 18 L43 46 M43 18 L21 46" stroke="#0b1736" strokeWidth="8" strokeLinecap="round" />
          </svg>
          {site.name}
        </div>
        <div style={{ marginTop: 48, fontSize: locale === "en" ? 72 : 62, fontWeight: 700, lineHeight: 1.1 }}>{fmt(t.ogTitle, { price: site.price.display })}</div>
        <div style={{ marginTop: 32, fontSize: 30, color: "#cbd5e1" }}>{t.ogSubtitle}</div>
      </div>
    ),
    ogSize,
  );
}
