import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data/site";

export const alt = `${siteConfig.name} — Software Engineer | Full Stack Developer | Technology Consultant`;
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
          padding: "76px",
          background: "#0F0F0E",
          color: "#F6F2EA",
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
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "14px",
                background: "#FF5C26",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "23px",
                fontWeight: 800,
                color: "#111110",
              }}
            >
              DS
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#CBC5B9",
              }}
            >
              Software Engineer | Full Stack Developer | Consultant
            </div>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#FF5C26",
              color: "#111110",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            ~3 Years · India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "96px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.96,
              color: "#F6F2EA",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#D7D1C5",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Building bold, fast web apps, real-time platforms, and AI products that actually ship.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(246,242,234,0.16)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#A49E92",
          }}
        >
          <div>React · Next.js · Node.js · MongoDB · Cosmos DB · AI</div>
          <div style={{ color: "#FF6A3D", fontWeight: 700 }}>Open for projects &amp; roles</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
