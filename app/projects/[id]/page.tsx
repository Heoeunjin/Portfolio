import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { projects } from "@/data/profile";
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm leading-relaxed text-[var(--ink)]/80">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return notFound();
  }

  const meta = [
    ["기간", project.period],
    ["유형", project.category],
    ["팀 구성", project.team],
    ["역할", project.role],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  return (
    <div className="page-wrap">
      <Link
        href="/projects"
        className="mb-8 inline-block text-sm text-[var(--navy)]/70 hover:text-[var(--navy)]"
      >
        ← 프로젝트 목록
      </Link>

      <div className="mb-8">
        {project.iconSrc && (
          <div className="relative mb-6 h-20 w-20 overflow-hidden rounded-2xl border border-white shadow-lg">
            <Image
              src={project.iconSrc}
              alt={`${project.title} 아이콘`}
              fill
              sizes="80px"
              className="object-contain"
              priority
            />
          </div>
        )}
        <PageHeader label={project.category} title={project.title} subtitle={project.summary} />
      </div>

      <dl className="mb-8 grid gap-3 text-sm sm:grid-cols-2">
        {meta.map(([label, value]) => (
          <div key={label} className="panel">
            <dt className="text-xs tracking-[0.16em] text-[var(--orange)] uppercase">{label}</dt>
            <dd className="mt-2 leading-relaxed text-[var(--ink)]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-12">
        <ProjectLinks links={project.links} />
      </div>

      <Section title="프로젝트 개요">
        <p className="panel text-sm leading-relaxed text-[var(--ink)]/80">{project.overview}</p>
      </Section>

      {project.images.length > 0 && (
        <Section title="화면">
          <ProjectImageSection images={project.images} />
        </Section>
      )}

      <Section title="주요 기여">
        <div className="panel">
          <BulletList items={project.contributions} />
        </div>
      </Section>

      <Section title="기술 구조">
        <div className="panel">
          <BulletList items={project.architecture} />
        </div>
      </Section>

      <Section title="문제 해결 사례">
        <div className="space-y-5">
          {project.cases.map((item, index) => (
            <article key={item.title} className="panel space-y-4">
              <h3 className="text-lg font-semibold text-[var(--ink)]">
                <span className="mr-2 text-[var(--orange)]">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </h3>
              <div className="grid gap-4 text-sm leading-relaxed md:grid-cols-3">
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
                    문제
                  </p>
                  <p className="text-[var(--ink)]/80">{item.problem}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
                    구현
                  </p>
                  <BulletList items={item.solution} />
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
                    결과
                  </p>
                  <p className="text-[var(--ink)]/80">{item.result}</p>
                </div>
              </div>
              {item.flow && (
                <p className="rounded-xl bg-[var(--paper)] px-4 py-3 text-xs leading-relaxed text-[var(--navy)]">
                  {item.flow}
                </p>
              )}
            </article>
          ))}
        </div>
      </Section>

      {project.extras.length > 0 && (
        <Section>
          <details className="panel group">
            <summary className="cursor-pointer text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
              추가 작업 더보기
            </summary>
            <div className="mt-4">
              <BulletList items={project.extras} />
            </div>
          </details>
        </Section>
      )}

      <Section title="Tech Stack">
        <div className="flex flex-wrap gap-2 text-xs text-[var(--ink)]">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-[var(--navy)]/10 bg-white px-3 py-1">
              {tech}
            </span>
          ))}
        </div>
      </Section>
    </div>
  );
}
