import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FAF6EE",
          border: "12px solid #1F4E3D",
          borderRadius: 32,
          color: "#1F4E3D",
          fontSize: 100,
          fontWeight: 900,
          fontFamily: "Georgia, serif",
        }}
      >
        B
      </div>
    ),
    { ...size }
  );
}
