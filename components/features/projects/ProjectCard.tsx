import Link from "next/link";
import type { Project } from "@/data/profile";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="project-card group">
      <div className="flex gap-4">
        <div className="card-bar w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--navy)]/60">
            {index !== undefined && (
              <span className="font-semibold text-[var(--navy)]">{String(index + 1).padStart(2, "0")}</span>
            )}
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.period}</span>
          </div>
          <h2 className="mb-2 text-2xl font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--navy)]">
            {project.title}
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[var(--ink)]/70">{project.summary}</p>
          <ul className="mb-4 space-y-1.5 text-sm text-[var(--ink)]/80">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--orange)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.cardStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--navy)]/10 bg-white px-2.5 py-1 text-[11px] text-[var(--navy)]"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-sm font-medium text-[var(--navy)] transition-transform group-hover:translate-x-1">
            자세히 보기 →
          </p>
        </div>
      </div>
    </Link>
  );
}
