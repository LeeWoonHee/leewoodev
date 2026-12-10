import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { COMPANY_NAME_EN } from "@/lib/constants";
import {
  getSiteVerification,
  OG_DESCRIPTION,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  TWITTER_DESCRIPTION,
} from "@/lib/seo";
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

const verification = getSiteVerification();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: COMPANY_NAME_EN, url: SITE_URL }],
  creator: COMPANY_NAME_EN,
  publisher: COMPANY_NAME_EN,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: OG_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: TWITTER_DESCRIPTION,
  },
  ...(verification ? { verification } : {}),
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
