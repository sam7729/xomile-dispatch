import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: truck dispatch for owner-operators, ${site.price.display} per truck per week`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
        <div style={{ marginTop: 48, fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>{`Truck dispatch for a flat ${site.price.display} a week`}</div>
        <div style={{ marginTop: 32, fontSize: 32, color: "#cbd5e1" }}>Owner-operators and small fleets · 48 states · No percentage, no contract</div>
      </div>
    ),
    size,
  );
}
