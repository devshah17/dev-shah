import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px",
          background: "#0B0C0F",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "#13161E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#818CF8",
              }}
            >
              DS
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#A1A1AA",
                letterSpacing: "0.08em",
              }}
            >
              {siteConfig.role}
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(129,140,248,0.35)",
              background: "rgba(99,102,241,0.14)",
              color: "#A5B4FC",
              fontSize: "18px",
            }}
          >
            {siteConfig.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#D4D4D8",
              maxWidth: "920px",
              lineHeight: 1.35,
            }}
          >
            {siteConfig.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "19px",
            color: "#A1A1AA",
          }}
        >
          <div>Next.js · React · TypeScript · Node.js · MongoDB · SQL</div>
          <div style={{ color: "#818CF8" }}>Cloud · DevOps · AI Systems</div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
