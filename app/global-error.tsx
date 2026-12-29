"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          backgroundColor: "#ffffff",
          color: "#121212",
        }}
      >
        <div style={{ maxWidth: "460px", textAlign: "center" }}>
          <title>Something went wrong | Dev Shah</title>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#e04a14",
            }}
          >
            Unexpected Error
          </p>
          <h1 style={{ margin: "12px 0 0", fontSize: "32px", lineHeight: 1.15 }}>
            Something went wrong
          </h1>
          <p style={{ margin: "14px 0 28px", fontSize: "15px", lineHeight: 1.6, color: "#424240" }}>
            A critical rendering error occurred. Please try again to reload the page.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              height: "44px",
              padding: "0 24px",
              borderRadius: "999px",
              border: "none",
              backgroundColor: "#e04a14",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
