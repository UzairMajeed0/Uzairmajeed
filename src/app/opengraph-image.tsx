import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Muhammad Uzair Majeed, Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0c0c0d", color: "#f3f0ea", padding: 72, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 110,
            width: 380,
            height: 380,
            borderRadius: 999,
            background: "radial-gradient(circle at 32% 28%, #ffffff 0%, #ffc2a8 18%, #f2541b 52%, #3a1a55 100%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "#f3f0ea", color: "#0c0c0d", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
              UM
            </div>
            Muhammad Uzair Majeed
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>Product Designer crafting meaningful digital experiences.</div>
            <div style={{ fontSize: 28, marginTop: 28, color: "#948f85" }}>UX strategy · Web & mobile products · Lahore, Pakistan</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
