import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-wrap flex min-h-[70vh] flex-col items-start justify-center">
      <p className="font-[family-name:var(--font-display)] text-[22vw] leading-none font-semibold tracking-[-0.07em] text-[var(--navy)] md:text-9xl">
        404
      </p>
      <p className="mt-4 text-lg text-[var(--ink)]">요청하신 페이지를 찾을 수 없습니다.</p>
      <p className="mt-1 text-sm text-[var(--ink)]/60">주소가 바뀌었거나 없는 페이지입니다.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[var(--orange)] px-5 py-2.5 text-sm font-medium text-white"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
