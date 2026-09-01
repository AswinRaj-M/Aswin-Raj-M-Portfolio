import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../../components/common/Icons';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <div
      className="group relative w-[85vw] sm:w-[480px] md:w-[540px] shrink-0 bg-[#12121B]/95 rounded-3xl border border-[#252535] hover:border-[#8B5CF6]/60 transition-all duration-300 overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(139,92,246,0.25)] flex flex-col justify-between select-none"
    >
      {/* Project Image Preview Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08080D]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121B] via-transparent to-transparent opacity-90" />
        
        {/* Project Number Indicator */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#08080D]/80 border border-[#252535] text-xs font-bold text-[#A78BFA] backdrop-blur-md">
          0{index + 1}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
        <div>
          {/* Header & Live Icon */}
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors leading-tight">
              {project.title}
            </h3>
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#10101A] border border-[#252535] text-[#9CA3AF] group-hover:text-[#F5F3FF] group-hover:border-[#8B5CF6]/50 transition-all shrink-0 ml-2"
              aria-label="View live demo"
            >
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Description */}
          <p className="text-[#9CA3AF] text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
            {project.description}
          </p>
        </div>

        <div>
          {/* Technology Stack Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-[#08080D] border border-[#252535] text-[#A78BFA] text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-[#252535]">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#08080D] border border-[#252535] text-xs font-semibold text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
            >
              <GithubIcon size={15} />
              <span>Source Code</span>
            </a>
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-xs font-semibold text-[#F5F3FF] hover:bg-[#8B5CF6] transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)]"
            >
              <ExternalLink size={15} />
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
