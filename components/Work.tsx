"use client";

import { useState } from "react";
import { WORK_SAMPLES } from "@/lib/constants";

function WorkVisual({ variant }: { variant: 1 | 2 | 3 | 4 }) {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 420 280" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="wk1" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#38f2ff" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#4338ca" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="280" fill="url(#wk1)" />
        <g stroke="#38f2ff" strokeOpacity="0.32" fill="none">
          <path d="M20 250 L210 130 L400 250" />
          <path d="M80 250 L210 130 L340 250" />
          <path d="M145 250 L210 130 L275 250" />
          <line x1="60" y1="220" x2="360" y2="220" />
          <line x1="110" y1="190" x2="310" y2="190" />
          <line x1="155" y1="162" x2="265" y2="162" />
        </g>
        <polygon
          points="210,56 268,90 268,156 210,190 152,156 152,90"
          fill="none"
          stroke="#38f2ff"
          strokeWidth="1.8"
        />
        <polygon
          points="210,76 250,100 250,146 210,170 170,146 170,100"
          fill="#38f2ff"
          fillOpacity="0.1"
          stroke="#a855f7"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg viewBox="0 0 420 280" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="wk2" cx="55%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#1d4ed8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="280" fill="url(#wk2)" />
        <g fill="none" strokeWidth="1.5">
          <ellipse
            cx="210"
            cy="140"
            rx="135"
            ry="48"
            stroke="#c084fc"
            strokeOpacity="0.55"
            transform="rotate(-18 210 140)"
          />
          <ellipse
            cx="210"
            cy="140"
            rx="110"
            ry="38"
            stroke="#38f2ff"
            strokeOpacity="0.5"
            transform="rotate(24 210 140)"
          />
          <circle
            cx="210"
            cy="140"
            r="46"
            stroke="#ffffff"
            strokeOpacity="0.28"
            fill="#a855f7"
            fillOpacity="0.12"
          />
          <circle cx="316" cy="108" r="5" fill="#38f2ff" />
          <circle cx="128" cy="182" r="4" fill="#e879f9" />
        </g>
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg viewBox="0 0 420 280" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="wk3" cx="48%" cy="50%" r="58%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#ec4899" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="280" fill="url(#wk3)" />
        <g stroke="#fbbf24" strokeOpacity="0.42" fill="none" strokeWidth="1.4">
          <rect x="130" y="64" width="44" height="44" rx="8" />
          <rect x="188" y="64" width="44" height="44" rx="8" fill="#f59e0b" fillOpacity="0.2" />
          <rect x="246" y="64" width="44" height="44" rx="8" />
          <rect x="130" y="122" width="44" height="44" rx="8" fill="#ec4899" fillOpacity="0.22" />
          <rect x="188" y="122" width="44" height="44" rx="8" />
          <rect x="246" y="122" width="44" height="44" rx="8" fill="#38f2ff" fillOpacity="0.18" />
          <rect x="188" y="180" width="44" height="44" rx="8" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 280" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="wk4" cx="50%" cy="52%" r="60%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.38" />
          <stop offset="65%" stopColor="#0ea5e9" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="280" fill="url(#wk4)" />
      <path
        d="M36 205 C95 190, 120 112, 175 138 C225 162, 255 82, 315 106 C348 119, 372 92, 392 78"
        fill="none"
        stroke="#34d399"
        strokeWidth="2.2"
      />
      <path
        d="M36 225 C105 215, 145 162, 200 174 C250 185, 290 132, 392 124"
        fill="none"
        stroke="#38f2ff"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
      <circle cx="175" cy="138" r="5" fill="#34d399" />
      <circle cx="315" cy="106" r="5" fill="#38f2ff" />
    </svg>
  );
}

export default function Work() {
  const [activeId, setActiveId] = useState<string>(WORK_SAMPLES[0].id);

  return (
    <section
      id="work"
      className="section work-section"
      data-theme-section="work"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="section-header work-header" data-reveal>
          <div>
            <p className="section-eyebrow">03 / WORK</p>
            <h2 id="work-heading" className="section-title">
              <span className="line-mask">
                <span className="line-inner">콘셉트 쇼케이스</span>
              </span>
            </h2>
            <p className="section-lead">
              실제 공개 가능한 포트폴리오를 정리 중입니다. 아래 항목은 리우데브의 제작 방향을
              보여주는 <strong>샘플 / 준비 중</strong> 플레이스홀더 카드입니다.
            </p>
          </div>
          <div className="work-notice-pill">
            <span className="notice-dot" aria-hidden="true" />
            <span>샘플 / 준비 중 플레이스홀더</span>
          </div>
        </div>

        <div className="work-showcase" data-stagger>
          {WORK_SAMPLES.map((item) => {
            const isActive = item.id === activeId;
            return (
              <article
                key={item.id}
                className={`work-card ${isActive ? "is-active" : ""}`}
                tabIndex={0}
                data-work-card
                data-cursor={isActive ? "SAMPLE" : "EXPAND"}
                data-expanded={isActive ? "true" : "false"}
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(item.id);
                  }
                }}
              >
                <div className="work-visual" aria-hidden="true">
                  <WorkVisual variant={item.variant} />
                </div>
                <div className="work-overlay">
                  <div className="work-top">
                    <span className="work-index">{item.index}</span>
                    <span className="work-badge">{item.badge}</span>
                  </div>
                  <div className="work-body">
                    <span className="work-category">{item.category}</span>
                    <h3 className="work-title">{item.title}</h3>
                    <p className="work-desc">{item.description}</p>
                    <div className="work-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
