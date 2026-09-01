import SectionTitle from '../../components/common/SectionTitle';
import ProjectCard from './ProjectCard';
import { projectsData } from '../../data/projectsData';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#08080D] relative">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#8B5CF6]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionTitle
          badge="SELECTED WORK"
          title="Things I've built with code."
          subtitle="A selection of recent projects showcasing full-stack web applications, interactive interfaces, and clean code architecture."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
