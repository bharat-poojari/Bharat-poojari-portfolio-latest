import { ImageResponse } from "next/og";
import { site } from "@/content/site";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;
export default function Image() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#08090d", color: "#eef0f6" }}>
      <div style={{ fontSize: 76 }}>{site.name}</div>
      <div style={{ fontSize: 32, color: "#6ea8ff", marginTop: 24 }}>{site.title}</div>
      <div style={{ fontSize: 28, color: "#a3a9ba", marginTop: 40 }}>Sirsi, Karnataka</div>
    </div>), size);
}
