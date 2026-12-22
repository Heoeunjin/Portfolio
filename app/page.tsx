import Link from "next/link";
import { capabilities, contactInfo, profile, projects } from "@/data/profile";
import { Section } from "@/components/common/Section";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { ProjectListRow } from "@/components/features/projects/ProjectListRow";
import { Reveal } from "@/components/motion/Reveal";

const marquee = ["React", "Next.js", "TypeScript", "TanStack Query", "Zustand", "Tailwind CSS", "Toss Payments", "Figma"];

export default function Home() {
  const letters = "PORTFOLIO".split("");
  const [featured, ...others] = projects;

  return (
    <div>
      <section className="hero">
        <div className="hero-mast">
          <p className="hero-statement">
            서비스 설계부터 개발, 운영까지 경험한
            <br />
            프론트엔드 개발자 허은진입니다.
          </p>
          <Link href="/projects/kma-marathon-renewal" className="hero-proof">
            <span className="hero-proof-kicker">운영 중</span>
            <span className="hero-proof-name">전국마라톤협회 서비스 리뉴얼</span>
          </Link>
          <p className="hero-byline">
            <span>허은진</span>
            <span aria-hidden="true"> · </span>
            Frontend Developer
            <span aria-hidden="true"> · </span>
            <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${contactInfo.email}`}>Email</a>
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
          <p className="max-w-3xl text-lg leading-relaxed font-medium text-[var(--ink)] md:text-2xl">
            {profile.intro}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid gap-3 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div key={item.title} className="panel">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--navy)]">
                  {item.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]/70">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Section id="projects" title="Projects">
          <Reveal>
            <ProjectCard project={featured} index={0} />
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 border-t border-[var(--navy)]/12">
              {others.map((project, index) => (
                <ProjectListRow key={project.id} project={project} index={index + 1} />
              ))}
            </div>
            <Link
              href="/projects"
              className="mt-6 inline-block text-sm font-semibold text-[var(--navy)] transition-transform hover:translate-x-1"
            >
              전체 프로젝트 보기 →
            </Link>
          </Reveal>
        </Section>

      </div>

      <p
        aria-hidden="true"
        className="overflow-hidden px-5 pt-8 text-center font-[family-name:var(--font-display)] text-[12vw] font-semibold leading-none tracking-[-0.06em] text-[var(--navy)] md:px-8"
      >
        THANK YOU
      </p>
    </div>
  );
}
