import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Code2 } from 'lucide-react';
import Button from '../../components/common/Button';
import TextReveal from '../../components/animations/TextReveal';
import { personalData } from '../../data/personalData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#08080D]"
    >
      {/* Ambient Background Radial Glows & Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      
      {/* Main Violet Glow Orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[400px] sm:h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" />

      <div className="relative max-w-4xl mx-auto w-full my-auto flex flex-col items-center text-center z-10">
        
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10101A]/90 border border-[#8B5CF6]/30 text-xs font-semibold tracking-wider text-[#A78BFA] mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(139,92,246,0.2)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8B5CF6]"></span>
          </span>
          {personalData.status}
        </motion.div>

        {/* Greeting / Pre-heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg sm:text-xl font-medium text-[#A78BFA] mb-3 tracking-wide"
        >
          Hi, I'm
        </motion.p>

        {/* Big Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#F5F3FF] leading-none mb-4"
        >
          <span className="text-gradient block drop-shadow-[0_0_40px_rgba(139,92,246,0.35)]">
            {personalData.name}
          </span>
        </motion.h1>

        {/* Big Role / MERN Stack Developer */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F3FF] tracking-tight mb-6"
        >
          {personalData.title}
        </motion.h2>

        {/* Rotating Role Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-2 text-base sm:text-lg font-semibold text-[#A78BFA] mb-6 h-8"
        >
          <Code2 size={20} className="text-[#8B5CF6] shrink-0" />
          <TextReveal text={personalData.roles[roleIndex]} />
        </motion.div>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-[#9CA3AF] text-base sm:text-xl leading-relaxed max-w-2xl mb-8"
        >
          {personalData.description}
        </motion.p>

        {/* Tech Stack Badges Centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {personalData.techBadges.map((badge) => (
            <span
              key={badge}
              className="px-3.5 py-1.5 rounded-xl bg-[#10101A] border border-[#252535] text-[#F5F3FF] text-xs font-semibold shadow-sm hover:border-[#8B5CF6]/50 transition-colors"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        {/* Action Buttons Centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4 items-center"
        >
          <Button variant="primary" href="#projects" icon={<ArrowRight size={16} />}>
            View My Work
          </Button>
          <Button variant="secondary" href="#contact">
            Contact Me
          </Button>
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="relative z-10 flex flex-col items-center justify-center mt-12 cursor-pointer group"
      >
        <a
          href="#skills"
          className="flex flex-col items-center gap-2 text-xs font-medium tracking-widest text-[#9CA3AF] group-hover:text-[#A78BFA] transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="p-1.5 rounded-full border border-[#252535] bg-[#10101A] group-hover:border-[#8B5CF6]/50 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all"
          >
            <ChevronDown size={14} className="text-[#8B5CF6]" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
