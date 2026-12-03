import Link from "next/link";
import type { Project } from "@/data/profile";

interface ProjectCardProps {
  project: Project;
  showPeriod?: boolean;
}

export function ProjectCard({ project, showPeriod = false }: ProjectCardProps) {
  const linkText = (() => {
    switch (project.id) {
      case "ai-face-asymmetry":
        return "분석 흐름 보기";
      case "sandwich-portfolio-platform":
        return "구현 과정 보기";
      case "kma-marathon-renewal":
        return "운영 구조 보기";
      case "ksnet-kyc":
        return "인증 단계 보기";
      default:
        return "자세히 보기";
    }
  })();

  return (
    <Link href={`/projects/${project.id}`} className="project-card group">
      <div className="flex gap-4">
        <div className="card-bar w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {project.isRealService && (
              <span className="rounded-full bg-[var(--navy)] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                Real Service
              </span>
            )}
            {showPeriod && project.period && (
              <span className="text-xs text-[var(--navy)]/60">{project.period}</span>
            )}
          </div>
          <p className="mb-2 text-sm font-medium text-[var(--orange)]">{project.hook}</p>
          {project.hookSubtitle && (
            <p className="mb-3 text-sm text-[var(--ink)]/60">{project.hookSubtitle}</p>
          )}
          <h2 className="mb-2 text-2xl font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--navy)]">
            {project.title}
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[var(--ink)]/70">
            {project.shortDescription}
          </p>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-[var(--navy)]/10 bg-white px-2.5 py-1 text-[11px] text-[var(--navy)]"
              >
                {badge}
              </span>
            ))}
          </div>
          <p className="text-sm font-medium text-[var(--navy)] transition-transform group-hover:translate-x-1">
            {linkText} →
          </p>
        </div>
      </div>
    </Link>
  );
}
