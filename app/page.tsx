import Link from "next/link";
import { profile, projects } from "@/data/profile";
import { Section } from "@/components/common/Section";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

const marquee = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vanilla JS", "Figma"];

export default function Home() {
  const letters = "PORTFOLIO".split("");

  return (
    <div>
      <section className="hero">
        <div className="hero-mast">
          <p className="hero-statement">
            대회 사이트랑 관리자 화면을
            <br />
            디자인부터 만들었습니다.
          </p>
          <Link href="/projects/kma-marathon-renewal" className="hero-proof">
            <span className="hero-proof-kicker">실운영</span>
            <span className="hero-proof-name">전국마라톤협회 웹 · 어드민</span>
          </Link>
          <p className="hero-byline">
            <span>허은진</span>
            <span aria-hidden="true"> · </span>
            Frontend Developer
            <span aria-hidden="true"> · </span>
            <a href="https://github.com/Heoeunjin" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>

        <div className="hero-mark">
          <p className="hero-role">Developer</p>
          <h1
            aria-label="Portfolio"
            className="wordmark select-none text-center font-[family-name:var(--font-display)] text-[18vw] font-semibold leading-[0.82] tracking-[-0.07em] text-[var(--navy)]"
          >
            {letters.map((letter, index) => (
              <span key={`${letter}-${index}`} style={{ animationDelay: `${0.15 + index * 0.05}s` }}>
                {letter}
              </span>
            ))}
          </h1>
        </div>
      </section>

      <div className="page-wrap is-follow space-y-16">
        <div className="marquee rounded-full border border-white/70 bg-white/60 py-3">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="skill-pill rounded-full bg-white px-4 py-1.5 text-sm text-[var(--navy)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <Reveal>
          <p className="max-w-3xl text-2xl leading-snug font-medium text-[var(--ink)] md:text-4xl">
            {profile.oneLiner}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["2", "실제 운영 서비스"],
              ["3+", "관리자 페이지"],
              ["단독", "기획·디자인·프론트"],
            ].map(([value, label]) => (
              <div key={label} className="panel">
                <p className="font-[family-name:var(--font-display)] text-4xl text-[var(--orange)]">{value}</p>
                <p className="mt-1 text-sm text-[var(--ink)]/70">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Section id="projects" title="Projects">
          <div className="space-y-5">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 70}>
                <ProjectCard project={project} showPeriod />
              </Reveal>
            ))}
          </div>
        </Section>

        <Reveal>
          <ul className="grid gap-3">
            {profile.summary.map((line) => (
              <li key={line} className="panel text-sm leading-relaxed text-[var(--ink)]/80">
                {line}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
