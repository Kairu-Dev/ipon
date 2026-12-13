import { ImageResponse } from "next/og";
import { LANDING_COPY } from "@/locale/landing";

export const alt = LANDING_COPY.seo.ogTitle;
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
          padding: "64px 72px",
          backgroundColor: "#f8f9ff",
          color: "#0b1c30",
          fontFamily: "sans-serif",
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
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "#006b2c",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            ₱
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              color: "#006b2c",
            }}
          >
            {LANDING_COPY.brand.name}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#0b1c30",
            }}
          >
            {LANDING_COPY.hero.title}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#3e4a3d",
            }}
          >
            {LANDING_COPY.seo.ogDescription}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
          }}
        >
          {["Payday Safe-to-Spend", "GCash & Cash Wallets", "100% Local Import"].map(
            (pill) => (
              <div
                key={pill}
                style={{
                  padding: "12px 22px",
                  borderRadius: "9999px",
                  backgroundColor: "#eff4ff",
                  border: "1px solid #bdcaba",
                  color: "#006b2c",
                  fontSize: "20px",
                  fontWeight: 700,
                }}
              >
                {pill}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
