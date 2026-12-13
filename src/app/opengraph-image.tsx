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
          justifyContent: "space-between",
          alignItems: "stretch",
          gap: "44px",
          padding: "56px 64px",
          backgroundColor: "#f8f9ff",
          color: "#0b1c30",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: "1 1 62%",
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
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z"
                  fill="#ffffff"
                />
                <path
                  d="M17 4.75l.65 1.85 1.85.65-1.85.65L17 9.75l-.65-1.85-1.85-.65 1.85-.65L17 4.75Z"
                  fill="#7ffc97"
                />
              </svg>
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 800,
                color: "#0b1c30",
              }}
            >
              {LANDING_COPY.brand.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                fontSize: "48px",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "#0b1c30",
              }}
            >
              {LANDING_COPY.hero.title}
            </div>
            <div
              style={{
                fontSize: "22px",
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
              gap: "12px",
            }}
          >
            {["Payday Safe-to-Spend", "GCash & Cash", "100% Local"].map(
              (pill) => (
                <div
                  key={pill}
                  style={{
                    padding: "10px 18px",
                    borderRadius: "9999px",
                    backgroundColor: "#eff4ff",
                    border: "1px solid #bdcaba",
                    color: "#006b2c",
                    fontSize: "18px",
                    fontWeight: 700,
                  }}
                >
                  {pill}
                </div>
              ),
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "360px",
            borderRadius: "28px",
            backgroundColor: "#006b2c",
            color: "#ffffff",
            padding: "36px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#dcffe4",
              }}
            >
              PAYDAY HORIZON · 15TH TO 30TH
            </span>
            <span
              style={{
                fontSize: "20px",
                color: "#f7fff2",
                marginTop: "12px",
              }}
            >
              Safe to spend today
            </span>
            <span
              style={{
                fontSize: "64px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#ffffff",
              }}
            >
              ₱485
            </span>
            <span
              style={{
                fontSize: "18px",
                color: "#dcffe4",
              }}
            >
              Remaining: ₱5,335 · 11 days left
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              borderTop: "1px solid rgba(255,255,255,0.22)",
              paddingTop: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "18px",
                color: "#f7fff2",
              }}
            >
              <span>GCash + Cash + Bank</span>
              <span style={{ fontWeight: 800 }}>₱21,550</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "16px",
                color: "#7ffc97",
                fontWeight: 700,
              }}
            >
              <span>Browser Sandbox</span>
              <span>0 KB Uploaded</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
