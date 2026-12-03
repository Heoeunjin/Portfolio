import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";

export default function AboutPage() {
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
          <PageHeader
            label="자기소개"
            title="About"
            subtitle="실제로 쓰이는 화면을 설계하고 구현하는 개발자"
          />
          <Reveal>
            <div className="panel space-y-4 text-sm leading-relaxed text-[var(--ink)]/80">
              <p>
                저는 빠르게 개발하는 것보다{" "}
                <span className="font-semibold text-[var(--ink)]">운영하면서 문제 생기지 않는 구조</span>
                를 더 중요하게 생각하는 프론트엔드 개발자입니다.
              </p>
              <p>
                실제 운영 중인 서비스에서 관리자 페이지, CS 대응, 기능 추가를 경험하며 프론트엔드는 결국{" "}
                <span className="font-semibold text-[var(--ink)]">사람이 계속 쓰는 화면을 만드는 일</span>
                이라는 걸 배웠습니다.
              </p>
              <p>
                AI 얼굴 분석 결과를 어떻게 보여줘야 사용자가 직관적으로 이해할지, 개발자의 포트폴리오를
                정적인 문서가 아닌 실제로 써볼 수 있는 서비스로 만들 수 있을지, 전국마라톤협회 운영자가
                대회를 등록할 때 어떤 흐름이 자연스러울지 같은 질문들을 계속 던지며 작업해왔습니다.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <Section title="기본 정보">
        <dl className="grid gap-3 text-sm sm:grid-cols-3">
          {[
            ["Position", profile.position],
            ["Education", profile.education],
            ["Main Stack", profile.stacks.join(", ")],
          ].map(([label, value]) => (
            <div key={label} className="panel">
              <dt className="text-xs tracking-[0.16em] text-[var(--orange)] uppercase">{label}</dt>
              <dd className="mt-2 text-[var(--ink)]">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="일하는 방식">
        <ul className="space-y-3 text-sm leading-relaxed text-[var(--ink)]/80">
          <li className="panel">
            문제를 먼저 정의하고 기능을 설계합니다. “어떤 기술을 쓸까?”보다 “사용자와 운영자의 어떤
            문제를 해결해야 하지?”를 먼저 고민합니다.
          </li>
          <li className="panel">
            도메인 기준으로 폴더와 컴포넌트를 나누고, 재사용 가능한 UI와 도메인 화면을 분리해
            유지보수성을 높입니다.
          </li>
          <li className="panel">
            빠르게 구현한 뒤, 실제 사용 상황을 가정해 흐름을 계속 다듬습니다. 필요하면 기획과 디자인도
            함께 합니다.
          </li>
        </ul>
      </Section>

      <p className="text-2xl leading-snug font-semibold text-[var(--orange)] md:text-4xl">
        실서비스와 외주 협업까지 경험한
        <br />
        프론트엔드 개발자 허은진입니다.
      </p>
    </div>
  );
}
