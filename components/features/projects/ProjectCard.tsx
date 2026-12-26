import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";
import { EmphasisText } from "@/components/common/EmphasisText";

interface ProjectCardProps {
  project: Project;
  index?: number;
  /** 홈 대표 카드용. 모바일에서 기술 태그도 숨기고 이미지를 2:1로 더 낮춘다 */
  compact?: boolean;
}

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const aspect = compact ? "aspect-[2/1]" : "aspect-[16/10]";
  // 모바일: 가로형 이미지는 회색 액자 없이 카드 위쪽에 꽉 채운다 (위 모서리는 카드 라운드를 따름).
  // 세로형(폰 화면)은 잘리면 어색하므로 액자 안에 전체가 보이게 둔다.
  const fullBleed = compact || project.thumbnailShape !== "portrait";
  const frame = fullBleed
    ? "md:border-r md:border-[var(--navy)]/10 md:bg-[var(--paper)]"
    : "border-b border-[var(--navy)]/10 bg-[var(--paper)] md:border-r md:border-b-0";
  const imageFit = fullBleed
    ? "object-cover object-top md:object-contain md:drop-shadow-[0_10px_24px_rgba(23,53,110,0.18)]"
    : "object-contain drop-shadow-[0_10px_24px_rgba(23,53,110,0.18)]";

  return (
    <Link href={`/projects/${project.id}`} className="project-card group overflow-hidden !p-0">
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {project.thumbnail && (
          <div
            className={`relative ${aspect} ${frame} md:aspect-auto md:min-h-full`}
          >
            <div className={`absolute ${fullBleed ? "inset-0" : "inset-3"} md:inset-7`}>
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

        <div className="flex min-w-0 flex-col p-5 md:p-8">
          <div className="mb-3 flex items-center gap-3 md:mb-4">
            {index !== undefined && (
              <span className="font-[family-name:var(--font-display)] text-3xl leading-none font-semibold text-[var(--navy)]">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[var(--orange)]" />
            {/* 모바일은 분류 / 기간·기여도 두 줄, 데스크톱은 한 줄 */}
            <span className="text-xs leading-relaxed text-[var(--navy)]/70">
              <span className="block md:inline">{project.category}</span>
              <span className="hidden md:inline"> · </span>
              <span className="block md:inline">
                {project.period}
                {project.contribution && ` · 기여도 ${project.contribution}`}
              </span>
            </span>
          </div>

          <h2 className="mb-4 text-[1.375rem] leading-snug md:mb-3 font-bold tracking-tight text-[var(--ink)] md:text-[1.75rem]">
            {project.title}
          </h2>
          {/* 짧은 소개(cardSummary)는 모바일에서도 보이고, 긴 summary는 데스크톱에서만 보인다 */}
          <p
            className={`mb-5 text-sm leading-relaxed text-[var(--ink)]/70 ${project.cardSummary ? "" : "hidden md:block"}`}
          >
            <EmphasisText text={project.cardSummary ?? project.summary} />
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
