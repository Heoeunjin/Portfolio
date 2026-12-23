import type { Metadata } from "next";
import { profile } from "@/data/profile";

/**
 * 공유 미리보기·사이트맵에 쓰는 사이트 기본 주소.
 * NEXT_PUBLIC_SITE_URL을 먼저 쓰고, 없으면 Vercel이 넣어 주는 운영 도메인, 그것도 없으면 로컬 주소를 쓴다.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const siteName = `${profile.name} 포트폴리오`;
export const siteTitle = `${profile.name} · ${profile.title}`;
export const siteDescription = profile.headline;
/** 홈 공유 미리보기 부제목. 대표 이미지에 소개 문장이 이미 있어 겹치지 않게 기술 스택만 짧게 쓴다 */
export const siteShareDescription = "React · Next.js · TypeScript";

const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${profile.name} · ${profile.title} 포트폴리오`,
};

/**
 * 페이지별 메타데이터.
 * openGraph는 상위 설정과 합쳐지지 않고 통째로 바뀌므로, 공통 값과 사이트 대표 이미지를 여기서 함께 넣는다.
 * 자체 opengraph-image 파일이 있는 경로(프로젝트 상세)는 image에 그 주소를 넘긴다.
 */
export function pageMetadata({
  title,
  description,
  shareDescription = description,
  path,
  image,
}: {
  title?: string;
  /** 검색엔진용 설명 */
  description: string;
  /** 공유 미리보기(Open Graph·Twitter) 부제목. 없으면 description과 같다 */
  shareDescription?: string;
  path: string;
  /** 페이지 전용 미리보기 이미지 주소. 없으면 사이트 대표 이미지 */
  image?: { url: string; alt: string };
}): Metadata {
  const ogImage = image ? { ...defaultOgImage, ...image } : defaultOgImage;
  const fullTitle = title ? `${title} · ${profile.name}` : siteTitle;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName,
      title: fullTitle,
      description: shareDescription,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: shareDescription,
      images: [ogImage],
    },
  };
}
