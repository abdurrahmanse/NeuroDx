import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#fdfbf9",
        color: "#171110",
      }}
    >
      <div style={{ fontSize: 112 }}>{siteConfig.name}</div>
      <div style={{ fontSize: 40, color: "#c8102e" }}>{siteConfig.tagline}</div>
    </div>,
    size,
  );
}
