import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";

interface ProjectStackItemProps {
  project: Project;
  index: number;
}

/** /projects 모바일 목록: 번호·제목 → 폭 가득 이미지 → 실무·기간 → 성과 한 줄 */
export function ProjectStackItem({ project, index }: ProjectStackItemProps) {
  const kind = project.category.split(" · ")[0];

  return (
    <Link href={`/projects/${project.id}`} className="group block border-b border-[var(--navy)]/12 py-6">
      <h2 className="mb-3 flex items-baseline gap-2.5 text-lg leading-snug font-bold tracking-tight text-[var(--ink)]">
        <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--orange)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0">{project.title}</span>
      </h2>

      {project.thumbnail && (
        <div className="relative aspect-[2/1] overflow-hidden rounded-[10px] border border-[var(--navy)]/10 bg-[var(--paper)]">
          <Image
            src={project.thumbnail}
            alt={`${project.title} 화면`}
            fill
            sizes="100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <p className="mt-3 text-xs text-[var(--navy)]/70">
        {kind} · {project.period}
      </p>
      <p className="mt-1.5 flex items-start gap-2 text-sm leading-snug text-[var(--ink)]/85">
        <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--orange)]" />
        {project.listSummary ?? project.highlights[0]}
      </p>
    </Link>
  );
}
