import React from 'react';
import { ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../../components/common/Icons';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <div
      className="group relative w-[84vw] max-w-[320px] sm:w-[290px] md:w-[320px] shrink-0 bg-[#12121B]/95 rounded-xl border border-[#252535] hover:border-[#8B5CF6]/70 transition-all duration-300 overflow-hidden shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] flex flex-col justify-between select-none"
    >
      {/* Project Image Preview Container */}
      <div className="relative aspect-[16/7.5] w-full overflow-hidden bg-[#08080D]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121B] via-[#12121B]/20 to-transparent" />
        
        {/* Project Number & Category Badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#08080D]/90 border border-[#8B5CF6]/40 text-[9.5px] font-bold text-[#A78BFA] backdrop-blur-md shadow-md max-w-[85%] overflow-hidden">
          <span className="shrink-0">0{index + 1}</span>
          <span className="text-[#252535] shrink-0">|</span>
          <span className="uppercase text-[8px] tracking-wider truncate">{project.category}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-3 sm:p-3.5 flex flex-col flex-grow justify-between">
        <div>
          {/* Header & Live Icon */}
          <div className="flex items-start justify-between mb-1">
            <h3 className="text-sm sm:text-base font-extrabold text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors leading-snug line-clamp-2">
              {project.title}
            </h3>
            <a
              href={project.liveDemo || project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 rounded-full bg-[#10101A] border border-[#252535] text-[#9CA3AF] group-hover:text-[#F5F3FF] group-hover:border-[#8B5CF6]/50 transition-all shrink-0 ml-1"
              aria-label={project.liveDemo ? "View live demo" : "View source on GitHub"}
            >
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Description */}
          <p className="text-[#9CA3AF] text-[10.5px] leading-relaxed mb-2 line-clamp-2">
            {project.description}
          </p>

          {/* Feature Highlights Bullet Points */}
          {project.highlights && (
            <div className="space-y-0.5 mb-2">
              {project.highlights.slice(0, 2).map((highlight, hIdx) => (
                <div key={hIdx} className="flex items-center gap-1 text-[9.5px] text-[#F5F3FF]/90 font-medium">
                  <CheckCircle2 size={10} className="text-[#8B5CF6] shrink-0" />
                  <span className="truncate">{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {/* Technology Stack Tags */}
          <div className="flex flex-wrap gap-1 mb-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 rounded bg-[#08080D] border border-[#252535] text-[#A78BFA] text-[8.5px] font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 pt-2 border-t border-[#252535]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1 py-1 px-2 rounded-lg bg-[#08080D] border border-[#252535] text-[9.5px] font-semibold text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            >
              <GithubIcon size={12} />
              <span>Source</span>
            </a>
            {project.liveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 py-1 px-2 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[9.5px] font-semibold text-[#F5F3FF] hover:bg-[#8B5CF6] transition-all shadow-[0_0_8px_rgba(139,92,246,0.2)]"
              >
                <ExternalLink size={12} />
                <span>Live Demo</span>
              </a>
            ) : (
              <span className="flex-1 inline-flex items-center justify-center gap-1 py-1 px-2 rounded-lg bg-[#10101A] border border-[#252535] text-[9.5px] font-semibold text-[#9CA3AF] opacity-80 cursor-default">
                <ExternalLink size={12} />
                <span>Hosting Soon</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
