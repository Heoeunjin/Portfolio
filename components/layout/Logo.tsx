export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="9" fill="currentColor" />
        <path d="M10 8.5h3.4v6.2h7.2V8.5H24v17h-3.4v-7.2h-7.2v7.2H10v-17z" fill="#fff" />
      </svg>
      <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-[0.18em]">
        HEO
      </span>
    </span>
  );
}
