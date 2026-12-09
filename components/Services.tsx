"use client";

import TiltCard from "./TiltCard";

export default function Services() {
  return (
    <section
      id="services"
      className="section services-section"
      data-theme-section="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="section-header" data-reveal>
          <p className="section-eyebrow">02 / SERVICES</p>
          <h2 id="services-heading" className="section-title">
            <span className="line-mask">
              <span className="line-inner">플레이의 재미와</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">웹의 완성도를 한 곳에서</span>
            </span>
          </h2>
        </div>

        <div className="services-row" data-stagger>
          <TiltCard className="service-card" cursorLabel="GAME" maxTilt={6}>
            <div className="service-card-top">
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
                  <polygon
                    points="24,4 42,14 42,34 24,44 6,34 6,14"
                    stroke="url(#gameGrad)"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points="24,12 35,18 35,30 24,36 13,30 13,18"
                    stroke="url(#gameGrad)"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                  />
                  <circle cx="24" cy="24" r="4" fill="#38f2ff" />
                  <defs>
                    <linearGradient
                      id="gameGrad"
                      x1="6"
                      y1="4"
                      x2="42"
                      y2="44"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#38f2ff" />
                      <stop offset="1" stopColor="#7c5cff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="service-tag">TRACK 01 · GAME</span>
            </div>

            <h3 className="service-title">
              게임 개발 <span>Game Development</span>
            </h3>
            <p className="service-desc">
              손맛이 살아있는 캐주얼 게임부터 브라우저 위에서 바로 실행되는 인터랙티브 3D 경험까지,
              60fps 퍼포먼스와 직관적인 플레이 루프를 중심으로 제작합니다.
            </p>

            <ul className="service-list">
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>모바일 · 웹 캐주얼 게임</strong>
                  <span>가볍게 시작해 오래 몰입되는 아케이드·퍼즐·미니게임</span>
                </div>
              </li>
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>인터랙티브 3D &amp; WebGL</strong>
                  <span>Three.js·커스텀 셰이더 기반 실시간 그래픽 및 이벤트 씬</span>
                </div>
              </li>
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>플레이어블 프로토타입 / MVP</strong>
                  <span>아이디어를 빠르게 플레이 가능한 형태로 검증하는 신속 제작</span>
                </div>
              </li>
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>게임 UI · 이펙트 · 오디오 연출</strong>
                  <span>타격감, 피드백 애니메이션, 인터페이스 디테일 폴리싱</span>
                </div>
              </li>
            </ul>
          </TiltCard>

          <TiltCard className="service-card" cursorLabel="WEB" maxTilt={6}>
            <div className="service-card-top">
              <div className="service-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
                  <rect
                    x="6"
                    y="9"
                    width="36"
                    height="30"
                    rx="6"
                    stroke="url(#webGrad)"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M6 17H42"
                    stroke="url(#webGrad)"
                    strokeOpacity="0.5"
                    strokeWidth="1.5"
                  />
                  <circle cx="12" cy="13" r="1.5" fill="#7c5cff" />
                  <circle cx="17" cy="13" r="1.5" fill="#38f2ff" />
                  <path
                    d="M18 25L14 29L18 33M30 25L34 29L30 33M26 23L22 35"
                    stroke="#e8ecf8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="webGrad"
                      x1="6"
                      y1="9"
                      x2="42"
                      y2="39"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#a855f7" />
                      <stop offset="1" stopColor="#38f2ff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="service-tag">TRACK 02 · WEB</span>
            </div>

            <h3 className="service-title">
              웹 개발 <span>Web Development</span>
            </h3>
            <p className="service-desc">
              브랜드의 첫인상을 결정짓는 인터랙티브 랜딩페이지부터 안정적인 서비스 웹, 팀의 업무
              속도를 높이는 관리자 도구까지 깔끔한 구조로 개발합니다.
            </p>

            <ul className="service-list">
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>브랜드 · 프로모션 랜딩 웹</strong>
                  <span>강렬한 타이포그래피, 모션, 3D 비주얼이 결합된 쇼케이스</span>
                </div>
              </li>
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>서비스 웹 애플리케이션</strong>
                  <span>React · Next.js · TypeScript 기반 확장 가능한 프로덕트</span>
                </div>
              </li>
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>관리자 도구 &amp; 대시보드</strong>
                  <span>실시간 데이터 모니터링, 운영 백오피스, 내부 업무 툴</span>
                </div>
              </li>
              <li>
                <span className="list-dot" aria-hidden="true" />
                <div>
                  <strong>반응형 · 성능 · SEO 최적화</strong>
                  <span>모바일부터 와이드 화면까지 빠르고 접근성 높은 웹 표준 구현</span>
                </div>
              </li>
            </ul>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
