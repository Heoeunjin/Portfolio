import { PageHeader } from "@/components/common/PageHeader";
import { experiences } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

export default function ExperiencePage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="경험"
        title="Experience"
        subtitle="프로젝트 경험과 서비스 직군 경험을 함께 정리했습니다."
      />

      <ol className="relative space-y-4 border-l border-[var(--navy)]/15 pl-6">
        {experiences.frontend.map((item, index) => (
          <Reveal key={item} delay={index * 70}>
            <li className="panel relative">
              <span className="absolute -left-[1.95rem] top-6 h-3 w-3 rounded-full bg-[var(--orange)]" />
              <p className="text-sm leading-relaxed text-[var(--ink)]">{item}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <section className="mt-16">
        <h2 className="mb-5 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
          {experiences.partTime.title}
        </h2>
        <Reveal>
          <p className="panel text-sm leading-relaxed text-[var(--ink)]/80">
            {experiences.partTime.description}
          </p>
        </Reveal>
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
          개발자로서 얻은 것
        </h2>
        <ul className="space-y-3">
          {experiences.partTime.devConnection.map((item, index) => (
            <Reveal key={item} delay={index * 70}>
              <li className="panel text-sm leading-relaxed text-[var(--ink)]/80">{item}</li>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}
