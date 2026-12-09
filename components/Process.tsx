"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineHRef = useRef<SVGLineElement | null>(null);
  const lineVRef = useRef<SVGLineElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const lineH = lineHRef.current;
    const lineV = lineVRef.current;
    if (!section || !lineH || !lineV) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalLen = 1000;

    lineH.style.strokeDasharray = `${totalLen}`;
    lineV.style.strokeDasharray = `${totalLen}`;

    if (prefersReduced) {
      lineH.style.strokeDashoffset = "0";
      lineV.style.strokeDashoffset = "0";
      const timer = window.setTimeout(() => setActiveIndex(PROCESS_STEPS.length - 1), 0);
      return () => window.clearTimeout(timer);
    }

    lineH.style.strokeDashoffset = `${totalLen}`;
    lineV.style.strokeDashoffset = `${totalLen}`;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        end: "bottom 65%",
        scrub: 0.4,
        onUpdate: (self) => {
          const p = self.progress;
          const offset = totalLen * (1 - p);
          lineH.style.strokeDashoffset = `${offset}`;
          lineV.style.strokeDashoffset = `${offset}`;

          const step = Math.min(
            PROCESS_STEPS.length - 1,
            Math.floor(p * PROCESS_STEPS.length + 0.15)
          );
          setActiveIndex((prev) => (prev === step ? prev : step));
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section process-section"
      data-theme-section="process"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">04 / PROCESS</p>
          <h2 id="process-heading" className="section-title">
            <span className="line-mask">
              <span className="line-inner">명확한 4단계로</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">아이디어를 출시까지 연결합니다</span>
            </span>
          </h2>
        </div>

        <div className="process-timeline">
          <div className="process-rail" aria-hidden="true">
            <svg className="process-rail-svg" viewBox="0 0 1000 6" preserveAspectRatio="none">
              <line x1="0" y1="3" x2="1000" y2="3" className="process-rail-bg" />
              <line
                ref={lineHRef}
                x1="0"
                y1="3"
                x2="1000"
                y2="3"
                className="process-rail-progress"
              />
            </svg>
            <svg className="process-rail-svg-v" viewBox="0 0 6 1000" preserveAspectRatio="none">
              <line x1="3" y1="0" x2="3" y2="1000" className="process-rail-bg" />
              <line
                ref={lineVRef}
                x1="3"
                y1="0"
                x2="3"
                y2="1000"
                className="process-rail-progress"
              />
            </svg>
          </div>

          <ol className="process-steps">
            {PROCESS_STEPS.map((step, idx) => (
              <li
                key={step.number}
                className={`process-step ${idx <= activeIndex ? "is-active" : ""}`}
              >
                <div className="step-node" aria-hidden="true">
                  <span>{step.number}</span>
                </div>
                <div className="step-card glass-card">
                  <span className="step-en">{step.en}</span>
                  <h3>{step.ko}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
