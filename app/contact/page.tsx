import { PageHeader } from "@/components/common/PageHeader";
import { contactInfo } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { CopyLink } from "@/components/common/CopyLink";
import { pageMetadata } from "@/lib/site";

const links = [
  { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}`, copy: true },
  { label: "Phone", value: contactInfo.phone, href: contactInfo.phoneHref, copy: true },
  { label: "GitHub", value: "github.com/Heoeunjin", href: contactInfo.github, copy: false },
];

const cardClass =
  "panel group flex items-center justify-between gap-4 transition-transform duration-300 hover:-translate-y-1";

export const metadata = pageMetadata({
  title: "Contact",
  description: "프로젝트나 구현 내용이 궁금하시면 편하게 연락 주세요.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="연락"
        title="Contact"
        subtitle="프로젝트나 구현 내용이 궁금하시면 편하게 연락 주세요."
      />

      <div className="space-y-3">
        {links.map((item, index) => (
          <Reveal key={item.label} delay={index * 80}>
            {item.copy ? (
              <CopyLink href={item.href} copyText={item.value} className={cardClass} toastClassName="-top-3 right-6">
                <span className="text-xs tracking-[0.16em] text-[var(--navy)] uppercase">{item.label}</span>
                <span className="text-lg font-medium text-[var(--navy)] group-hover:underline">{item.value}</span>
              </CopyLink>
            ) : (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                <span className="text-xs tracking-[0.16em] text-[var(--navy)] uppercase">{item.label}</span>
                <span className="text-lg font-medium text-[var(--navy)] group-hover:underline">{item.value}</span>
              </a>
            )}
          </Reveal>
        ))}
        <Reveal delay={links.length * 80}>
          <a href={contactInfo.resumeHref} target="_blank" rel="noopener noreferrer" className={cardClass}>
            <span className="text-xs tracking-[0.16em] text-[var(--navy)] uppercase">Resume</span>
            <span className="text-lg font-medium text-[var(--navy)] group-hover:underline">이력서 보기 ↗</span>
          </a>
        </Reveal>
      </div>

      <p className="mt-12 max-w-xl text-2xl leading-snug font-medium text-[var(--ink)]">
        서비스에서 생기는 문제를 직접 찾아 고치는 일을 좋아합니다.
      </p>
    </div>
  );
}
