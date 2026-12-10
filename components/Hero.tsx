"use client";

import { COMPANY_NAME_EN, COMPANY_NAME_KO } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

interface HeroProps {
  entered: boolean;
}

const HERO_CHARS = Array.from(COMPANY_NAME_KO);

export default function Hero({ entered }: HeroProps) {
  return (
    <section
      id="hero"
      className={`section hero-section ${entered ? "is-entered" : ""}`}
      data-theme-section="hero"
      aria-labelledby="hero-title"
    >
      <div className="container hero-inner">
        <div className="hero-kicker hero-animate">
          <span className="status-dot" aria-hidden="true" />
          <span>GAME &amp; WEB SOLO STUDIO</span>
          <span className="kicker-divider" aria-hidden="true">
            /
          </span>
          <span>{COMPANY_NAME_EN}</span>
        </div>

        <h1 id="hero-title" className="hero-title">
          <span className="hero-title-line">
            <span className="sr-only">{COMPANY_NAME_KO}</span>
            <span className="hero-chars" aria-hidden="true">
              {HERO_CHARS.map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="hero-char"
                  style={{ transitionDelay: `${0.08 + idx * 0.06}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
          <span className="hero-title-sub hero-animate">{COMPANY_NAME_EN}</span>
        </h1>

        <p className="hero-lead hero-animate">게임과 웹, 혼자서 끝까지 만듭니다.</p>

        <p className="hero-desc hero-animate">
          기획의 의도부터 인터랙티브 3D, 게임 플레이 루프, 프론트엔드와 배포까지.
          <br />
          불필요한 중간 단계 없이 하나의 일관된 완성도로 제품을 설계하고 구현합니다.
        </p>

        <div className="hero-cta hero-animate">
          <MagneticButton href="#work" className="btn-primary" cursorLabel="VIEW">
            <span>작업 보기</span>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M5 10h10m0 0-4-4m4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </MagneticButton>
          <MagneticButton href="#contact" className="btn-outline" cursorLabel="TALK">
            문의하기
          </MagneticButton>
        </div>

        <div className="hero-footer-bar hero-animate">
          <div className="hero-hint">
            <span className="hint-key">CLICK</span>
            <span>배경을 클릭하면 파티클 버스트가 반응합니다</span>
          </div>
          <a href="#about" className="scroll-cue" aria-label="아래 섹션으로 스크롤">
            <span>SCROLL</span>
            <span className="scroll-cue-line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
