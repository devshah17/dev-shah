import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data/site";

export const alt = `${siteConfig.name} — Software Engineer & Technology Consultant`;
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
          background: "#FAF8F4",
          color: "#181715",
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
                background: "#14534A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
                color: "#FAF8F4",
              }}
            >
              DS
            </div>
            <div
              style={{
                fontSize: "19px",
                color: "#4A4842",
                letterSpacing: "0.01em",
              }}
            >
              Software Engineer | Full Stack Developer | Technology Consultant
            </div>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid #C6DDD8",
              background: "#EBF3F1",
              color: "#14534A",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            Open for Consulting &amp; Roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
              color: "#141413",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#4A4842",
              maxWidth: "900px",
              lineHeight: 1.38,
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
            borderTop: "1px solid #E4DFD5",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#737067",
          }}
        >
          <div>Web Platforms · Product Engineering · AI &amp; Cloud Solutions</div>
          <div style={{ color: "#14534A", fontWeight: 600 }}>India · Working Worldwide</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
