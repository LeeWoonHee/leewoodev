"use client";

import { COMPANY_NAME_EN, COMPANY_NAME_KO, CONTACT_EMAIL } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

export default function Footer() {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            {COMPANY_NAME_EN} <span>{COMPANY_NAME_KO}</span>
          </div>
          <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email">
            {CONTACT_EMAIL}
          </a>
          <p className="footer-copy">
            © 2026 {COMPANY_NAME_EN}. Game &amp; Web Solo Studio. All rights reserved.
          </p>
          <p className="footer-hint">Hidden mode: 상단 로고를 5번 연속 클릭해 보세요.</p>
        </div>

        <MagneticButton
          className="btn-outline"
          cursorLabel="TOP"
          aria-label="페이지 맨 위로 이동"
          onClick={scrollToTop}
        >
          <span>맨 위로</span>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
            <path
              d="M10 15V5M10 5L5.5 9.5M10 5L14.5 9.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </MagneticButton>
      </div>
    </footer>
  );
}
