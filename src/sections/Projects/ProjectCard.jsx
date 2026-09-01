import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../../components/common/Icons';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="group relative bg-[#12121B] rounded-2xl border border-[#252535] hover:border-[#8B5CF6]/50 transition-all duration-300 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.25)] flex flex-col justify-between"
    >
      {/* Project Image Box */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08080D]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121B] via-transparent to-transparent opacity-80" />
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold text-[#F5F3FF] group-hover:text-[#A78BFA] transition-colors flex items-center gap-2">
            {project.title}
          </h3>
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-[#10101A] border border-[#252535] text-[#9CA3AF] group-hover:text-[#F5F3FF] group-hover:border-[#8B5CF6]/50 transition-all"
            aria-label="View live demo"
          >
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Description */}
        <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-[#10101A] border border-[#252535] text-[#A78BFA] text-xs font-medium"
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
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#10101A] border border-[#252535] text-xs font-semibold text-[#F5F3FF] hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/10 transition-all"
          >
            <GithubIcon size={15} />
            <span>Code</span>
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
    </motion.div>
  );
}
