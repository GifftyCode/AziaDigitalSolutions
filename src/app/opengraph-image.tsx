import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: software, apps, design, marketing and cloud`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card (WhatsApp, LinkedIn, X, Google Discover). Generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "linear-gradient(135deg,#07080f 0%,#14163a 60%,#2b2d63 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 30, letterSpacing: 6, color: "#f58a2e", textTransform: "uppercase" }}>
        Azia Digital Solutions
      </div>
      <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05, marginTop: 28, maxWidth: 940 }}>
        Digital solutions that move your business forward.
      </div>
      <div style={{ fontSize: 32, color: "#a3a7bd", marginTop: 32 }}>
        Software · Apps · Design · Marketing · Cloud
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: 14,
          background: "linear-gradient(90deg,#f58a2e,#e8452a)",
        }}
      />
    </div>,
    size,
  );
}
