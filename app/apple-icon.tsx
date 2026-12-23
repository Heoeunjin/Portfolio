import { renderBrandIcon } from "@/lib/brand-icon";

/** 휴대폰 홈 화면에 추가했을 때 아이콘 (기기가 모서리를 직접 둥글게 자름) */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return renderBrandIcon({ size: size.width, radius: 0 });
}
