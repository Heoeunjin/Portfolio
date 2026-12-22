import { PageHeader } from "@/components/common/PageHeader";
import { projects } from "@/data/profile";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { ProjectListRow } from "@/components/features/projects/ProjectListRow";
import { Reveal } from "@/components/motion/Reveal";

export default function ProjectsPage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="프로젝트"
        title="Projects"
        subtitle="운영 중인 서비스에서 맡은 화면과 문제 해결 사례입니다."
      />

      {/* 모바일: 한눈에 훑어보는 목록형 */}
      <Reveal className="md:hidden">
        <div className="border-t border-[var(--navy)]/12">
          {projects.map((project, index) => (
            <ProjectListRow key={project.id} project={project} index={index} detailed />
          ))}
        </div>
      </Reveal>

      {/* 데스크톱: 이미지와 핵심 내용을 함께 보여 주는 큰 카드 */}
      <div className="hidden space-y-5 md:block">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 70}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
