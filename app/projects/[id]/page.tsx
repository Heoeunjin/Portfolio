import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { projects } from "@/data/profile";
import type { CaseStat, FlowStep, ProjectCase } from "@/data/profile";
import { CaseCharts } from "@/components/features/projects/CaseCharts";
import { ProjectImageSection } from "@/components/features/projects/ProjectImageSection";
import { ProjectLinks } from "@/components/features/projects/ProjectLinks";
import { EmphasisText } from "@/components/common/EmphasisText";
import { pageMetadata } from "@/lib/site";
import { stripEmphasis } from "@/lib/text";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const path = `/projects/${project.id}`;
  return pageMetadata({
    title: project.title,
    description: stripEmphasis(project.summary),
    path,
    image: { url: `${path}/opengraph-image`, alt: `${project.title} 프로젝트 미리보기` },
  });
}

/** 영문 소제목 + 남색 구분선. 박스 없이 선으로 영역을 나눈다 */
function DetailSection({ label, title, children }: { label: string; title?: string; children: ReactNode }) {
  return (
    <section className="mb-20">
      <h2 className="border-b-2 border-[var(--navy)] pb-3 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-[var(--navy)] uppercase">
        {label}
        {title && <span className="ml-3 font-sans text-xs font-medium tracking-normal text-[var(--navy)]/60">{title}</span>}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** 라벨 | 값 형태의 표. 행마다 얇은 구분선 */
function LabelTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="border-t border-[var(--ink)]/80">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid gap-1 border-b border-[var(--ink)]/15 py-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4"
        >
          <dt className="text-sm font-semibold text-[var(--navy)]">{label}</dt>
          <dd className="text-[15px] leading-relaxed text-[var(--ink)]/85">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** 구분선이 있는 목록. 넓은 화면에서는 2열 */
function RuledList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-10 ${columns === 2 ? "md:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 border-b border-[var(--ink)]/12 py-4 text-[15px] leading-relaxed text-[var(--ink)]/85"
        >
          <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FlowTiles({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-col gap-1 md:flex-row md:items-stretch md:gap-0">
      {steps.map((step, index) => {
        const last = index === steps.length - 1;
        return (
          <li key={step.label} className="flex flex-col gap-1 md:flex-1 md:flex-row md:items-center md:gap-0">
            {/* 모바일에서는 STEP 번호를 왼쪽에 두고 한 줄로 눌러 담아 세로 길이를 줄인다 */}
            <div
              className={`flex h-full flex-1 items-baseline gap-3 rounded-[10px] border md:rounded-xl px-4 py-3 md:block md:p-4 ${
                last
                  ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                  : "border-[var(--ink)]/10 bg-white text-[var(--ink)]"
              }`}
            >
              <p
                className={`w-[3.75rem] shrink-0 font-[family-name:var(--font-display)] text-[11px] md:w-auto font-semibold tracking-[0.16em] ${
                  last ? "text-[var(--orange)]" : "text-[var(--navy)]/55"
                }`}
              >
                STEP {String(index + 1).padStart(2, "0")}
              </p>
              <div className="min-w-0">
                <p className="text-sm font-bold md:mt-1.5">{step.label}</p>
                {step.detail && (
                  <p className={`mt-0.5 text-xs leading-relaxed md:mt-1 ${last ? "text-white/80" : "text-[var(--ink)]/60"}`}>
                    {step.detail}
                  </p>
                )}
              </div>
            </div>
            {!last && (
              <span aria-hidden="true" className="self-center px-1.5 text-sm leading-none text-[var(--orange)] md:px-2 md:text-base">
                <span className="hidden md:inline">→</span>
                <span className="md:hidden">↓</span>
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function StatTiles({ stats }: { stats: CaseStat[] }) {
  return (
    <div className="grid gap-3">
      {stats.map((stat, index) => {
        const last = index === stats.length - 1;
        return (
          <div
            key={stat.label}
            className={`rounded-[10px] border p-5 md:rounded-xl ${
              last ? "border-[var(--navy)] bg-[var(--navy)] text-white" : "border-[var(--ink)]/10 bg-white"
            }`}
          >
            <p className={`text-xs font-semibold ${last ? "text-white/75" : "text-[var(--navy)]/70"}`}>{stat.label}</p>
            <p
              className={`mt-1 font-[family-name:var(--font-display)] text-4xl leading-none font-semibold tracking-tight ${
                last ? "text-white" : "text-[var(--ink)]"
              }`}
            >
              {stat.value}
            </p>
            {stat.note && (
              <p className={`mt-2 text-xs ${last ? "text-[var(--orange)]" : "text-[var(--ink)]/55"}`}>{stat.note}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function CaseBlock({ item, index }: { item: ProjectCase; index: number }) {
  const rows: [string, ReactNode][] = [
    ["문제", item.problem],
    [
      "구현",
      <ul key="solution" className="space-y-1.5">
        {item.solution.map((line) => (
          <li key={line} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[var(--orange)]" />
            <span>{line}</span>
          </li>
        ))}
      </ul>,
    ],
    ["결과", <strong key="result" className="font-semibold text-[var(--ink)]">{item.result}</strong>],
  ];

  return (
    // id는 About 등에서 "자세히 보기"로 특정 사례에 바로 오기 위한 앵커. 고정 헤더에 가리지 않게 여백을 둔다
    <article id={`case-${index + 1}`} className="mb-16 scroll-mt-32 last:mb-0">
      <div className="mb-6 flex items-baseline gap-4">
        <span className="font-[family-name:var(--font-display)] text-4xl leading-none font-semibold text-[var(--navy)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-2xl leading-snug font-bold tracking-tight text-[var(--ink)] md:text-[1.75rem]">
          {item.title}
        </h3>
      </div>

      <div className={`grid gap-8 ${item.charts || item.stats ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" : ""}`}>
        <LabelTable rows={rows} />
        {item.charts ? <CaseCharts charts={item.charts} /> : item.stats && <StatTiles stats={item.stats} />}
      </div>

      {item.flow && (
        <div className="mt-6">
          <FlowTiles steps={item.flow} />
        </div>
      )}
    </article>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];

  if (!project) {
    return notFound();
  }

  // 핵심 정보 한 줄. 유형은 상단 구분선 오른쪽에 표시
  const facts = (
    [
      ["기간", project.period],
      ["팀 구성", project.team],
      ["기여도", project.contribution && `프론트엔드 ${project.contribution}`],
      ["역할", project.role],
    ] as [string, string | undefined][]
  ).filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <div className="page-wrap">
      <Link
        href="/projects"
        className="-my-2 mb-8 inline-block py-2 text-sm text-[var(--navy)]/70 hover:text-[var(--navy)]"
      >
        ← 프로젝트 목록
      </Link>

      {/* 헤더: 상단 구분선 → 제목·요약 → 핵심 정보 한 줄 */}
      <header className="mb-20">
        {/* 모바일은 번호 / 분류 두 줄, 데스크톱은 양끝 한 줄 */}
        <div className="flex flex-col gap-1.5 border-b-2 border-[var(--navy)] pb-3 md:flex-row md:items-end md:justify-between md:gap-4">
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold whitespace-nowrap tracking-[0.18em] text-[var(--navy)]">
            PROJECT {String(projectIndex + 1).padStart(2, "0")}
          </p>
          <p className="text-xs text-[var(--ink)]/55 md:text-right md:text-sm">{project.category}</p>
        </div>

        {/* 모바일은 아이콘을 제목 위에 두어 제목이 가로 전체를 쓰게 한다 */}
        <div className="mt-8 flex flex-col items-start gap-4 md:mt-10 md:flex-row md:gap-5">
          {project.iconSrc && (
            <div className="relative h-12 w-12 shrink-0 md:mt-1 overflow-hidden rounded-2xl border border-[var(--ink)]/10 bg-white md:h-16 md:w-16">
              <Image
                src={project.iconSrc}
                alt={`${project.title} 아이콘`}
                fill
                sizes="64px"
                className="object-contain"
                priority
              />
            </div>
          )}
          <h1 className="text-[1.625rem] leading-tight font-bold tracking-tight text-[var(--ink)] md:text-5xl">
            {project.title}
          </h1>
        </div>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--ink)]/70">
          <EmphasisText text={project.summary} />
        </p>

        <dl className="mt-10 grid border-y border-[var(--ink)]/15 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,2.4fr)]">
          {facts.map(([label, value], index) => (
            // 모바일에서는 이름과 값을 한 줄에 나란히 두어 네 항목이 화면을 다 차지하지 않게 한다
            <div
              key={label}
              className={`grid grid-cols-[4rem_minmax(0,1fr)] items-baseline gap-3 py-3 md:block md:px-6 md:py-5 ${
                index === 0 ? "md:pl-0" : "border-t border-[var(--ink)]/15 md:border-t-0 md:border-l"
              }`}
            >
              <dt className="text-xs font-semibold text-[var(--navy)]">{label}</dt>
              <dd className="text-[15px] leading-relaxed text-[var(--ink)]/85 md:mt-1.5">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <ProjectLinks links={project.links} />
        </div>
      </header>

      <DetailSection label="Overview" title="프로젝트 개요">
        <p className="max-w-4xl text-lg leading-relaxed text-[var(--ink)]/85 md:text-xl">{project.overview}</p>
      </DetailSection>

      {project.images.length > 0 && (
        <DetailSection label="Screens" title="화면">
          <ProjectImageSection images={project.images} />
        </DetailSection>
      )}

      <DetailSection label="Contribution" title="주요 기여">
        <RuledList items={project.contributions} />
      </DetailSection>

      <DetailSection label="Architecture" title="기술 구조">
        <RuledList items={project.architecture} columns={1} />
      </DetailSection>

      <DetailSection label="Troubleshooting" title="문제 해결 사례">
        {project.cases.map((item, index) => (
          <CaseBlock key={item.title} item={item} index={index} />
        ))}
      </DetailSection>

      {project.extras.length > 0 && (
        <section className="mb-20">
          <details className="group border-y-2 border-[var(--navy)]">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-[var(--navy)] uppercase">
              <span>
                More
                <span className="ml-3 font-sans text-xs font-medium tracking-normal text-[var(--navy)]/60">
                  추가 작업 {project.extras.length}건
                </span>
              </span>
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="pb-4">
              <RuledList items={project.extras} />
            </div>
          </details>
        </section>
      )}

      <DetailSection label="Tech Stack">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--navy)]/20 bg-white px-3.5 py-1.5 text-sm text-[var(--navy)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </DetailSection>
    </div>
  );
}
