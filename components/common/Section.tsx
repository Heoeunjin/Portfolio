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
        <h2 className="mb-5 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
