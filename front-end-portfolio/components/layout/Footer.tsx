import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden px-5 pb-8 pt-16 md:px-8">
      <p className="text-center font-[family-name:var(--font-display)] text-[12vw] font-semibold leading-none tracking-[-0.06em] text-[var(--navy)]">
        THANK YOU
      </p>
      <div className="mx-auto mt-6 flex max-w-6xl flex-col items-start justify-between gap-3 text-sm text-[var(--navy)]/70 sm:flex-row sm:items-center">
        <p>허은진 · Frontend Developer</p>
        <Link href="/contact" className="underline decoration-[var(--orange)] underline-offset-4">
          연락하기
        </Link>
        <p>© {new Date().getFullYear()} Heo Eunjin</p>
      </div>
    </footer>
  );
}
