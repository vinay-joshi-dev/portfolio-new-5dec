import { ImageResponse } from "next/og";

export const alt =
  "Vinay Joshi — Software Engineer, Full-Stack Developer & AI Engineer";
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
        backgroundColor: "#FAFAFA",
        color: "#09090B",
        padding: "64px 72px",
        border: "1px solid #E4E4E7",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #E4E4E7",
          paddingBottom: "24px",
          fontSize: 18,
          letterSpacing: "0.08em",
          color: "#52525B",
        }}
      >
        <span>VINAY JOSHI // PORTFOLIO</span>
        <span>INDIA · AVAILABLE</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: "#09090B",
          }}
        >
          <span>Vinay Joshi</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 400,
            color: "#52525B",
            maxWidth: "880px",
            lineHeight: 1.35,
          }}
        >
          Software Engineer building full-stack web applications, SaaS products, and practical AI-powered systems.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #E4E4E7",
          paddingTop: "24px",
          fontSize: 18,
          color: "#52525B",
        }}
      >
        <span>Full-Stack Developer at DuoChat</span>
        <span>github.com/vinay-joshi-dev</span>
      </div>
    </div>,
    { ...size }
  );
}
