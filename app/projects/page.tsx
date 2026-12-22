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
        subtitle="운영 중인 서비스에서 맡은 화면과 문제 해결 사례입니다."
      />

      <div className="space-y-5">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 70}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
