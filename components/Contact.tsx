"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

interface ContactProps {
  onNotify: (message: string) => void;
}

export default function Contact({ onNotify }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = CONTACT_EMAIL;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      setCopied(true);
      onNotify(`이메일(${CONTACT_EMAIL})이 클립보드에 복사되었습니다.`);

      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      onNotify(`복사에 실패했습니다. 직접 입력해 주세요: ${CONTACT_EMAIL}`);
    }
  };

  return (
    <section
      id="contact"
      className="section contact-section"
      data-theme-section="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-card glass-card" data-reveal>
          <div className="contact-glow" aria-hidden="true" />
          <p className="section-eyebrow">06 / CONTACT</p>
          <h2 id="contact-heading" className="contact-title">
            <span className="line-mask">
              <span className="line-inner">함께 만들 다음 프로젝트를</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">편하게 들려주세요.</span>
            </span>
          </h2>
          <p className="contact-sub">
            게임 프로토타입, 인터랙티브 브랜드 웹, 서비스 개발까지. 아직 구체적인 기획서가 없더라도
            간단한 아이디어 메모만으로 대화를 시작할 수 있습니다.
          </p>

          <div className="contact-email-box">
            <div className="email-meta">
              <span className="email-label">DIRECT EMAIL</span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="email-address">
                {CONTACT_EMAIL}
              </a>
            </div>
            <MagneticButton
              className="btn-outline"
              cursorLabel="COPY"
              onClick={handleCopyEmail}
              aria-label={`이메일 주소 ${CONTACT_EMAIL} 복사`}
            >
              {copied ? (
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 10.5L8.2 14.2L15.8 6.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                  <rect
                    x="7"
                    y="7"
                    width="9"
                    height="9"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              )}
              <span>{copied ? "복사 완료" : "이메일 복사"}</span>
            </MagneticButton>
          </div>

          <div className="contact-actions">
            <MagneticButton
              href={CONTACT_MAILTO}
              className="btn-primary btn-lg"
              cursorLabel="MAIL"
            >
              <span>메일로 프로젝트 문의하기</span>
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                <path
                  d="M5 15L15 5M15 5H7.5M15 5V12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
