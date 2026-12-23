import { renderBrandIcon } from "@/lib/brand-icon";

/** 브라우저 탭 아이콘 */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return renderBrandIcon({ size: size.width, radius: 7 });
}
