import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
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
import { pageMetadata } from "@/lib/site";

/** 영문 라벨 + 남색 굵은 구분선. 프로젝트 상세 페이지와 같은 형식 */
function AboutSection({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-20">
      <h2 className="border-b-2 border-[var(--navy)] pb-3 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-[var(--navy)] uppercase">
        {label}
        <span className="ml-3 font-sans text-xs font-medium tracking-normal text-[var(--navy)]/70">{title}</span>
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
      <div className={notes.length > 0 ? "" : "md:col-span-2"}>
        <h3 className="text-xl font-bold text-[var(--ink)]">{item.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]/75">{item.description}</p>
      </div>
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
      {stats.length > 0 && (
        // 수치 근거는 설명 아래 가로로 넓게 펼쳐 큰 숫자 지표로 보여준다
        <ul className="grid gap-8 sm:grid-cols-2 sm:gap-0 md:col-span-2 md:col-start-2">
          {stats.map((proof, statIndex) => (
            <li
              key={proof.label}
              className={
                statIndex > 0 ? "border-t border-[var(--ink)]/12 pt-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-10" : "sm:pr-10"
              }
            >
              <p className="font-[family-name:var(--font-display)] leading-none font-semibold tracking-tight text-[var(--navy)]">
                <span className="text-5xl md:text-6xl">
                  {/* "14 → 1"처럼 전·후 값이면 화살표를 연하게 해 숫자가 먼저 읽히게 한다 */}
                  {proof.value?.split("→").map((part, partIndex) => (
                    <Fragment key={part}>
                      {partIndex > 0 && (
                        <span className="mx-1 align-middle text-3xl text-[var(--ink)]/30 md:text-4xl">
                          →
                        </span>
                      )}
                      {part.trim()}
                    </Fragment>
                  ))}
                </span>
                {proof.unit && <span className="ml-1 text-2xl text-[var(--ink)] md:text-3xl">{proof.unit}</span>}
              </p>
              <p className="mt-4 text-base font-bold text-[var(--ink)]">{proof.label}</p>
              {proof.details && (
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/65">
                  {proof.details.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              )}
              {proof.href && (
                <Link
                  href={proof.href}
                  className="mt-4 inline-block border-b border-[var(--ink)] pb-0.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]"
                >
                  자세히 보기
                  {/* "자세히 보기"만으로는 어디로 가는지 알 수 없어, 화면 낭독기에는 대상 이름을 함께 읽힌다 */}
                  <span className="sr-only"> · {item.title}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export const metadata = pageMetadata({
  title: "About",
  description: profile.aboutLead,
  path: "/about",
});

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
          <span className="text-xs font-medium text-[var(--navy)]/70">자기소개</span>
        </div>

        <div className="mt-10 grid items-start gap-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
          <div className="relative mx-auto aspect-[3/4] w-40 overflow-hidden rounded-[10px] border border-white shadow-xl md:w-full md:rounded-2xl">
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
            <a
              href={contactInfo.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(23,53,110,0.6)] transition hover:-translate-y-0.5"
            >
              이력서 보기 <span aria-hidden="true">↗</span>
            </a>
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
