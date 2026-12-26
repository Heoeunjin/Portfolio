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

      {/* About 정보표·추가 작업 목록과 같은 줄 표 형태: 왼쪽 분류, 오른쪽 기술 */}
      <Reveal>
        <dl className="border-t-2 border-[var(--navy)]">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-2 border-b border-[var(--ink)]/15 py-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-8 md:py-7"
            >
              <dt className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.14em] text-[var(--navy)] uppercase md:pt-1">
                {group.title}
              </dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-y-1 text-xl leading-relaxed font-medium text-[var(--ink)] md:text-2xl">
                  {group.primary.map((item, index) => (
                    <li key={item} className="flex items-center">
                      {index > 0 && (
                        <span aria-hidden="true" className="mx-3 h-1 w-1 rounded-full bg-[var(--orange)]" />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
                {group.items.length > 0 && (
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink)]/65">{group.items.join(" · ")}</p>
                )}
                {group.usage && (
                  <p className="mt-4 flex items-start gap-2 text-[15px] leading-relaxed text-[var(--ink)]/80">
                    <span aria-hidden="true" className="font-semibold text-[var(--orange)]">
                      →
                    </span>
                    {group.usage}
                  </p>
                )}
                {group.note && <p className="mt-1.5 pl-6 text-sm leading-relaxed text-[var(--ink)]/60">{group.note}</p>}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
