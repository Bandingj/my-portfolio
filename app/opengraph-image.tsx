import { ImageResponse } from "next/og";

export const alt = "Banding Drammeh Jawara, Cloud & DevOps Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialCard() {
  return new ImageResponse(
    <div style={{ background: "#0b1518", color: "#f1f5ee", display: "flex", padding: 95, flexDirection: "column", justifyContent: "center", height: "100%", width: "100%", borderTop: "22px solid #d5f687" }}>
      <div style={{ color: "#d5f687", fontSize: 28, display: "flex" }}>AWS · TERRAFORM · KUBERNETES</div>
      <div style={{ display: "flex", fontSize: 86, lineHeight: 1.05, margin: "28px 0", letterSpacing: "-5px", maxWidth: 980 }}>Banding Drammeh Jawara</div>
      <div style={{ display: "flex", fontSize: 32, color: "#b4c7c2" }}>Cloud & DevOps Engineer · Germany</div>
    </div>,
    size,
  );
}
