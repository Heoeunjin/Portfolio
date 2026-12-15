import { PageHeader } from "@/components/common/PageHeader";
import { skills } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

const groups = [
  { title: "Frontend", items: skills.frontend },
  { title: "Styling", items: skills.styling },
  { title: "State & API", items: skills.stateAndApi },
  { title: "Collaboration", items: skills.etc },
];

export default function SkillsPage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="기술과 도구"
        title="Skills"
        subtitle="기술 이름보다, 어떤 화면을 만들 때 어떻게 썼는지를 적었습니다."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 80}>
            <article className="panel h-full transition-transform duration-300 hover:-translate-y-1">
              <h2 className="mb-4 inline-flex rounded-full bg-[var(--paper)] px-3 py-1 text-sm font-semibold text-[var(--navy)]">
                {group.title}
              </h2>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--ink)]/80">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
