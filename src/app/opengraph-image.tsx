import { ImageResponse } from "next/og";

export const alt =
  "Buntless — Vintage-Ballpark Verified Startup & Builder Ranking League";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF6EE",
          border: "18px solid #1F4E3D",
          padding: "56px 64px",
          color: "#1C2421",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#1F4E3D",
              color: "#E2C374",
              padding: "10px 20px",
              borderRadius: 8,
              fontSize: 22,
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: "0.14em",
            }}
          >
            INAUGURAL SEASON 2026 • YELLOW BRICK FOUNDRY
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 112,
              height: 112,
              borderRadius: 999,
              background: "#C9A24B",
              border: "5px solid #1F4E3D",
              color: "#1C2421",
              fontSize: 44,
              fontWeight: 900,
            }}
          >
            95
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              lineHeight: 1.02,
              color: "#1C2421",
            }}
          >
            Buntless
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#1F4E3D",
              fontWeight: 700,
            }}
          >
            Verified Startup &amp; Builder Ranking League
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#4E5B55",
              fontFamily: "sans-serif",
            }}
          >
            Flippable 5-Tool Collector Cards • Live 30-Check SEO &amp; GEO Grader • 48-Hour Slugfest • Front Office VC Index
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px dashed #C63D2F",
            paddingTop: 22,
            fontSize: 22,
            fontFamily: "monospace",
            color: "#1F4E3D",
            fontWeight: 700,
          }}
        >
          <span>SERIES 1 FOUNDING CARDS: #001 – #005</span>
          <span style={{ color: "#C63D2F" }}>ZERO FABRICATED STARTUPS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
