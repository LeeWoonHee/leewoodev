"use client";

import { useState } from "react";
import { TECH_ITEMS, type TechCategory, type TechItem } from "@/lib/constants";

const FILTER_OPTIONS: { id: TechCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "game", label: "Game & 3D" },
  { id: "web", label: "Frontend" },
  { id: "backend", label: "Backend" },
];

export default function Tech() {
  const [filter, setFilter] = useState<TechCategory>("all");
  const [selected, setSelected] = useState<TechItem | null>(null);

  const inspectorText = selected
    ? `${selected.name} — ${selected.info}`
    : "기술 태그를 눌러 보면 리우데브에서의 활용 방식을 확인할 수 있습니다.";

  return (
    <section
      id="tech"
      className="section tech-section"
      data-theme-section="tech"
      aria-labelledby="tech-heading"
    >
      <div className="container">
        <div className="section-header tech-header" data-reveal>
          <div>
            <p className="section-eyebrow">05 / TECH STACK</p>
            <h2 id="tech-heading" className="section-title">
              <span className="line-mask">
                <span className="line-inner">목적에 맞는 도구로</span>
              </span>
              <span className="line-mask">
                <span className="line-inner">가볍고 단단하게 구현합니다</span>
              </span>
            </h2>
          </div>

          <div className="tech-filters" role="group" aria-label="기술 스택 카테고리 필터">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`tech-filter ${filter === opt.id ? "is-active" : ""}`}
                aria-pressed={filter === opt.id}
                onClick={() => setFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tech-cloud" data-stagger>
          {TECH_ITEMS.map((item) => {
            const isMatch = filter === "all" || item.category === filter;
            const isSelected = selected?.name === item.name;
            return (
              <button
                key={item.name}
                type="button"
                className={`tech-pill ${!isMatch ? "is-dimmed" : ""} ${
                  isSelected ? "is-selected" : ""
                }`}
                data-cursor="STACK"
                onMouseEnter={() => setSelected(item)}
                onFocus={() => setSelected(item)}
                onClick={() => setSelected(item)}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="tech-inspector glass-card" aria-live="polite">
          <span className="inspector-label">STACK DETAIL</span>
          <p>{inspectorText}</p>
        </div>
      </div>
    </section>
  );
}
