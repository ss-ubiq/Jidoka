import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const shareImageSize = { width: 1200, height: 630 };

/** The picture WhatsApp, LinkedIn and Facebook show when a page is shared. */
export function shareImage(title: string, line: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0d1420", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>
          <svg width="64" height="64" viewBox="0 0 18 18" fill="none" style={{ marginRight: 20 }}>
            <rect x="1" y="1" width="16" height="16" rx="3" stroke="#5aa9f5" strokeWidth="1.2" />
            <circle cx="9" cy="9" r="3.4" stroke="#ffffff" strokeWidth="1.6" />
            <path d="M9 1.6V4.2M9 13.8v2.6M1.6 9H4.2M13.8 9h2.6" stroke="#ffffff" strokeWidth="1.6" />
          </svg>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: title.length > 24 ? 76 : 100, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 34, color: "#b8c4d6" }}>{line}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, borderTop: "2px solid #2b3a52", paddingTop: 28 }}>
          <span style={{ color: "#5aa9f5" }}>jidoka.in</span>
          <span>{`Call or WhatsApp ${site.phone}`}</span>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
