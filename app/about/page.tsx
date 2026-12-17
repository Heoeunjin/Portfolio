import type { ReactNode } from "react";
import Image from "next/image";
import {
  capabilities,
  contactInfo,
  education,
  profile,
  workExperiences,
  workPrinciples,
  type WorkPrinciple,
} from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { CopyLink } from "@/components/common/CopyLink";

/** 영문 라벨 + 남색 굵은 구분선. 프로젝트 상세 페이지와 같은 형식 */
function AboutSection({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-20">
      <h2 className="border-b-2 border-[var(--navy)] pb-3 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-[var(--navy)] uppercase">
        {label}
        <span className="ml-3 font-sans text-xs font-medium tracking-normal text-[var(--navy)]/60">{title}</span>
      </h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function PrincipleRow({ item, index }: { item: WorkPrinciple; index: number }) {
  const stats = item.proofs.filter((proof) => proof.value);
  const notes = item.proofs.filter((proof) => !proof.value);

  return (
    <li className="grid gap-5 border-b border-[var(--ink)]/12 py-9 md:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,24rem)] md:gap-8">
      <span className="font-[family-name:var(--font-display)] text-4xl leading-none font-semibold text-[var(--navy)]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="text-xl font-bold text-[var(--ink)]">{item.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]/75">{item.description}</p>
      </div>
      <div className="space-y-3">
        {stats.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {stats.map((proof, statIndex) => {
              const last = statIndex === stats.length - 1;
              return (
                <div
                  key={proof.label}
                  className={`rounded-xl border p-4 ${
                    last ? "border-[var(--navy)] bg-[var(--navy)] text-white" : "border-[var(--ink)]/10 bg-white"
                  }`}
                >
                  <p
                    className={`font-[family-name:var(--font-display)] text-3xl leading-none font-semibold tracking-tight ${
                      last ? "text-white" : "text-[var(--ink)]"
                    }`}
                  >
                    {proof.value}
                  </p>
                  <p className={`mt-2 text-xs leading-relaxed ${last ? "text-white/80" : "text-[var(--ink)]/60"}`}>
                    {proof.label}
                  </p>
                </div>
              );
            })}
          </div>
        )}
        {notes.length > 0 && (
          <ul className="space-y-2.5">
            {notes.map((proof) => (
              <li key={proof.label} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]/80">
                <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
                <span>{proof.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function AboutPage() {
  const currentWork = workExperiences[0];
  const facts: [string, ReactNode][] = [
    ["포지션", profile.title],
    ["회사", `${currentWork.company} · ${currentWork.period}`],
    ["학력", `${education.school} ${education.major}`],
    [
      "연락처",
      <span key="contact" className="flex flex-col gap-1">
        <CopyLink
          href={`mailto:${contactInfo.email}`}
          copyText={contactInfo.email}
          className="w-fit underline decoration-[var(--orange)] underline-offset-4"
          toastClassName="top-1/2 left-full ml-3 -translate-y-1/2"
        >
          {contactInfo.email}
        </CopyLink>
        <CopyLink
          href={contactInfo.phoneHref}
          copyText={contactInfo.phone}
          className="w-fit underline decoration-[var(--orange)] underline-offset-4"
          toastClassName="top-1/2 left-full ml-3 -translate-y-1/2"
        >
          {contactInfo.phone}
        </CopyLink>
      </span>,
    ],
  ];

  return (
    <div className="page-wrap">
      <Reveal>
        <div className="flex items-end justify-between border-b-2 border-[var(--navy)] pb-3">
          <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-[var(--navy)] uppercase">
            About
          </span>
          <span className="text-xs font-medium text-[var(--navy)]/60">자기소개</span>
        </div>

        <div className="mt-10 grid items-start gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
          <div className="relative mx-auto aspect-[3/4] w-40 overflow-hidden rounded-2xl border border-white shadow-xl md:w-full">
            <Image
              src="/profile-portrait.jpg"
              alt={`${profile.name} 프로필 사진`}
              fill
              sizes="200px"
              className="object-cover object-[center_15%]"
              priority
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--navy)]">
              {profile.name} · {profile.title}
            </p>
            <h1 className="mt-3 text-[1.9rem] leading-snug font-bold tracking-tight text-[var(--ink)] md:text-[2.4rem]">
              {profile.aboutLead}
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[var(--ink)]/70">{profile.intro}</p>
          </div>
        </div>

        <dl className="mt-12 grid border-y border-[var(--ink)]/15 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,1.3fr)_minmax(0,1.2fr)]">
          {facts.map(([label, value], index) => (
            <div
              key={label}
              className={`py-5 md:px-6 ${index === 0 ? "md:pl-0" : "border-t border-[var(--ink)]/15 md:border-t-0 md:border-l"}`}
            >
              <dt className="text-xs font-semibold text-[var(--navy)]">{label}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed break-all text-[var(--ink)]/85">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal>
        <AboutSection label="How I Work" title="일하는 방식">
          <ol>
            {workPrinciples.map((item, index) => (
              <PrincipleRow key={item.title} item={item} index={index} />
            ))}
          </ol>
        </AboutSection>
      </Reveal>

      <Reveal>
        <AboutSection label="Strengths" title="핵심 역량">
          <ul className="grid gap-x-10 md:grid-cols-2">
            {capabilities.map((item) => (
              <li key={item.title} className="border-b border-[var(--ink)]/12 py-6">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--navy)]">
                  {item.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink)]/75">{item.description}</p>
              </li>
            ))}
          </ul>
        </AboutSection>
      </Reveal>
    </div>
  );
}
