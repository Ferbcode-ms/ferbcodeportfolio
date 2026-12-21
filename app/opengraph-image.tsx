import { ImageResponse } from "next/og";

export const alt =
  "Ferbcode — Custom Website Design & Next.js Development Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#2261e9",
          color: "#fbfbf8",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          <span>Ferbcode</span>
          <span style={{ opacity: 0.75, fontSize: 22, fontWeight: 400 }}>
            Custom Web Design &amp; Next.js Development
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
            }}
          >
            Websites built for speed, craft, and conversion.
          </div>
          <div
            style={{
              fontSize: 28,
              opacity: 0.85,
              fontWeight: 400,
            }}
          >
            Med Spas · Fitness Coaches · Service Businesses · Next.js
          </div>
        </div>
      </div>
    ),
    size
  );
}

