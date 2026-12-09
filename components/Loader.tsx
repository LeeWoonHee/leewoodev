"use client";

import { useEffect, useState } from "react";

interface LoaderProps {
  onRevealStart: () => void;
}

export default function Loader({ onRevealStart }: LoaderProps) {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<"counting" | "revealing" | "done">("counting");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const t = window.setTimeout(() => {
        setPercent(100);
        setPhase("done");
        onRevealStart();
      }, 60);
      return () => window.clearTimeout(t);
    }

    document.body.classList.add("is-loading");
    const duration = 920;
    const start = performance.now();
    let rafId = 0;
    let doneTimer = 0;
    let revealTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        revealTimer = window.setTimeout(() => {
          setPhase("revealing");
          document.body.classList.remove("is-loading");
          onRevealStart();

          doneTimer = window.setTimeout(() => {
            setPhase("done");
          }, 900);
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
      document.body.classList.remove("is-loading");
    };
  }, [onRevealStart]);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader ${phase === "revealing" ? "is-revealing" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader-curtain preloader-curtain--top" />
      <div className="preloader-curtain preloader-curtain--bottom" />
      <div className="preloader-inner">
        <div className="preloader-brand">
          <span className="preloader-dot" />
          <span>LEEWOO DEV</span>
        </div>
        <div className="preloader-counter">{String(percent).padStart(3, "0")}%</div>
        <div className="preloader-bar-track">
          <div className="preloader-bar-fill" style={{ width: `${percent}%` }} />
        </div>
        <p className="preloader-caption">INITIALIZING INTERACTIVE 3D EXPERIENCE</p>
      </div>
    </div>
  );
}
