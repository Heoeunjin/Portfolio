import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { loadOgFonts, ogBackground, ogColors, ogSize } from "@/lib/og";

export const alt = `${profile.name} · ${profile.title} 포트폴리오`;
export const size = ogSize;
export const contentType = "image/png";

const statement = ["서비스 설계부터 개발, 운영까지 경험한", "프론트엔드 개발자 허은진입니다."];
const byline = `${profile.name} · ${profile.title}`;

/** 사이트 대표 공유 이미지. 홈 첫 화면처럼 소개 문장 + 큰 PORTFOLIO 글자 */
export default async function Image() {
  const fonts = await loadOgFonts([...statement, byline, "PORTFOLIO"].join(""));

  return new ImageResponse(
    (
      <div
        style={{
          ...ogBackground,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 72px 44px",
          fontFamily: "Noto Sans KR",
          color: ogColors.white,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 26, fontWeight: 500, color: ogColors.muted }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: ogColors.orange, marginRight: 14 }} />
            {byline}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 36,
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.35,
              letterSpacing: "-0.02em",
            }}
          >
            {statement.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            /* 좌우 여백을 무시하고 이미지 폭 전체에서 가운데 정렬 */
            margin: "0 -72px",
            fontFamily: "Outfit",
            fontSize: 216,
            fontWeight: 600,
            lineHeight: 0.82,
            letterSpacing: "-0.07em",
            color: ogColors.orange,
          }}
        >
          PORTFOLIO
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
