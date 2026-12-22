import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";

// 모바일에서는 이미지 비율에 맞춰 영역 높이를 정해 작게 보이지 않게 함
const mobileAspect = {
  wide: "aspect-[16/10]",
  standard: "aspect-[4/3]",
  portrait: "aspect-[4/5]",
} as const;

interface ProjectCardProps {
  project: Project;
  index?: number;
  /** 홈 대표 카드용. 모바일에서 요약·기술 태그를 숨기고 이미지를 16:10 상단 기준으로 줄인다 */
  compact?: boolean;
}

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const aspect = compact ? "aspect-[16/10]" : mobileAspect[project.thumbnailShape ?? "wide"];
  // compact 모바일: 회색 액자 없이 이미지를 카드 위쪽에 꽉 채운다 (위 모서리는 카드 라운드를 따름)
  const frame = compact
    ? "md:border-r md:border-[var(--navy)]/10 md:bg-[var(--paper)]"
    : "border-b border-[var(--navy)]/10 bg-[var(--paper)] md:border-r md:border-b-0";
  const imageFit = compact
    ? "object-cover object-top md:object-contain md:drop-shadow-[0_10px_24px_rgba(23,53,110,0.18)]"
    : "object-contain drop-shadow-[0_10px_24px_rgba(23,53,110,0.18)]";

  return (
    <Link href={`/projects/${project.id}`} className="project-card group overflow-hidden !p-0">
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {project.thumbnail && (
          <div
            className={`relative ${aspect} ${frame} md:aspect-auto md:min-h-full`}
          >
            <div className={`absolute ${compact ? "inset-0" : "inset-3"} md:inset-7`}>
              <Image
                src={project.thumbnail}
                alt={`${project.title} 화면`}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className={`${imageFit} transition-transform duration-500 group-hover:scale-[1.02]`}
              />
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-col p-6 md:p-8">
          <div className="mb-4 flex items-center gap-3">
            {index !== undefined && (
              <span className="font-[family-name:var(--font-display)] text-3xl leading-none font-semibold text-[var(--navy)]">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[var(--orange)]" />
            <span className="text-xs text-[var(--navy)]/70">
              {project.category} · {project.period}
              {project.contribution && ` · 기여도 ${project.contribution}`}
            </span>
          </div>

          <h2 className="mb-3 text-2xl leading-snug font-bold tracking-tight text-[var(--ink)] md:text-[1.75rem]">
            {project.title}
          </h2>
          <p className={`mb-5 text-sm leading-relaxed text-[var(--ink)]/70 ${compact ? "hidden md:block" : ""}`}>
            {project.summary}
          </p>

          <ul className="mb-5 space-y-1.5 text-sm text-[var(--ink)]/85">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--orange)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={`mb-6 flex-wrap gap-1.5 ${compact ? "hidden md:flex" : "flex"}`}>
            {project.cardStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--navy)]/10 bg-[var(--paper)] px-2.5 py-1 text-[11px] text-[var(--navy)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-auto text-sm font-semibold text-[var(--navy)] transition-transform group-hover:translate-x-1">
            자세히 보기 →
          </p>
        </div>
      </div>
    </Link>
  );
}
