import { ImageResponse } from "next/og";
import { COMPANY_NAME_EN, CONTACT_EMAIL } from "./constants";
import { SITE_TITLE, SITE_URL } from "./seo";

export const OG_IMAGE_ALT = SITE_TITLE;

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_CONTENT_TYPE = "image/png";

const FEATURED_TAGS = ["THREE.JS", "WEBGL", "UNITY", "NEXT.JS", "TYPESCRIPT"];

export function createSocialCardResponse() {
  const displayHost = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          backgroundColor: "#06070c",
          backgroundImage:
            "radial-gradient(circle at 82% 46%, rgba(124, 92, 255, 0.34) 0%, rgba(28, 78, 216, 0.18) 32%, rgba(6, 7, 12, 0) 64%), radial-gradient(circle at 74% 34%, rgba(56, 242, 255, 0.24) 0%, rgba(6, 7, 12, 0) 45%), radial-gradient(circle at 12% 85%, rgba(56, 242, 255, 0.12) 0%, rgba(6, 7, 12, 0) 42%)",
          color: "#f4f7ff",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Decorative orbital rings on the right */}
        <svg
          width="520"
          height="520"
          viewBox="0 0 520 520"
          fill="none"
          style={{
            position: "absolute",
            right: -36,
            top: 55,
          }}
        >
          <defs>
            <linearGradient
              id="ringGrad"
              x1="60"
              y1="60"
              x2="460"
              y2="460"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38f2ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#7c5cff" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient id="orbCore" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#38f2ff" stopOpacity="0.48" />
              <stop offset="58%" stopColor="#7c5cff" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="260" cy="260" r="196" fill="url(#orbCore)" />
          <circle
            cx="260"
            cy="260"
            r="172"
            stroke="url(#ringGrad)"
            strokeOpacity="0.42"
            strokeWidth="1.8"
          />
          <ellipse
            cx="260"
            cy="260"
            rx="218"
            ry="84"
            stroke="#38f2ff"
            strokeOpacity="0.35"
            strokeWidth="1.6"
            transform="rotate(-22 260 260)"
          />
          <ellipse
            cx="260"
            cy="260"
            rx="192"
            ry="74"
            stroke="#7c5cff"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            transform="rotate(28 260 260)"
          />
          <polygon
            points="260,136 368,198 368,322 260,384 152,322 152,198"
            stroke="url(#ringGrad)"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          <circle cx="388" cy="176" r="7" fill="#38f2ff" />
          <circle cx="148" cy="348" r="5" fill="#c084fc" />
        </svg>

        {/* Top Header */}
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
              gap: 16,
            }}
          >
            <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient
                  id="markGrad"
                  x1="12"
                  y1="12"
                  x2="52"
                  y2="52"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#38f2ff" />
                  <stop offset="100%" stopColor="#7c5cff" />
                </linearGradient>
              </defs>
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="16"
                fill="#0d1120"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
              <path d="M18 16H26V40H44V48H18V16Z" fill="url(#markGrad)" />
              <circle cx="44" cy="22" r="5" fill="#38f2ff" />
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "8px 18px",
                borderRadius: 999,
                border: "1px solid rgba(56, 242, 255, 0.28)",
                background: "rgba(12, 16, 30, 0.8)",
                fontSize: 18,
                letterSpacing: "0.14em",
                color: "#38f2ff",
                fontWeight: 700,
              }}
            >
              <span>GAME &amp; WEB SOLO STUDIO</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#8e9ab8",
              letterSpacing: "0.08em",
            }}
          >
            {displayHost}
          </div>
        </div>

        {/* Main Brand Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 740,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#f4f7ff",
            }}
          >
            {COMPANY_NAME_EN}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.38,
              color: "#c4cde3",
              fontWeight: 500,
            }}
          >
            One-Stop Game, Interactive 3D &amp; Modern Web Engineering Studio
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 8,
            }}
          >
            {FEATURED_TAGS.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  background: "rgba(18, 23, 40, 0.78)",
                  color: "#e2e8f8",
                  fontSize: 16,
                  letterSpacing: "0.08em",
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 22,
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            fontSize: 18,
            color: "#8e9ab8",
          }}
        >
          <div style={{ display: "flex", gap: 20 }}>
            <span style={{ color: "#38f2ff", fontWeight: 700 }}>
              PLANNING → PROTOTYPE → LAUNCH
            </span>
          </div>
          <div style={{ display: "flex", color: "#c4cde3" }}>
            {CONTACT_EMAIL}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
