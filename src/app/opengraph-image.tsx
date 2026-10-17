import { ImageResponse } from "next/og";

export const alt = "Zenora UI - Premium Open-Source Animated Components for React & Next.js";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(139, 92, 246, 0.22) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.2) 0%, transparent 45%)",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          color: "#ffffff",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "24px",
                color: "#ffffff",
                boxShadow: "0 8px 24px rgba(168, 85, 247, 0.35)",
              }}
            >
              Z
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                color: "#ffffff",
              }}
            >
              Zenora UI
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              fontSize: "15px",
              fontWeight: 500,
              color: "#d1d5db",
            }}
          >
            <span>v2.1</span>
            <span style={{ color: "#6b7280" }}>•</span>
            <span>Open Source Registry</span>
          </div>
        </div>

        {/* Hero Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 800,
              letterSpacing: "-1.5px",
              lineHeight: 1.15,
              margin: 0,
              background: "linear-gradient(180deg, #ffffff 40%, #9ca3af 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Craft Stunning Animated UIs for React &amp; Next.js
          </h1>
          <p
            style={{
              fontSize: "23px",
              lineHeight: 1.45,
              color: "#9ca3af",
              margin: 0,
            }}
          >
            A curated library of production-ready motion components, 3D galleries, text effects,
            and interactive physics powered by GSAP &amp; Framer Motion.
          </p>
        </div>

        {/* Feature Badges & Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "12px",
            }}
          >
            {["Framer Motion", "GSAP 3", "Tailwind CSS", "MCP Server Ready", "TypeScript"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#e5e7eb",
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>

          <div
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "#a855f7",
            }}
          >
            zenora-21.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
