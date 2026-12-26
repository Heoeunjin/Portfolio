"use client";

import { useEffect, useState } from "react";

const TEXT = "THANK YOU";
/** 맨 아래로 판단하는 여유(px). 모바일 주소창 높이 변화 등으로 딱 맞지 않는 경우 대비 */
const BOTTOM_TOLERANCE = 24;

/** 홈 하단 THANK YOU. 페이지 맨 아래에 닿으면 글자가 왼쪽에서 하나씩 나타나고, 한 번만 재생한다 */
export function ThankYouMark() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // 페이지 맨 아래까지 스크롤했을 때 재생. 스크롤할 길이가 없으면 바로 재생
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE;

    const onScroll = () => {
      if (atBottom()) {
        setShown(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // 처음부터 맨 아래인 경우(스크롤할 길이가 없음)도 확인
    const frame = requestAnimationFrame(onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <p
      className={`thanks-mark ${shown ? "is-in" : ""} overflow-x-clip px-5 text-center whitespace-nowrap font-[family-name:var(--font-display)] text-[calc((100vw-2.5rem)*0.19)] md:text-[12vw] font-semibold leading-none tracking-[-0.06em] text-[var(--navy)] md:px-8`}
    >
      <span className="sr-only">Thank you</span>
      {TEXT.split("").map((letter, index) => (
        <span key={index} aria-hidden="true" style={{ animationDelay: `${0.15 + index * 0.05}s` }}>
          {letter === " " ? " " : letter}
        </span>
      ))}
    </p>
  );
}
