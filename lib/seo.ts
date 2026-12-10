import type { Metadata } from "next";
import {
  COMPANY_NAME_EN,
  COMPANY_NAME_KO,
  CONTACT_EMAIL,
  TECH_ITEMS,
} from "./constants";

const DEFAULT_SITE_URL = "https://leewoodev.com";

function normalizeSiteUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    return url.origin;
  } catch {
    return null;
  }
}

export const SITE_URL =
  normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalizeSiteUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  normalizeSiteUrl(process.env.VERCEL_URL) ??
  DEFAULT_SITE_URL;

export const SITE_NAME = `${COMPANY_NAME_KO} (${COMPANY_NAME_EN})`;

export const SITE_TITLE = `${COMPANY_NAME_KO} (${COMPANY_NAME_EN}) — 게임 & 웹 1인 개발 스튜디오`;

export const SITE_DESCRIPTION =
  "게임과 웹, 혼자서 끝까지 만듭니다. 기획부터 인터랙티브 3D, 게임 개발, 웹 애플리케이션 배포까지 원스톱으로 완성하는 1인 개발 회사 리우데브(LEEWOO DEV).";

export const OG_DESCRIPTION =
  "게임과 웹, 혼자서 끝까지 만듭니다. 빠른 의사결정과 직접 소통으로 완성도 높은 게임·웹 프로덕트를 제작하는 1인 개발 스튜디오.";

export const TWITTER_DESCRIPTION =
  "게임과 웹, 혼자서 끝까지 만드는 1인 개발 스튜디오 리우데브(LEEWOO DEV).";

export const SITE_KEYWORDS = [
  "리우데브",
  "LEEWOO DEV",
  "1인 개발 회사",
  "1인 개발 스튜디오",
  "게임 개발",
  "웹 개발",
  "인터랙티브 웹",
  "인터랙티브 3D",
  "Three.js",
  "WebGL",
  "GLSL",
  "Unity",
  "Next.js",
  "React",
  "TypeScript",
];

export function getSiteVerification(): Metadata["verification"] | undefined {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const naver = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION?.trim();

  if (!google && !naver) return undefined;

  return {
    ...(google ? { google } : {}),
    ...(naver ? { other: { "naver-site-verification": naver } } : {}),
  };
}

export function buildStructuredData() {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizationId,
        name: COMPANY_NAME_KO,
        alternateName: COMPANY_NAME_EN,
        url: SITE_URL,
        email: `mailto:${CONTACT_EMAIL}`,
        description: SITE_DESCRIPTION,
        logo: `${SITE_URL}/apple-icon`,
        image: `${SITE_URL}/opengraph-image`,
        areaServed: "KR",
        availableLanguage: ["Korean", "English"],
        knowsAbout: [
          "게임 개발",
          "웹 개발",
          "인터랙티브 3D",
          ...TECH_ITEMS.map((item) => item.name),
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT_EMAIL,
          availableLanguage: ["Korean", "English"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "리우데브 개발 서비스",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "게임 개발 (Game Development)",
                description:
                  "모바일·웹 캐주얼 게임, 인터랙티브 3D & WebGL, 플레이어블 프로토타입/MVP, 게임 UI·이펙트·오디오 연출",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "웹 개발 (Web Development)",
                description:
                  "브랜드·프로모션 랜딩 웹, React·Next.js 기반 서비스 웹 애플리케이션, 관리자 도구 및 대시보드, 반응형·성능·SEO 최적화",
              },
            },
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        alternateName: COMPANY_NAME_EN,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "ko-KR",
        publisher: {
          "@id": organizationId,
        },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "ko-KR",
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": organizationId,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
        },
      },
    ],
  };
}
