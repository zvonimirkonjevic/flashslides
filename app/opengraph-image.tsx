import { ImageResponse } from "next/og";

export const alt = "Flashslides — the slide engine built for agents";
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
          padding: "56px 68px",
          background:
            "radial-gradient(60% 70% at 18% 0%, rgba(122,166,255,0.28), transparent 70%), linear-gradient(180deg, #0d1a38 0%, #070d1b 100%)",
          color: "#f3f6fd",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(230, 235, 245, 0.16)",
            paddingBottom: "22px",
            fontSize: "18px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#8296bc",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "26px",
                height: "15px",
                borderRadius: "4px",
                background:
                  "linear-gradient(180deg, #7aa6ff 0%, #2a6af2 45%, #1b4fcc 100%)",
              }}
            />
            <span style={{ color: "#f3f6fd", fontWeight: 600 }}>
              flashslides
            </span>
          </div>
          <span>MCP SERVER · CLAUDE PLUGIN</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "78px",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              fontWeight: 500,
              color: "#ffffff",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            The slide engine built for agents.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#bac8e3",
            }}
          >
            Turn any document into an on-brand deck: interactive HTML with
            presenter mode, PDF and PPTX.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "17px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#8296bc",
          }}
        >
          <span>HTML · PDF · PPTX</span>
          <span>1920 × 1080</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
