"use client";

import { useRef, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  maxTilt?: number;
}

export default function TiltCard({
  children,
  className = "",
  cursorLabel,
  maxTilt = 7,
}: TiltCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    node.style.setProperty("--mouse-x", `${x.toFixed(1)}px`);
    node.style.setProperty("--mouse-y", `${y.toFixed(1)}px`);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const px = (x / Math.max(rect.width, 1)) - 0.5;
    const py = (y / Math.max(rect.height, 1)) - 0.5;
    const rotateY = px * maxTilt * 2;
    const rotateX = -py * maxTilt * 2;
    node.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <article
      ref={cardRef}
      className={`glass-card tilt-card ${className}`}
      data-cursor={cursorLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="card-glow" aria-hidden="true" />
      {children}
    </article>
  );
}
