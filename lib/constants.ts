export const COMPANY_NAME_KO = "리우데브";
export const COMPANY_NAME_EN = "LEEWOO DEV";
export const CONTACT_EMAIL = "dldns012@gmail.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[리우데브 프로젝트 문의]")}`;

export type SectionThemeId =
  | "hero"
  | "about"
  | "services"
  | "work"
  | "process"
  | "tech"
  | "contact";

export interface NavItem {
  id: Exclude<SectionThemeId, "hero">;
  label: string;
  number: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", number: "01" },
  { id: "services", label: "Services", number: "02" },
  { id: "work", label: "Work", number: "03" },
  { id: "process", label: "Process", number: "04" },
  { id: "tech", label: "Tech", number: "05" },
  { id: "contact", label: "Contact", number: "06" },
];

export const MARQUEE_ITEMS = [
  "GAME DEVELOPMENT",
  "WEB ENGINEERING",
  "INTERACTIVE 3D",
  "WEBGL & SHADER",
  "PLAYABLE PROTOTYPE",
  "ONE-STOP SOLO STUDIO",
  "LEEWOO DEV",
];

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: "01",
    title: "빠른 의사결정과 실행",
    description:
      "불필요한 회의와 결재 라인을 없애고, 프로토타입 검증부터 방향 수정까지 즉각적으로 반영합니다.",
  },
  {
    index: "02",
    title: "실무자와 1:1 직접 소통",
    description:
      "중간 전달자 없이 실제 코드를 작성하는 개발자와 직접 논의하므로 의도와 디테일이 끝까지 살아납니다.",
  },
  {
    index: "03",
    title: "기획부터 배포까지 원스톱",
    description:
      "구조 설계, 3D·UI 인터랙션 구현, 최적화, 운영 배포까지 프로젝트 전 주기를 일관된 품질로 연결합니다.",
  },
];

export interface StudioMetric {
  target: number;
  unit: string;
  label: string;
  note: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    target: 1,
    unit: "인",
    label: "단일 책임 개발 체제",
    note: "기획·구현·배포 일관성 유지",
  },
  {
    target: 2,
    unit: "트랙",
    label: "게임 · 웹 크로스오버",
    note: "실시간 3D와 모던 웹 동시 대응",
  },
  {
    target: 4,
    unit: "단계",
    label: "원스톱 제작 파이프라인",
    note: "문의 → 기획 → 개발 → 출시",
  },
  {
    target: 100,
    unit: "%",
    label: "실무자 직접 소통",
    note: "외주 재하청 없는 1:1 협업",
  },
];

export interface WorkSampleItem {
  id: string;
  index: string;
  badge: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  variant: 1 | 2 | 3 | 4;
}

export const WORK_SAMPLES: WorkSampleItem[] = [
  {
    id: "neon-drift",
    index: "01",
    badge: "샘플 / 준비 중",
    category: "GAME · WEBGL ARCADE",
    title: "NEON DRIFT",
    description:
      "브라우저에서 별도 설치 없이 바로 즐기는 60fps 3D 아케이드 레이싱 웹 게임 콘셉트. 절차적 트랙 생성과 리액티브 셰이더 연출을 테스트하는 샘플 프로젝트입니다.",
    tags: ["Three.js", "GLSL", "Web Audio"],
    variant: 1,
  },
  {
    id: "orbital-showcase",
    index: "02",
    badge: "샘플 / 준비 중",
    category: "WEB · INTERACTIVE BRAND",
    title: "ORBITAL SHOWCASE",
    description:
      "스크롤 시퀀스와 실시간 3D 오브젝트 모핑이 맞물리는 프리미엄 브랜드 랜딩 웹 콘셉트. 타이포그래피 모션과 제품 스토리텔링에 초점을 둔 샘플입니다.",
    tags: ["Next.js", "Three.js", "GSAP"],
    variant: 2,
  },
  {
    id: "grid-pulse",
    index: "03",
    badge: "샘플 / 준비 중",
    category: "GAME · MOBILE CASUAL",
    title: "GRID PULSE",
    description:
      "한 손 조작으로 짧은 시간 안에 강한 몰입을 주는 캐주얼 퍼즐·로그라이트 모바일 게임 프로토타입. 직관적인 튜토리얼과 타격감 있는 피드백 연출을 실험하는 샘플입니다.",
    tags: ["Unity", "C#", "Game Feel"],
    variant: 3,
  },
  {
    id: "pulse-console",
    index: "04",
    badge: "샘플 / 준비 중",
    category: "WEB · ADMIN & OPS TOOL",
    title: "PULSE CONSOLE",
    description:
      "실시간 지표 시각화, 콘텐츠 운영, 권한 관리 기능을 깔끔한 UI로 통합한 관리자 대시보드 콘셉트. 빠른 키보드 탐색과 다크 테마 가독성을 중점에 둔 샘플입니다.",
    tags: ["React", "TypeScript", "Node.js"],
    variant: 4,
  },
];

export interface ProcessStepItem {
  number: string;
  en: string;
  ko: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: "01",
    en: "INQUIRY",
    ko: "문의",
    description:
      "목표, 일정, 예산, 원하는 레퍼런스를 가볍게 공유합니다. 실현 가능성과 최적의 기술 조합을 빠르게 제안합니다.",
  },
  {
    number: "02",
    en: "PLANNING",
    ko: "기획",
    description:
      "핵심 기능 범위와 사용자 흐름, 인터랙션 포인트를 정리하고, 필요한 경우 빠르게 만져볼 수 있는 프로토타입을 먼저 확인합니다.",
  },
  {
    number: "03",
    en: "DEVELOPMENT",
    ko: "개발",
    description:
      "마일스톤 단위로 실제 동작하는 빌드와 프리뷰 링크를 공유하며, 피드백을 즉각 반영해 디테일을 끌어올립니다.",
  },
  {
    number: "04",
    en: "LAUNCH",
    ko: "출시",
    description:
      "성능·크로스브라우저·모바일 점검을 마친 뒤 배포합니다. 출시 후 안정화 및 후속 고도화까지 유연하게 이어갑니다.",
  },
];

export type TechCategory = "all" | "game" | "web" | "backend";

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, "all">;
  info: string;
}

export const TECH_ITEMS: TechItem[] = [
  {
    name: "Unity",
    category: "game",
    info: "크로스플랫폼 2D/3D 게임 개발 및 모바일 빌드 파이프라인",
  },
  {
    name: "C#",
    category: "game",
    info: "Unity 게임플레이 아키텍처 및 에디터 자동화 스크립팅",
  },
  {
    name: "Three.js",
    category: "game",
    info: "브라우저 기반 실시간 3D 씬, 파티클, 인터랙티브 쇼케이스",
  },
  {
    name: "WebGL",
    category: "game",
    info: "GPU 가속 그래픽 렌더링 및 60fps 프레임 퍼포먼스 튜닝",
  },
  {
    name: "GLSL Shaders",
    category: "game",
    info: "커스텀 버텍스·프래그먼트 셰이더, 노이즈 및 리플 이펙트",
  },
  {
    name: "Web Audio API",
    category: "game",
    info: "실시간 게임 효과음 및 인터랙티브 사운드 피드백",
  },
  {
    name: "React",
    category: "web",
    info: "컴포넌트 기반 인터랙티브 UI 및 상태 아키텍처",
  },
  {
    name: "Next.js",
    category: "web",
    info: "App Router 기반 풀스택 웹, SSR/SEO 및 렌더링 최적화",
  },
  {
    name: "TypeScript",
    category: "web",
    info: "엄격한 타입 안정성과 유지보수성 높은 코드베이스",
  },
  {
    name: "GSAP",
    category: "web",
    info: "스크롤 시퀀스, 타임라인, 정밀한 마이크로 인터랙션 제어",
  },
  {
    name: "Modern CSS",
    category: "web",
    info: "일관된 디자인 토큰, 유연한 반응형 레이아웃과 모션",
  },
  {
    name: "Canvas / SVG",
    category: "web",
    info: "외부 이미지 없는 절차적 비주얼과 경량 벡터 그래픽",
  },
  {
    name: "Node.js",
    category: "backend",
    info: "웹 API 서버, 실시간 통신 및 개발·빌드 자동화 스크립트",
  },
];

export interface SceneThemePreset {
  colorA: string;
  colorB: string;
  accent: string;
  cameraPos: [number, number, number];
  coreOffset: [number, number, number];
  morph: number;
  knotScale: number;
}

export const SCENE_THEME_PRESETS: Record<SectionThemeId, SceneThemePreset> = {
  hero: {
    colorA: "#1c4ed8",
    colorB: "#7c5cff",
    accent: "#38f2ff",
    cameraPos: [0, 0.05, 6.7],
    coreOffset: [2.25, -0.05, -0.35],
    morph: 0.25,
    knotScale: 0.9,
  },
  about: {
    colorA: "#0d9488",
    colorB: "#2563eb",
    accent: "#34d399",
    cameraPos: [0.35, 0.2, 7.2],
    coreOffset: [2.55, 0.35, -1.1],
    morph: 0.55,
    knotScale: 0.85,
  },
  services: {
    colorA: "#6d28d9",
    colorB: "#db2777",
    accent: "#c084fc",
    cameraPos: [0.45, -0.15, 7.1],
    coreOffset: [2.35, -0.35, -1.0],
    morph: 0.85,
    knotScale: 0.95,
  },
  work: {
    colorA: "#b45309",
    colorB: "#0284c7",
    accent: "#fbbf24",
    cameraPos: [0.25, 0.3, 7.5],
    coreOffset: [2.5, -0.65, -1.35],
    morph: 0.48,
    knotScale: 0.95,
  },
  process: {
    colorA: "#4338ca",
    colorB: "#0891b2",
    accent: "#38f2ff",
    cameraPos: [-0.2, -0.2, 7.2],
    coreOffset: [2.3, 0.4, -1.15],
    morph: 0.68,
    knotScale: 0.9,
  },
  tech: {
    colorA: "#1d4ed8",
    colorB: "#06b6d4",
    accent: "#60a5fa",
    cameraPos: [0.25, 0.15, 7.3],
    coreOffset: [2.45, -0.3, -1.2],
    morph: 0.95,
    knotScale: 0.95,
  },
  contact: {
    colorA: "#9333ea",
    colorB: "#0ea5e9",
    accent: "#f472b6",
    cameraPos: [0, 0.05, 6.9],
    coreOffset: [2.2, -0.5, -1.2],
    morph: 0.35,
    knotScale: 0.9,
  },
};
