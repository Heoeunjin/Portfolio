import { PageHeader } from "@/components/common/PageHeader";
import { skillGroups } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Skills",
  description: "실무에서 사용한 기술입니다.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="기술과 도구"
        title="Skills"
        subtitle="실무에서 사용한 기술입니다."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 80}>
            <article className="panel h-full">
              <h2 className="mb-4 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
                {group.title}
              </h2>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--navy)]/10 bg-white px-3 py-1 text-sm text-[var(--ink)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              {group.note && <p className="mt-4 text-xs leading-relaxed text-[var(--ink)]/60">{group.note}</p>}
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
