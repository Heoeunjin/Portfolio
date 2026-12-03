interface PageHeaderProps {
  title: string;
  subtitle?: string;
  label?: string;
}

export function PageHeader({ title, subtitle, label }: PageHeaderProps) {
  return (
    <header className="mb-10 space-y-4">
      <p className="inline-flex rounded-md bg-[var(--orange)] px-3 py-1 text-sm font-medium text-white">
        {label ?? title}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-[var(--ink)] md:text-6xl">
        {title}
      </h1>
      {subtitle && (
        <p className="max-w-2xl text-base leading-relaxed text-[var(--ink)]/70">{subtitle}</p>
      )}
    </header>
  );
}
