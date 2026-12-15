import { PageHeader } from "@/components/common/PageHeader";
import { projects } from "@/data/profile";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";

export default function ProjectsPage() {
  return (
    <div className="page-wrap">
      <PageHeader
        label="프로젝트"
        title="Projects"
        subtitle="정적인 문서가 아니라, 실제로 굴러가는 서비스 중심의 작업입니다."
      />

      <div className="space-y-5">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 70}>
            <ProjectCard project={project} showPeriod />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
