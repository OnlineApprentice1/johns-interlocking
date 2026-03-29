import { ImageResponse } from "next/og";
import { palette, ogGradients } from "@/lib/palette";

export const runtime = "edge";
export const alt = "Johns Interlocking — Premium Interlocking Stone & Hardscaping";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end",
        width: "100%", height: "100%", padding: "72px",
        background: ogGradients.background,
        color: "white", fontFamily: "sans-serif",
        position: "relative", overflow: "hidden",
      }}>
        {/* Radial glow top-right */}
        <div style={{
          position: "absolute", top: "-80px", right: "60px", width: "480px", height: "480px",
          background: ogGradients.glow,
          borderRadius: "50%",
        }} />

        {/* Subtle grid lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `repeating-linear-gradient(0deg, ${ogGradients.gridLine} 0px, ${ogGradients.gridLine} 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, ${ogGradients.gridLine} 0px, ${ogGradients.gridLine} 1px, transparent 1px, transparent 60px)`,
        }} />

        {/* Accent top bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "5px",
          background: ogGradients.accentText,
        }} />

        {/* Tagline label */}
        <div style={{
          fontSize: 18, fontWeight: 700, letterSpacing: "0.18em",
          textTransform: "uppercase" as const,
          color: ogGradients.accentText,
          marginBottom: 20, position: "relative",
        }}>
          Premium Interlocking Stone &amp; Hardscaping
        </div>

        {/* Business name */}
        <div style={{
          fontSize: 72, fontWeight: 800, lineHeight: 1.05,
          position: "relative", color: "#ffffff",
        }}>
          Johns Interlocking
        </div>

        {/* Accent rule */}
        <div style={{
          width: "120px", height: "4px",
          background: ogGradients.accentText,
          marginTop: 24, marginBottom: 20, position: "relative",
        }} />

        {/* Location / service area */}
        <div style={{
          fontSize: 24, opacity: 0.75, position: "relative",
          color: palette.surface1.hex,
        }}>
          Brampton &amp; GTA West — ON
        </div>
      </div>
    ),
    { ...size }
  );
}
