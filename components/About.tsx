"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT_PILLARS, STUDIO_METRICS } from "@/lib/constants";
import TiltCard from "./TiltCard";

export default function About() {
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() => STUDIO_METRICS.map(() => 0));

  useEffect(() => {
    const node = metricsRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let triggered = false;

    const startCountUp = () => {
      if (triggered) return;
      triggered = true;

      if (prefersReduced) {
        setCounts(STUDIO_METRICS.map((m) => m.target));
        return;
      }

      const duration = 1150;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(STUDIO_METRICS.map((m) => Math.round(m.target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="about"
      className="section about-section"
      data-theme-section="about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">01 / ABOUT</p>
          <h2 id="about-heading" className="section-title">
            <span className="line-mask">
              <span className="line-inner">작지만 빠르고,</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">처음부터 끝까지 책임지는 1인 개발 회사</span>
            </span>
          </h2>
          <p className="section-lead">
            리우데브는 게임 개발의 실시간 인터랙션 감각과 웹 개발의 견고한 엔지니어링을 결합한
            1인 스튜디오입니다. 커뮤니케이션 손실 없이 핵심에 집중해, 실제로 작동하고 기억에 남는
            결과물을 만듭니다.
          </p>
        </div>

        <div className="about-pillars" data-stagger>
          {ABOUT_PILLARS.map((pillar) => (
            <TiltCard key={pillar.index} className="pillar-card" cursorLabel="ABOUT">
              <span className="pillar-index">{pillar.index}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </TiltCard>
          ))}
        </div>

        <div
          ref={metricsRef}
          className="metrics-strip"
          data-stagger
          aria-label="스튜디오 운영 기준 지표"
        >
          {STUDIO_METRICS.map((metric, idx) => (
            <div key={metric.label} className="metric-item">
              <div className="metric-value">
                <span>{counts[idx]}</span>
                <span className="metric-unit">{metric.unit}</span>
              </div>
              <p className="metric-label">{metric.label}</p>
              <span className="metric-note">{metric.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
