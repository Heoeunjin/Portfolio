import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";
import { EmphasisText } from "@/components/common/EmphasisText";

interface ProjectBentoTileProps {
  project: Project;
  index: number;
  /** 가장 큰 칸(대표 프로젝트). 요약 문장까지 보여 준다 */
  featured?: boolean;
  className?: string;
}

/**
 * /projects 데스크톱 벤토 그리드의 한 칸: 이미지가 남는 높이를 채우고, 글은 아래에 고정.
 * 세로 화면(portrait) 칸은 두 줄에 걸치며 subgrid로 이미지는 윗줄, 글은 아랫줄 높이에 맞춘다.
 */
export function ProjectBentoTile({ project, index, featured = false, className = "" }: ProjectBentoTileProps) {
  const kind = project.category.split(" · ")[0];
  const portrait = project.thumbnailShape === "portrait";

  return (
    <Link
      href={`/projects/${project.id}`}
      className={`project-card group flex-col overflow-hidden !p-0 ${portrait ? "!grid grid-rows-subgrid" : "!flex"} ${className}`}
    >
      {project.thumbnail && (
        <div
          className={`relative overflow-hidden border-b border-[var(--navy)]/10 ${portrait ? "min-h-[13rem] bg-gradient-to-b from-[#eef2fa] to-[var(--paper)]" : "bg-[var(--paper)]"} ${featured ? "flex-1 min-h-[21rem]" : ""} ${!portrait && !featured ? "aspect-[16/10] shrink-0" : ""}`}
        >
          {portrait ? (
            // 세로 폰 화면은 칸에 늘려 채우지 않고, 연한 배경 가운데에 폰 틀로 보여 준다
            <div className="absolute top-1/2 left-1/2 aspect-[1/2] w-[78%] max-w-[16rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.9rem] border-[6px] border-[#1c2333] bg-white shadow-[0_24px_50px_rgba(23,53,110,0.22)] transition-transform duration-500 group-hover:-translate-y-[52%]">
              <Image
                src={project.thumbnail}
                alt={`${project.title} 화면`}
                fill
                sizes="240px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <Image
              src={project.thumbnail}
              alt={`${project.title} 화면`}
              fill
              sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              style={project.thumbnailFocus ? { objectPosition: project.thumbnailFocus } : undefined}
            />
          )}
        </div>
      )}

      <div className={`flex flex-col ${!portrait && !featured ? "flex-1" : ""} ${featured ? "p-7" : "p-6"}`}>
        <h2
          className={`flex items-baseline gap-3 leading-snug font-bold tracking-tight text-[var(--ink)] ${featured ? "text-[1.75rem]" : "text-xl"}`}
        >
          <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--orange)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0">{project.title}</span>
        </h2>
        <p className="mt-2 text-xs text-[var(--navy)]/70">
          {kind} · {project.period}
          {project.contribution && ` · 기여도 ${project.contribution}`}
        </p>
        {(featured || portrait) && (
          <p className={`${portrait ? "mt-5" : "mt-3"} max-w-2xl text-sm leading-relaxed text-[var(--ink)]/70`}>
            <EmphasisText text={project.summary} />
          </p>
        )}
        {/* 세로 칸(KSNET)은 설명 영역에 여유가 있어 핵심 3줄을 모두 보여 준다 */}
        <ul className={`${portrait ? "mt-5 space-y-2.5" : "mt-3 space-y-1.5"} text-sm leading-snug text-[var(--ink)]/85`}>
          {(portrait ? project.highlights : [project.listSummary ?? project.highlights[0]]).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--orange)]" />
              {item}
            </li>
          ))}
        </ul>
        {/* 태그는 칸 맨 아래에 붙여, 아래 줄 칸들(02·03·04)의 태그 높이를 맞춘다 */}
        <div className={`mt-auto flex flex-wrap gap-1.5 ${portrait ? "pt-6" : "pt-4"}`}>
          {project.cardStack.slice(0, featured ? 6 : 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--navy)]/10 bg-[var(--paper)] px-2.5 py-1 text-[11px] text-[var(--navy)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
