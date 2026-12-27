import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { education, workExperiences } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Experience",
  description: "실서비스를 개발하고 유지보수한 경력입니다.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="page-wrap">
      <PageHeader label="경력" title="Experience" subtitle="실서비스를 개발하고 유지보수한 경력입니다." />

      <div className="space-y-4">
        {workExperiences.map((work) => (
          <Reveal key={work.company}>
            <article className="panel">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-semibold text-[var(--ink)]">
                  {work.company}
                  <span className="ml-2 text-sm font-medium text-[var(--navy)]/70">{work.role}</span>
                </h2>
                <p className="text-sm text-[var(--navy)]/70">{work.period}</p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-[var(--ink)]/80">
                {work.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <Section title="Education">
          <div className="panel">
            <p className="text-base font-semibold text-[var(--ink)]">
              {education.school} <span className="font-normal">{education.major}</span>
            </p>
            {/* 카드가 넓어 기간을 오른쪽 끝에 두면 항목과 멀어진다. 기간을 앞 칸에 두고 항목을 바로 옆에 붙인다 */}
            <ul className="mt-3 space-y-2 text-sm">
              {education.items.map((item) => (
                <li key={item.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-baseline gap-3 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                  <span className="text-[var(--navy)]/70 tabular-nums">{item.period}</span>
                  <span className="text-[var(--ink)]/80">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </div>
    </div>
  );
}
