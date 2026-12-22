import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-8 pt-10 md:px-8">
      <div className="mx-auto flex max-w-6xl border-t border-[var(--navy)]/10 pt-6 flex-col items-start justify-between gap-3 text-sm text-[var(--navy)]/70 sm:flex-row sm:items-center">
        <p>허은진 · Frontend Developer</p>
        <Link href="/contact" className="underline decoration-[var(--orange)] underline-offset-4">
          연락하기
        </Link>
        <p>© {new Date().getFullYear()} Heo Eunjin</p>
      </div>
    </footer>
  );
}
