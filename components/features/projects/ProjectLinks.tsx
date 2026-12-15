import Link from "next/link";

interface ProjectLinksProps {
  liveUrl?: string;
  githubUrl?: string;
  notionUrl?: string;
}

export function ProjectLinks({
  liveUrl,
  githubUrl,
  notionUrl,
}: ProjectLinksProps) {
  if (!liveUrl && !githubUrl && !notionUrl) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {liveUrl && (
        <Link
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[var(--orange)] px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5"
        >
          실제 서비스 보기
        </Link>
      )}
      {githubUrl && (
        <Link
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--navy)]/15 bg-white px-4 py-2 text-sm font-medium text-[var(--navy)] transition hover:-translate-y-0.5"
        >
          GitHub 코드 보기
        </Link>
      )}
      {notionUrl && (
        <Link
          href={notionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-[var(--navy)]/15 bg-white px-4 py-2 text-sm font-medium text-[var(--navy)] transition hover:-translate-y-0.5"
        >
          노션 문서 보기
        </Link>
      )}
    </div>
  );
}
