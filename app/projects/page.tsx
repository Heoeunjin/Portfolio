import { PageHeader } from "@/components/common/PageHeader";
import { projects } from "@/data/profile";
import { ProjectBentoTile } from "@/components/features/projects/ProjectBentoTile";
import { ProjectStackItem } from "@/components/features/projects/ProjectStackItem";
import { Reveal } from "@/components/motion/Reveal";
import { pageMetadata } from "@/lib/site";

// 프로젝트 순서(KMA, MARVEL RUN 2026, VIRTUAL, KSNET)에 맞춘 칸 배치
const bentoPlacement = [
  "col-span-2 row-start-1",
  "col-start-1 row-start-2",
  "col-start-2 row-start-2",
  "col-start-3 row-start-1 row-span-2",
];

export const metadata = pageMetadata({
  title: "Projects",
  description: "실무에서 맡은 화면과 문제 해결 사례입니다.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="프로젝트"
        title="Projects"
        subtitle="실무에서 맡은 화면과 문제 해결 사례입니다."
      />

      {/* 모바일·태블릿: 제목·큰 이미지·성과 한 줄로 훑어보는 목록 */}
      <Reveal className="lg:hidden">
        <div className="border-t border-[var(--navy)]/12">
          {projects.map((project, index) => (
            <ProjectStackItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </Reveal>

      {/* 데스크톱(1024px 이상): 벤토 그리드. 대표 프로젝트는 넓은 칸, 세로 폰 화면(KSNET)은 세로로 긴 칸 */}
      <Reveal className="hidden lg:block">
        <div className="grid grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <ProjectBentoTile
              key={project.id}
              project={project}
              index={index}
              featured={index === 0}
              className={bentoPlacement[index] ?? ""}
            />
          ))}
        </div>
      </Reveal>
    </div>
  );
}
