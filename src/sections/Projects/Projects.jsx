import ProjectCard from './ProjectCard';
import { projectsData } from '../../data/projectsData';
import './projects.css';

export default function Projects({ sectionRef, cinematic = false, style }) {
  return (
    <section id="projects" ref={sectionRef} className={`projects-showcase ${cinematic ? 'projects-flight' : ''}`} style={style} aria-labelledby="projects-title">
      <div className="projects-inner">
        <header className="projects-heading">
          <div>
            <p className="projects-eyebrow"><span />Selected work</p>
            <h2 id="projects-title">Ideas, brought <em>to life.</em></h2>
          </div>
          <p>Full-stack applications.<br />Built for real connections.</p>
        </header>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div className="project-entrance" key={project.id}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
