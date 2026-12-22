import type { ProjectLinks as ProjectLinksData } from "@/data/profile";

interface ProjectLinksProps {
  links: ProjectLinksData;
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/** 주소가 입력된 링크만 버튼으로 표시하고, 둘 다 비어 있으면 영역을 렌더링하지 않는다. */
export function ProjectLinks({ links }: ProjectLinksProps) {
  const items = [
    { key: "site", url: links.site, label: links.siteLabel ?? "사이트 바로가기", primary: true },
    { key: "github", url: links.github, label: "GitHub", primary: false },
  ].filter((item) => item.url.trim() !== "");

  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <a
          key={item.key}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 ${
            item.primary
              ? "bg-[var(--navy)] text-white shadow-[0_10px_24px_-12px_rgba(23,53,110,0.6)]"
              : "border border-[var(--navy)]/15 bg-white text-[var(--navy)]"
          }`}
        >
          {item.key === "github" && <GitHubIcon />}
          {item.label}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}
