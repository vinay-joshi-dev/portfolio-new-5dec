import { ImageResponse } from "next/og";

export const alt =
  "Vinay Joshi — Software Engineer & Creative Developer | Experimental Digital Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#F0EDE5",
        color: "#171717",
        padding: "56px",
        border: "8px solid #171717",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 18,
          letterSpacing: "0.2em",
          color: "#55524B",
        }}
      >
        <span>DIGITAL EXHIBITION // PORTFOLIO</span>
        <span style={{ color: "#FF5429" }}>VINAY JOSHI</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: "-0.04em",
          }}
        >
          VINAY JOSHI
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontStyle: "italic",
            color: "#2744D6",
          }}
        >
          I TURN IMPOSSIBLE IDEAS INTO INTERACTIVE REALITIES.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #171717",
          paddingTop: "20px",
          fontSize: 16,
          letterSpacing: "0.14em",
        }}
      >
        <span>
          SOFTWARE ENGINEER / CREATIVE DEVELOPER / DIGITAL PROBLEM SOLVER
        </span>
        <span style={{ color: "#FF5429" }}>ROOMS 01 — 07</span>
      </div>
    </div>,
    { ...size },
  );
}
