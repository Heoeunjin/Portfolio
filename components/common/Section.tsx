import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  title?: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mb-16">
      {title && (
        <h2 className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
          <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[var(--orange)]" />
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
