"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface CopyLinkProps {
  /** mailto: 또는 tel: 링크. 누르면 복사와 함께 그대로 이동 */
  href: string;
  /** 클립보드에 복사할 값 */
  copyText: string;
  className?: string;
  /** "복사했어요" 표시 위치 */
  toastClassName?: string;
  children: ReactNode;
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // clipboard API를 쓸 수 없는 환경(비보안 컨텍스트 등) 대비
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}

/** 누르면 값을 복사하고, 기본 동작(메일 쓰기·전화 걸기)도 그대로 실행하는 링크 */
export function CopyLink({ href, copyText, className = "", toastClassName = "-top-8 left-0", children }: CopyLinkProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleClick = () => {
    void copyToClipboard(copyText).then((ok) => {
      if (!ok) return;
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <a href={href} onClick={handleClick} className={`relative ${className}`}>
      {children}
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute ${toastClassName} rounded-md bg-[var(--navy)] px-2 py-1 text-xs font-medium whitespace-nowrap text-white transition-opacity duration-200 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        {copied ? "복사했어요" : ""}
      </span>
    </a>
  );
}
