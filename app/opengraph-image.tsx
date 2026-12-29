import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data/site";

export const alt = `${siteConfig.name} — Senior Software Engineer | Full-Stack Developer | Technology Consultant`;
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
          background: "#FAF7F2",
          color: "#23211F",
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
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: "#C8461A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
                color: "#FAF7F2",
              }}
            >
              DS
            </div>
            <div style={{ fontSize: "20px", color: "#424240" }}>
              Senior Software Engineer | Full-Stack Developer | Consultant
            </div>
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid #F3C8B6",
              background: "#FFF1EB",
              color: "#B93F16",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            4+ Years · Ahmedabad, India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "92px",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 0.98,
              color: "#23211F",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#514D46",
              maxWidth: "900px",
              lineHeight: 1.38,
            }}
          >
            Building bright, thoughtful web apps, real-time platforms, and AI products that ship.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E6DFD5",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#767067",
          }}
        >
          <div>React · Next.js · Node.js · MongoDB · Cosmos DB · AI</div>
          <div style={{ color: "#C8461A", fontWeight: 600 }}>Open for projects &amp; roles</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
