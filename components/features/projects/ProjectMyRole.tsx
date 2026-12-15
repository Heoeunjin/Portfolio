interface ProjectMyRoleProps {
  myRole: string[];
}

export function ProjectMyRole({ myRole }: ProjectMyRoleProps) {
  return (
    <div className="panel">
      <h2 className="mb-4 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
        이 프로젝트에서 내가 한 일
      </h2>
      <ul className="space-y-3 text-sm leading-relaxed text-[var(--ink)]/80">
        {myRole.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--orange)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
