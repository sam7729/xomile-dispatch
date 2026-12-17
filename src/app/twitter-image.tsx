import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: truck dispatch for owner-operators, ${site.price.display} per truck per week`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#172554", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: "#fbbf24", display: "flex", alignItems: "center", justifyContent: "center", color: "#172554", fontSize: 44 }}>X</div>
          {site.name}
        </div>
        <div style={{ marginTop: 48, fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>{`Truck dispatch for a flat ${site.price.display} a week`}</div>
        <div style={{ marginTop: 32, fontSize: 32, color: "#cbd5e1" }}>Owner-operators and small fleets · 48 states · No percentage, no contract</div>
      </div>
    ),
    size,
  );
}
