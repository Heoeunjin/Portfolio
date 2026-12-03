interface ProjectOverviewProps {
  overview: string;
}

export function ProjectOverview({ overview }: ProjectOverviewProps) {
  return (
    <div className="panel">
      <p className="text-base leading-relaxed text-[var(--ink)]/80">{overview}</p>
    </div>
  );
}
