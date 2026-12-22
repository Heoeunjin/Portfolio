import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";

interface ProjectListRowProps {
  project: Project;
  index: number;
  /** /projects 모바일용. 번호와 핵심 한 줄을 모바일에서도 보여 준다 */
  detailed?: boolean;
}

/** 홈에서 대표 프로젝트 아래에 보여 주는 한 줄 목록 (/projects 모바일 목록으로도 사용) */
export function ProjectListRow({ project, index, detailed = false }: ProjectListRowProps) {
  const number = String(index + 1).padStart(2, "0");
  const summary = project.listSummary ?? project.highlights[0];

  return (
    <Link
      href={`/projects/${project.id}`}
      className={`group grid ${detailed ? "grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-3" : "grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4"} border-b border-[var(--navy)]/12 py-5 md:grid-cols-[3rem_9rem_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-center md:gap-7 md:py-6`}
    >
      <span className="hidden font-[family-name:var(--font-display)] text-2xl leading-none font-semibold text-[var(--navy)] md:block">
        {number}
      </span>

      <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-[var(--navy)]/10 md:rounded-lg bg-[var(--paper)]">
        {project.thumbnail && (
          <Image
            src={project.thumbnail}
            alt=""
            fill
            sizes="144px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div className="min-w-0">
        {detailed && (
          <span className="mb-1 block font-[family-name:var(--font-display)] text-sm leading-none font-semibold text-[var(--orange)] md:hidden">
            {number}
          </span>
        )}
        <h3 className="text-base leading-snug font-bold tracking-tight text-[var(--ink)] md:text-xl">
          {project.title}
        </h3>
        <p className="mt-1 text-xs text-[var(--navy)]/70">
          {project.category}
          <span className="hidden md:inline"> · </span>
          <span className="block md:inline">{project.period}</span>
        </p>
      </div>

      {/* /projects 모바일: 핵심 한 줄은 썸네일 아래까지 가로 전체를 쓴다 */}
      {detailed && (
        <p className="col-span-2 flex items-start gap-2 text-[13px] leading-snug text-[var(--ink)]/80 md:hidden">
          <span aria-hidden="true" className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-[var(--orange)]" />
          {summary}
        </p>
      )}

      <p className="hidden text-sm leading-relaxed text-[var(--ink)]/75 md:block">{summary}</p>

      <span
        aria-hidden="true"
        className="hidden text-lg text-[var(--navy)] transition-transform group-hover:translate-x-1 md:block"
      >
        →
      </span>
    </Link>
  );
}
