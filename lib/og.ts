/**
 * 공유 미리보기 이미지(opengraph-image) 공통 설정.
 * 이미지 생성기는 woff2를 읽지 못하므로, Google Fonts에서 이미지에 쓰는 글자만 TTF로 받아 온다.
 */

export const ogSize = { width: 1200, height: 630 };

export const ogColors = {
  navy: "#17356e",
  ink: "#16181d",
  orange: "#ff5c1c",
  blush: "#f6c9d6",
  paper: "#f7f4f1",
};

async function loadGoogleFont(family: string, weight: number, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (!match) throw new Error(`${family} ${weight} 폰트를 불러오지 못했습니다.`);
  const response = await fetch(match[1]);
  if (!response.ok) throw new Error(`${family} ${weight} 폰트 응답 오류: ${response.status}`);
  return response.arrayBuffer();
}

/** 이미지에 들어가는 글자 전체를 넘기면, 그 글자만 담은 폰트 목록을 돌려준다 */
export async function loadOgFonts(text: string) {
  const chars = Array.from(new Set(text)).join("");
  const [outfit, notoBold, notoMedium] = await Promise.all([
    loadGoogleFont("Outfit", 600, chars),
    loadGoogleFont("Noto Sans KR", 700, chars),
    loadGoogleFont("Noto Sans KR", 500, chars),
  ]);
  return [
    { name: "Outfit", data: outfit, weight: 600 as const, style: "normal" as const },
    { name: "Noto Sans KR", data: notoBold, weight: 700 as const, style: "normal" as const },
    { name: "Noto Sans KR", data: notoMedium, weight: 500 as const, style: "normal" as const },
  ];
}

/** 미리보기 이미지 공통 배경색 (사이트 배경과 같은 종이색) */
export const ogBackground = {
  position: "relative" as const,
  backgroundColor: ogColors.paper,
};

/** 왼쪽 위 분홍빛 번짐. 이미지 생성기가 그라디언트 위치 지정을 무시해서 따로 놓은 원으로 표현한다 */
export const ogGlowStyle = {
  position: "absolute" as const,
  top: -420,
  left: -420,
  width: 1000,
  height: 1000,
  borderRadius: 9999,
  backgroundImage: "radial-gradient(circle, rgba(246, 201, 214, 0.55) 0%, rgba(246, 201, 214, 0) 70%)",
};
