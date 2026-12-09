import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/space-grotesk-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: [
    "SF Pro Display",
    "Pretendard Variable",
    "-apple-system",
    "BlinkMacSystemFont",
    "Apple SD Gothic Neo",
    "sans-serif",
  ],
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "./fonts/jetbrains-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/jetbrains-mono-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["SF Mono", "Fira Code", "ui-monospace", "monospace"],
});

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%2338f2ff'/%3E%3Cstop offset='100%25' stop-color='%237c5cff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='16' fill='%2306070c'/%3E%3Cpath d='M18 16h8v24h18v8H18V16z' fill='url(%23g)'/%3E%3Ccircle cx='44' cy='22' r='5' fill='%2338f2ff'/%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: "리우데브 (LEEWOO DEV) — 게임 & 웹 1인 개발 스튜디오",
  description:
    "게임과 웹, 혼자서 끝까지 만듭니다. 기획부터 인터랙티브 3D, 게임 개발, 웹 애플리케이션 배포까지 원스톱으로 완성하는 1인 개발 회사 리우데브(LEEWOO DEV).",
  keywords: [
    "리우데브",
    "LEEWOO DEV",
    "1인 개발 회사",
    "게임 개발",
    "웹 개발",
    "Three.js",
    "WebGL",
    "인터랙티브 웹",
    "Next.js",
  ],
  authors: [{ name: "LEEWOO DEV" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "LEEWOO DEV",
    title: "리우데브 (LEEWOO DEV) — 게임 & 웹 1인 개발 스튜디오",
    description:
      "게임과 웹, 혼자서 끝까지 만듭니다. 빠른 의사결정과 직접 소통으로 완성도 높은 게임·웹 프로덕트를 제작합니다.",
  },
  twitter: {
    card: "summary_large_image",
    title: "리우데브 (LEEWOO DEV)",
    description: "게임과 웹, 혼자서 끝까지 만드는 1인 개발 스튜디오.",
  },
  icons: {
    icon: [{ url: FAVICON_DATA_URI, type: "image/svg+xml" }],
    shortcut: [{ url: FAVICON_DATA_URI, type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#06070c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
