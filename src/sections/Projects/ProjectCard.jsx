import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Code2, LockKeyhole } from 'lucide-react';
import { GithubIcon } from '../../components/common/Icons';
import { logoFor } from '../../components/skills/architectureData';

export default function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);
  useEffect(() => {
    const card = cardRef.current;
    const preference = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0, previous = 0;
    const target = { x: 0, y: 0, light: 0 };
    const current = { ...target };
    function animate(now) {
      const dt = previous ? Math.min((now - previous) / 1000, .05) : 1 / 60;
      previous = now;
      const blend = 1 - Math.exp(-13 * dt);
      let moving = false;
      for (const key of Object.keys(target)) {
        current[key] += (target[key] - current[key]) * blend;
        moving ||= Math.abs(current[key] - target[key]) > .001;
      }
      card.style.setProperty('--tilt-x', `${current.x}deg`);
      card.style.setProperty('--tilt-y', `${current.y}deg`);
      card.style.setProperty('--spot-opacity', current.light);
      frame = moving ? requestAnimationFrame(animate) : 0;
      if (!moving) previous = 0;
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(animate);
    }
    function move(event) {
      if (!preference.matches || event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      target.x = (y - .5) * -4;
      target.y = (x - .5) * 5;
      target.light = 1;
      card.style.setProperty('--spot-x', `${x * 100}%`);
      card.style.setProperty('--spot-y', `${y * 100}%`);
      wake();
    }
    function reset() {
      target.x = 0;
      target.y = 0;
      target.light = 0;
      wake();
    }
    function preferenceChanged() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      Object.assign(target, { x: 0, y: 0, light: 0 });
      Object.assign(current, target);
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
      card.style.removeProperty('--spot-opacity');
    }
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    preference.addEventListener('change', preferenceChanged);
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', reset);
      card.removeEventListener('pointercancel', reset);
      preference.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return (
    <article ref={cardRef} className="project-card" aria-labelledby={`title-${project.id}`}>
      <div className="project-preview">
        <div className="project-browser">
          <div className="project-browser-bar" aria-hidden="true">
            <span className="browser-controls"><i /><i /><i /></span>
            <span className="browser-location"><LockKeyhole size={9} />{project.previewLabel}</span>
            <Code2 size={12} />
          </div>
          <div className="project-screen">
            <img src={project.image} alt={project.imageAlt} width="2160" height="1440" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
      <div className="project-details">
        <div className="project-meta">
          <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
          <span>{project.category}</span>
        </div>
        <h3 id={`title-${project.id}`}>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-highlights">
          {project.highlights?.map(text => <li key={text}><Check size={13} aria-hidden="true" /><span>{text}</span></li>)}
        </ul>
        <ul className="project-technologies" aria-label="Technologies used">
          {project.techStack.map(tech => {
            const name = ({ Express: 'Express.js', 'Socket.io': 'Socket.IO' })[tech] || tech;
            return <li key={tech}>
              <img src={logoFor(name)} alt="" width="14" height="14" className={['Express.js', 'Socket.IO'].includes(name) ? 'project-icon-mono' : ''} />
              {tech}
            </li>;
          })}
        </ul>
        <div className="project-actions">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-source" aria-label={`View ${project.title} source on GitHub`}>
            <GithubIcon size={16} /><span>Source code</span><ArrowUpRight size={15} />
          </a>
          {project.liveDemo ? (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="project-live" aria-label={project.liveDemoLabel || `Open ${project.title} live demo`}>
              <span>{project.liveDemoLabel || 'Live demo'}</span><ArrowUpRight size={17} />
            </a>
          ) : <span className="project-coming">Hosting soon</span>}
        </div>
      </div>
    </article>
  );
}
