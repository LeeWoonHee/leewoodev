# 리우데브 (LEEWOO DEV) 원페이지 웹사이트 — 작업 지시서

## 회사 정보
- 회사명: 리우데브 (영문 워드마크: LEEWOO DEV)
- 업종: 게임 + 웹 개발을 하는 **1인 개발 회사**
- 톤: 깔끔하면서 화려한, 다크 기반 프리미엄 테크 브랜드. 과하게 어수선하지 않게, 여백과 타이포가 살아있어야 함.
- 언어: 한국어 본문 (영문 보조 라벨 허용)

## 기술 스택 / 제약
- **Next.js (App Router) + TypeScript** 로 개발. 이 폴더(`leewoodev`) 루트에 프로젝트를 직접 만든다(하위 폴더 X). `BRIEF.md` 는 지우지 말 것.
  - 생성 예: `npx create-next-app@latest . --ts --app --eslint --no-tailwind --no-src-dir --import-alias "@/*" --use-npm` (폴더에 BRIEF.md 가 있어 거부하면 임시 폴더에 생성 후 파일을 옮기거나 수동 구성).
  - 스타일: CSS Modules 또는 `app/globals.css` (Tailwind 사용 안 함).
  - 반드시 `npm run build` 와 `npm run lint` 가 에러 없이 통과해야 하고, `npm run dev` 로 `http://localhost:3000` 에서 동작해야 함.
- **three.js 필수**: npm 패키지 `three`, `@types/three` 사용 (react-three-fiber 없이 순수 three.js 권장, 클라이언트 컴포넌트에서 `useEffect` 로 마운트/정리). 씬 컴포넌트는 `next/dynamic` 의 `ssr: false` 로 로드하거나 `"use client"` 로 SSR 충돌을 피할 것.
- 애니메이션은 npm 의 `gsap`(+ScrollTrigger) 사용 가능. 부드러운 스크롤은 직접 구현하거나 `lenis` 사용 가능. 컴포넌트 언마운트 시 ScrollTrigger/이벤트/렌더러 정리(React StrictMode 이중 마운트에도 안전해야 함).
- 컴포넌트는 `components/` 로 분리 (예: Hero, HeroScene, Marquee, About, Services, Work, Process, Tech, Contact, Footer, Cursor, Loader, ScrollProgress). 페이지는 `app/page.tsx` 한 개.
- SEO 는 `app/layout.tsx` 의 `metadata` 로 처리, 폰트는 `next/font` 사용(실패해도 레이아웃 유지).
- 폴더에 이미 만들어진 `index.html`, `vendor/` 는 정적 버전 초안이다. 마크업/카피/섹션 구성은 재활용해서 Next.js 컴포넌트로 옮기고, 이관이 끝나면 `index.html`, `vendor/` 는 삭제해도 됨.
- 폰트: 시스템 폰트 폴백이 있어야 하며, Google Fonts(Pretendard 계열 또는 Space Grotesk 등) 사용 시 실패해도 레이아웃이 깨지지 않을 것.
- 외부 이미지 금지. 모든 비주얼은 CSS / SVG / three.js 로 직접 생성.

## 필수 섹션 (한 페이지, 위에서 아래로)
1. **Hero** — 전체 화면 three.js 씬. 예: 셰이더로 일렁이는 메시(icosahedron/torus knot) + 파티클 필드 + 마우스 패럴랙스. 큰 타이포 "리우데브" 와 한 줄 카피(예: "게임과 웹, 혼자서 끝까지 만듭니다."), CTA 버튼 2개(작업 보기 / 문의하기).
2. **Marquee** — 무한 스크롤 띠 (GAME · WEB · INTERACTIVE · 3D ...).
3. **About** — 1인 개발 회사의 강점(빠른 의사결정, 직접 소통, 기획~배포 원스톱). 숫자 카운트업 3~4개 (단, 허위 실적 수치는 넣지 말고 "1인 / 원스톱 / 게임·웹 2트랙" 같은 사실 기반 항목 사용).
4. **Services** — 게임 개발 / 웹 개발 두 카드. 마우스 틸트 + 글로우 호버. 각 카드에 세부 항목(예: 모바일·웹 캐주얼 게임, 인터랙티브 3D, 랜딩/서비스 웹, 관리자 도구).
5. **Work** — 프로젝트 샘플 카드 3~4개 (**"샘플 / 준비 중"으로 명시한 플레이스홀더**, 실존 고객/수치 날조 금지). 가로 스크롤 또는 호버 시 확장되는 인터랙션.
6. **Process** — 문의 → 기획 → 개발 → 출시 4단계 타임라인, 스크롤 진행에 맞춰 선이 그려지는 애니메이션.
7. **Tech** — 사용 기술 태그 클라우드 (Unity, Three.js, React, Next.js, TypeScript, Node.js 등). 호버 시 반응.
8. **Contact** — 큰 타이포 CTA, 이메일 `dldns012@gmail.com`, 복사 버튼(클릭 시 토스트), 마그네틱 버튼.
9. **Footer** — 저작권, 맨 위로 버튼.

## 인터랙션 / 애니메이션 (많을수록 좋음, 단 품질 우선)
- 로딩 인트로(퍼센트 카운터 → 커튼 리빌) 후 히어로 입장 애니메이션.
- 커스텀 커서(링 + 점, 링크 위에서 확대, 터치 기기에서는 비활성).
- 스크롤 진행 바, 섹션별 헤더 네비 하이라이트, 스크롤 시 헤더 스타일 변화.
- 텍스트 라인/글자 단위 리빌, 섹션 진입 시 스태거 페이드업.
- three.js 씬이 스크롤에 따라 변화 (카메라 이동, 색상/형태 모프, 섹션별 컬러 테마 전환).
- 히어로에서 클릭 시 파티클 버스트(리플) 인터랙션, 마우스 근처 파티클이 밀려나는 효과.
- 마그네틱 버튼, 카드 틸트, 호버 글로우.
- 숨은 이스터에그 1개 (예: 로고 클릭 5회 시 씬 컬러/모드 변경 또는 미니 파티클 게임 느낌의 반응).

## 품질 기준 (반드시 지킬 것)
- 60fps 목표: `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`, 탭 비활성/뷰포트 밖에서 렌더 중지(IntersectionObserver, visibilitychange), 리사이즈 대응, 리소스 dispose.
- `prefers-reduced-motion` 존중 (애니메이션 축소, 씬은 정적 또는 느리게).
- WebGL 미지원 시 CSS 그라디언트 폴백으로 페이지가 정상 표시.
- 모바일 반응형 (360px ~ 1920px), 가로 스크롤 깨짐 없음, 터치에서 커서 효과 제거.
- 접근성: 시맨틱 태그, 대비, 버튼/링크 포커스 스타일, `alt`/`aria-label`.
- 콘솔 에러/경고 0개. 404 리소스 0개.
- 코드는 읽기 좋게 모듈화 (main.js 하나가 너무 비대해지면 `scene.js`, `ui.js` 등으로 분리 가능).
- SEO 메타태그(title, description, og:*), `lang="ko"`, 파비콘은 인라인 SVG data URI.

## 완료 보고
작업이 끝나면 만든 파일 목록, 로컬 실행 방법, 확인한 항목, 알려진 한계를 짧게 정리해서 출력할 것.
