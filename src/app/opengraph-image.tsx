import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#141518",
          color: "#f7f7f4",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 48, fontWeight: 700, letterSpacing: -1.5 }}>
          <svg width="72" height="72" viewBox="170 170 660 660">
            <g strokeWidth="52" strokeLinejoin="round">
              <path d="M343 336.8L506.2 500L343 663.2L294.8 615L409.8 500L294.8 385Z" fill="#ff5a1f" stroke="#ff5a1f" />
              <path d="M438.8 281L487 232.8L680.2 426L583.8 426Z" fill="#f7f7f4" stroke="#f7f7f4" />
              <path d="M583.8 574L680.2 574L487 767.2L438.8 719Z" fill="#f7f7f4" stroke="#f7f7f4" />
            </g>
          </svg>
          {siteConfig.shortName}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, maxWidth: 980 }}>{siteConfig.tagline}</div>
          <div style={{ display: "flex", width: 160, height: 10, background: "#ff5a1f" }} />
        </div>
        <div style={{ fontSize: 26, color: "#a9abb2" }}>Websites · Mobile apps · Dashboards · Data · UI/UX</div>
      </div>
    ),
    size,
  );
}
