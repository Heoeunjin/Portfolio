import type { TeamMember } from "@/data/profile";

interface ProjectTeamInfoProps {
  teamInfo: TeamMember[];
}

export function ProjectTeamInfo({ teamInfo }: ProjectTeamInfoProps) {
  return (
    <div className="panel">
      <h2 className="mb-4 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
        팀 구성
      </h2>
      <div className="flex flex-wrap gap-3">
        {teamInfo.map((member) => (
          <div
            key={`${member.role}-${member.count}`}
            className="rounded-full border border-[var(--navy)]/10 bg-white px-4 py-2 text-sm text-[var(--ink)]"
          >
            <span className="font-medium">{member.role}</span>
            <span className="ml-1 text-[var(--navy)]/60">{member.count}명</span>
          </div>
        ))}
      </div>
    </div>
  );
}
