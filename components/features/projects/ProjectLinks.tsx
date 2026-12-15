import type { ProjectLink } from "@/data/profile";

interface ProjectLinksProps {
  links: ProjectLink[];
}

/** 공개 확인된 링크만 표시하고, 없으면 영역 자체를 렌더링하지 않는다. */
export function ProjectLinks({ links }: ProjectLinksProps) {
  const visible = links.filter((link) => link.public);
  if (visible.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {visible.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--navy)]/15 bg-white px-4 py-2 text-sm font-medium text-[var(--navy)] transition hover:-translate-y-0.5"
        >
          {link.label}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
