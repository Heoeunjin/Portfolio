import { ImageResponse } from "next/og";
import { loadOgFonts, ogColors } from "@/lib/og";

/**
 * 파비콘·홈 화면 아이콘 공통: 네이비 배경 + 주황 H (공유 이미지와 같은 색·글꼴).
 * app/favicon.ico도 이 디자인(32px)으로 만든 파일이다. 디자인을 바꾸면 favicon.ico도 다시 만든다.
 */
export async function renderBrandIcon({
  size,
  radius,
}: {
  size: number;
  /** 모서리 둥글기(px). 홈 화면 아이콘은 기기가 직접 둥글게 자르므로 0 */
  radius: number;
}) {
  const fonts = await loadOgFonts("H");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: ogColors.navy,
          borderRadius: radius,
          fontFamily: "Outfit",
          fontWeight: 600,
          fontSize: size * 0.72,
          lineHeight: 1,
          color: ogColors.orange,
          /* Outfit 대문자는 글자 상자 안에서 살짝 위에 있어 시각적으로 가운데 맞춤 */
          paddingTop: size * 0.04,
        }}
      >
        H
      </div>
    ),
    { width: size, height: size, fonts },
  );
}
