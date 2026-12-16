import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { capabilities, education, profile, workExperiences } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

export default function AboutPage() {
  const currentWork = workExperiences[0];

  return (
    <div className="page-wrap">
      <div className="grid items-start gap-8 md:grid-cols-[220px_1fr]">
        <Reveal>
          <div className="relative mx-auto aspect-[3/4] w-48 overflow-hidden rounded-3xl border border-white shadow-xl md:w-full">
            <Image
              src="/profile-portrait.jpg"
              alt="허은진 프로필 사진"
              fill
              sizes="220px"
              className="object-cover object-[center_15%]"
              priority
            />
          </div>
        </Reveal>
        <div>
          <PageHeader label="자기소개" title="About" subtitle={profile.headline} />
          <Reveal>
            <div className="panel space-y-4 text-sm leading-relaxed text-[var(--ink)]/80">
              {profile.about.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <Section title="기본 정보">
        <dl className="grid gap-3 text-sm sm:grid-cols-3">
          {[
            ["Position", profile.title],
            ["Work", `${currentWork.company} · ${currentWork.period}`],
            ["Education", `${education.school} ${education.major}`],
          ].map(([label, value]) => (
            <div key={label} className="panel">
              <dt className="text-xs tracking-[0.16em] text-[var(--orange)] uppercase">{label}</dt>
              <dd className="mt-2 text-[var(--ink)]">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="핵심 역량">
        <ul className="grid gap-3 sm:grid-cols-2">
          {capabilities.map((item) => (
            <li key={item.title} className="panel">
              <p className="text-sm font-semibold text-[var(--navy)]">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/70">{item.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
