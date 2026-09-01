import React from 'react';
import { ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '../../components/common/Icons';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <div
      className="group relative w-[75vw] sm:w-[350px] md:w-[390px] shrink-0 bg-[#12121B]/95 rounded-2xl border border-[#252535] hover:border-[#8B5CF6]/70 transition-all duration-300 overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] flex flex-col justify-between select-none"
    >
      {/* Project Image Preview Container */}
      <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#08080D]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121B] via-[#12121B]/20 to-transparent" />
        
        {/* Project Number & Category Badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#08080D]/90 border border-[#8B5CF6]/40 text-[10px] font-bold text-[#A78BFA] backdrop-blur-md shadow-md">
          <span>0{index + 1}</span>
          <span className="text-[#252535]">|</span>
          <span className="uppercase text-[8.5px] tracking-wider">{project.category}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* Header & Live Icon */}
          <div className="flex items-start justify-between mb-1.5">
            <h3 className="text-base sm:text-lg font-extrabold text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors leading-snug">
              {project.title}
            </h3>
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full bg-[#10101A] border border-[#252535] text-[#9CA3AF] group-hover:text-[#F5F3FF] group-hover:border-[#8B5CF6]/50 transition-all shrink-0 ml-1.5"
              aria-label="View live demo"
            >
              <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Description */}
          <p className="text-[#9CA3AF] text-[11px] leading-relaxed mb-2.5 line-clamp-2">
            {project.description}
          </p>

          {/* Feature Highlights Bullet Points */}
          {project.highlights && (
            <div className="space-y-1 mb-3">
              {project.highlights.slice(0, 2).map((highlight, hIdx) => (
                <div key={hIdx} className="flex items-center gap-1.5 text-[10px] text-[#F5F3FF]/90 font-medium">
                  <CheckCircle2 size={11} className="text-[#8B5CF6] shrink-0" />
                  <span className="truncate">{highlight}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {/* Technology Stack Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md bg-[#08080D] border border-[#252535] text-[#A78BFA] text-[9.5px] font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2.5 border-t border-[#252535]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg bg-[#08080D] border border-[#252535] text-[10px] font-semibold text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            >
              <GithubIcon size={13} />
              <span>Source</span>
            </a>
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[10px] font-semibold text-[#F5F3FF] hover:bg-[#8B5CF6] transition-all shadow-[0_0_10px_rgba(139,92,246,0.2)]"
            >
              <ExternalLink size={13} />
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
