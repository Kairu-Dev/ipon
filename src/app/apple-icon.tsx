import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#006b2c",
          borderRadius: "40px",
        }}
      >
        <svg
          width="116"
          height="116"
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
    ),
    { ...size },
  );
}
