import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { projects } from "@/data/profile";
import type { CaseStat, FlowStep, ProjectCase } from "@/data/profile";
import { ProjectImageSection } from "@/components/features/projects/ProjectImageSection";
import { ProjectLinks } from "@/components/features/projects/ProjectLinks";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  return project ? { title: `${project.title} · 허은진` } : {};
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
    <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
      {steps.map((step, index) => {
        const last = index === steps.length - 1;
        return (
          <li key={step.label} className="flex flex-col md:flex-1 md:flex-row md:items-center">
            <div
              className={`h-full flex-1 rounded-xl border p-4 ${
                last
                  ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                  : "border-[var(--ink)]/10 bg-white text-[var(--ink)]"
              }`}
            >
              <p
                className={`font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.16em] ${
                  last ? "text-[var(--orange)]" : "text-[var(--navy)]/55"
                }`}
              >
                STEP {String(index + 1).padStart(2, "0")}
              </p>
              <p className="mt-1.5 text-sm font-bold">{step.label}</p>
              {step.detail && (
                <p className={`mt-1 text-xs leading-relaxed ${last ? "text-white/80" : "text-[var(--ink)]/60"}`}>
                  {step.detail}
                </p>
              )}
            </div>
            {!last && (
              <span aria-hidden="true" className="self-center px-1.5 text-[var(--orange)] md:px-2">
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
            className={`rounded-xl border p-5 ${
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
    <article className="mb-16 last:mb-0">
      <div className="mb-6 flex items-baseline gap-4">
        <span className="font-[family-name:var(--font-display)] text-4xl leading-none font-semibold text-[var(--navy)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="text-2xl leading-snug font-bold tracking-tight text-[var(--ink)] md:text-[1.75rem]">
          {item.title}
        </h3>
      </div>

      <div className={`grid gap-8 ${item.stats ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" : ""}`}>
        <LabelTable rows={rows} />
        {item.stats && <StatTiles stats={item.stats} />}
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

  const meta: [string, ReactNode][] = (
    [
      ["기간", project.period],
      ["유형", project.category],
      ["팀 구성", project.team],
      ["역할", project.role],
    ] as [string, string | undefined][]
  ).filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <div className="page-wrap">
      <Link href="/projects" className="mb-10 inline-block text-sm text-[var(--navy)]/70 hover:text-[var(--navy)]">
        ← 프로젝트 목록
      </Link>

      {/* 헤더: 상단 구분선 + 왼쪽 제목, 오른쪽 기본 정보 표 */}
      <header className="mb-20">
        <div className="flex items-end justify-between border-b-2 border-[var(--navy)] pb-3">
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-[var(--navy)]">
            PROJECT {String(projectIndex + 1).padStart(2, "0")}
          </p>
          <p className="text-sm text-[var(--ink)]/55">{project.period}</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          <div>
            {project.iconSrc && (
              <div className="relative mb-6 h-16 w-16 overflow-hidden rounded-2xl border border-[var(--ink)]/10 bg-white">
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
            <h1 className="text-4xl leading-tight font-bold tracking-tight text-[var(--ink)] md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[var(--ink)]/70">{project.summary}</p>
            <div className="mt-8">
              <ProjectLinks links={project.links} />
            </div>
          </div>
          <div className="lg:pt-2">
            <LabelTable rows={meta} />
          </div>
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
