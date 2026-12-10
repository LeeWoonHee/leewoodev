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
          background:
            "radial-gradient(circle at 25% 20%, #151c36 0%, #06070c 72%)",
        }}
      >
        <svg
          width="132"
          height="132"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="appleGrad"
              x1="16"
              y1="14"
              x2="48"
              y2="50"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38f2ff" />
              <stop offset="100%" stopColor="#7c5cff" />
            </linearGradient>
          </defs>
          <rect
            x="3"
            y="3"
            width="58"
            height="58"
            rx="15"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2"
          />
          <path d="M18 16H26V40H44V48H18V16Z" fill="url(#appleGrad)" />
          <circle cx="44" cy="22" r="5" fill="#38f2ff" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
