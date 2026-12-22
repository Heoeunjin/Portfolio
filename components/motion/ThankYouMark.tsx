"use client";

import { useEffect, useRef, useState } from "react";

const TEXT = "THANK YOU";

/** 홈 하단 THANK YOU. 화면에 들어오면 글자가 하나씩 올라오고, 한 번만 재생한다 */
export function ThankYouMark() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      aria-label="Thank you"
      className={`thanks-mark ${shown ? "is-in" : ""} overflow-hidden px-5 text-center font-[family-name:var(--font-display)] text-[12vw] font-semibold leading-none tracking-[-0.06em] text-[var(--navy)] md:px-8`}
    >
      {TEXT.split("").map((letter, index) => (
        <span key={index} aria-hidden="true" style={{ animationDelay: `${index * 0.05}s` }}>
          {letter === " " ? " " : letter}
        </span>
      ))}
    </p>
  );
}
