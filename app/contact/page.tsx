import { PageHeader } from "@/components/common/PageHeader";
import { contactInfo } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { CopyLink } from "@/components/common/CopyLink";

const links = [
  { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}`, copy: true },
  { label: "Phone", value: contactInfo.phone, href: contactInfo.phoneHref, copy: true },
  { label: "GitHub", value: "github.com/Heoeunjin", href: contactInfo.github, copy: false },
];

const cardClass =
  "panel group flex items-center justify-between gap-4 transition-transform duration-300 hover:-translate-y-1";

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
      </div>

      <p className="mt-12 max-w-xl text-2xl leading-snug font-medium text-[var(--ink)]">
        새로운 문제를 같이 정리하고, 실제로 쓰이는 서비스를 만드는 일에 관심이 많습니다.
      </p>
    </div>
  );
}
