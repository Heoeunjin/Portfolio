"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contactInfo } from "@/data/profile";
import { Logo } from "./Logo";

const navItems = [
  { href: "/", label: "Home", ko: "홈" },
  { href: "/about", label: "About", ko: "자기소개" },
  { href: "/projects", label: "Projects", ko: "프로젝트" },
  { href: "/skills", label: "Skills", ko: "기술과 도구" },
  { href: "/experience", label: "Experience", ko: "경력" },
  { href: "/contact", label: "Contact", ko: "연락" },
];

/** 하위 경로(예: 프로젝트 상세)에서도 상위 메뉴가 현재 위치로 표시되게 한다 */
function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 메뉴가 열린 동안: 뒤 화면 스크롤 잠금, Esc로 닫기, 데스크톱 너비가 되면 닫기
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-colors ${
          open
            ? "border-b border-[var(--ink)]/10 bg-[var(--paper)]"
            : scrolled
              ? "border-b border-white/50 bg-[var(--paper)]/80 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link href="/" aria-label="HEO 홈으로" className="text-[var(--navy)]" onClick={close}>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/70 px-2 py-1 shadow-sm backdrop-blur-md md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  isActive(pathname, item.href)
                    ? "bg-[var(--navy)] text-white"
                    : "text-[var(--navy)]/80 hover:bg-white hover:text-[var(--navy)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-[var(--navy)] md:hidden"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {/* 세 줄 햄버거가 열리면 X로 바뀐다 */}
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute top-0 left-0 h-0.5 w-5 rounded-full bg-[var(--navy)] transition-transform duration-200 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute top-[6px] left-0 h-0.5 w-5 rounded-full bg-[var(--navy)] transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute top-[12px] left-0 h-0.5 w-5 rounded-full bg-[var(--navy)] transition-transform duration-200 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* 헤더 바로 아래로 화면 너비만큼 펼쳐지는 모바일 메뉴 */}
        <nav
          id="mobile-nav"
          aria-label="모바일 메뉴"
          inert={!open}
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-b border-[var(--ink)]/10 bg-[var(--paper)] shadow-xl transition-[opacity,transform,visibility] duration-200 md:hidden ${
            open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <ul className="px-5">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-[var(--ink)]/10">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between py-3.5"
                  >
                    <span
                      className={`flex items-center gap-2.5 font-[family-name:var(--font-display)] text-[17px] font-medium ${
                        active ? "text-[var(--navy)]" : "text-[var(--ink)]"
                      }`}
                    >
                      {item.label}
                      {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" />}
                    </span>
                    <span className="text-xs text-[var(--ink)]/65">{item.ko}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex justify-end gap-5 px-5 py-4 text-sm font-medium text-[var(--navy)]">
            <a href={contactInfo.github} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              GitHub
            </a>
            <a href={`mailto:${contactInfo.email}`} className="underline-offset-4 hover:underline">
              Email
            </a>
          </div>
        </nav>
      </header>

      {/* 메뉴 뒤 화면을 어둡게 덮고, 누르면 닫는다. 헤더의 backdrop-filter 영향을 받지 않게 헤더 밖에 둔다 */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-20 bg-[var(--ink)]/40 backdrop-blur-[2px] transition-opacity duration-200 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </>
  );
}
