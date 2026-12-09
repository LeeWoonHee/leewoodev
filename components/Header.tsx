"use client";

import { useEffect, useState } from "react";
import { COMPANY_NAME_EN, COMPANY_NAME_KO, NAV_ITEMS, type SectionThemeId } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

interface HeaderProps {
  activeSection: SectionThemeId;
  onLogoClick: () => void;
}

export default function Header({ activeSection, onLogoClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleBrandPress = () => {
    setMobileOpen(false);
    onLogoClick();
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <button
            type="button"
            className="brand-logo"
            onClick={handleBrandPress}
            aria-label="리우데브 홈으로 이동 (로고 5회 클릭 시 숨겨진 모드 전환)"
            data-cursor="HOME"
          >
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
                <rect
                  x="1"
                  y="1"
                  width="30"
                  height="30"
                  rx="8"
                  stroke="currentColor"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />
                <path
                  d="M9.5 8.5V22.5H22.5"
                  stroke="url(#brandGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="21.5" cy="11" r="2.6" fill="#38f2ff" />
                <defs>
                  <linearGradient
                    id="brandGrad"
                    x1="9"
                    y1="8"
                    x2="23"
                    y2="23"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#38f2ff" />
                    <stop offset="1" stopColor="#7c5cff" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-wordmark">{COMPANY_NAME_EN}</span>
              <span className="brand-sub">{COMPANY_NAME_KO}</span>
            </span>
          </button>

          <nav className="site-nav" aria-label="주요 섹션 이동">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
                aria-current={activeSection === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <MagneticButton
              href="#contact"
              className="btn-sm btn-ghost"
              cursorLabel="CONTACT"
            >
              프로젝트 문의
            </MagneticButton>
            <button
              type="button"
              className={`menu-toggle ${mobileOpen ? "is-open" : ""}`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              aria-label={mobileOpen ? "모바일 메뉴 닫기" : "모바일 메뉴 열기"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-drawer"
        className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="mobile-nav" aria-label="모바일 섹션 이동">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeSection === item.id ? "is-active" : ""}`}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.number}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
