import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Code2 } from 'lucide-react';
import Button from '../../components/common/Button';
import TextReveal from '../../components/animations/TextReveal';
import { personalData } from '../../data/personalData';
import SkillsScene from '../../components/skills/SkillsScene';
import { skills } from '../../components/skills/skillData';
import ProjectCard from '../Projects/ProjectCard';
import { projectsData } from '../../data/projectsData';

export default function HeroSkillsExperience() {
  const sectionRef = useRef(null);
  const skills3DProgressRef = useRef(0);
  
  const heroContentRef = useRef(null);
  const skillsSceneContainerRef = useRef(null);
  const projectsContainerRef = useRef(null);
  const projectsTrackRef = useRef(null);
  const progressBarRef = useRef(null);
  const projectsHeaderRef = useRef(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  // Rotating role text timer
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Responsive mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Multi-Phase Lenis Scroll Handler
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) return;

      const rawProgress = Math.max(0, Math.min(1, -rect.top / totalScrollableDistance));

      // Phase 1: Hero Text Fade Out (0.00 -> 0.15)
      if (heroContentRef.current) {
        const heroOpacity = Math.max(0, 1 - rawProgress * 6.6);
        heroContentRef.current.style.opacity = heroOpacity;
        heroContentRef.current.style.transform = `scale(${1 - rawProgress * 0.15}) translateY(${-rawProgress * 60}px)`;
        heroContentRef.current.style.pointerEvents = heroOpacity > 0.2 ? 'auto' : 'none';
      }

      // Phase 2: 3D Skills Constellation Emergence (0.12 -> 0.40)
      const skillsProgress = Math.max(0, Math.min(1, (rawProgress - 0.10) / 0.28));
      skills3DProgressRef.current = skillsProgress;

      // Phase 3: Slide Skills Scene LEFT off-screen while Projects Enter from RIGHT (0.40 -> 0.65)
      const transitionProgress = Math.max(0, Math.min(1, (rawProgress - 0.38) / 0.25));

      // 3D Skills Scene slides LEFT off-screen
      if (skillsSceneContainerRef.current) {
        const skillsX = -transitionProgress * 100;
        const skillsOpacity = Math.max(0, 1 - transitionProgress * 1.2);
        skillsSceneContainerRef.current.style.transform = `translateX(${skillsX}vw)`;
        skillsSceneContainerRef.current.style.opacity = skillsOpacity;
      }

      // Phase 4: Horizontal Project Track Translation (0.60 -> 1.00)
      const trackProgress = Math.max(0, Math.min(1, (rawProgress - 0.60) / 0.40));

      if (projectsContainerRef.current && projectsTrackRef.current) {
        // Container enters from right (100vw -> 0vw) during transition phase
        const containerX = (1 - transitionProgress) * 100;
        
        const trackWidth = projectsTrackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        const maxTrackScroll = Math.max(0, trackWidth - viewportWidth + (isMobile ? 40 : 120));
        const trackX = trackProgress * maxTrackScroll;

        projectsContainerRef.current.style.transform = `translateX(${containerX}vw)`;
        projectsTrackRef.current.style.transform = `translateX(${-trackX}px)`;
        projectsContainerRef.current.style.opacity = Math.min(1, transitionProgress * 2.0);
      }

      // Fade in fixed Projects header
      if (projectsHeaderRef.current) {
        projectsHeaderRef.current.style.opacity = Math.min(1, transitionProgress * 2.0);
      }

      // Update bottom progress bar width
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, rawProgress * 100)}%`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    let lenisUnsub;
    if (window.lenis) {
      window.lenis.on('scroll', handleScroll);
      lenisUnsub = () => window.lenis.off('scroll', handleScroll);
    }

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (lenisUnsub) lenisUnsub();
    };
  }, [prefersReducedMotion, isMobile]);

  // Reduced motion accessibility fallback
  if (prefersReducedMotion) {
    return (
      <>
        <section id="home" className="relative min-h-screen flex flex-col justify-center items-center py-28 px-4 bg-[#08080D] text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <span className="px-4 py-2 rounded-full bg-[#10101A] border border-[#8B5CF6]/30 text-xs font-semibold text-[#A78BFA] mb-6">
              {personalData.status}
            </span>
            <p className="text-lg font-medium text-[#A78BFA] mb-2">Hi, I'm</p>
            <h1 className="text-6xl font-black text-gradient mb-4">{personalData.name}</h1>
            <h2 className="text-3xl font-bold text-[#F5F3FF] mb-6">{personalData.title}</h2>
            <p className="text-[#9CA3AF] text-lg max-w-2xl mb-8">{personalData.description}</p>
          </div>
        </section>
        <section id="projects" className="py-20 px-4 bg-[#08080D] border-t border-[#252535]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-[#F5F3FF] text-center mb-8">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectsData.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full bg-[#08080D]"
      style={{ height: '480vh' }}
    >
      {/* Anchor targets for #skills and #projects navigation links */}
      <div id="skills" className="absolute top-[120vh] left-0 w-full pointer-events-none" />
      <div id="projects" className="absolute top-[240vh] left-0 w-full pointer-events-none" />

      {/* Screen Reader Accessible Summary */}
      <div className="sr-only">
        <h1>{personalData.name} - {personalData.title}</h1>
        <p>{personalData.description}</p>
        <h2>Skills</h2>
        <ul>
          {skills.map((s) => (
            <li key={s.id}>{s.name}</li>
          ))}
        </ul>
        <h2>Projects</h2>
        <ul>
          {projectsData.map((p) => (
            <li key={p.id}>{p.title}</li>
          ))}
        </ul>
      </div>

      {/* Viewport Sticky Multi-Phase Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between items-center bg-[#08080D]">
        
        {/* Ambient Grid Pattern & Radial Glow Orbs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[400px] sm:h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#61DAFB]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* 3D R3F Canvas Experience (Slides left as Projects slide right) */}
        <div
          ref={skillsSceneContainerRef}
          className="absolute inset-0 z-0 transition-transform duration-75 ease-out"
        >
          <SkillsScene progressRef={skills3DProgressRef} isMobile={isMobile} />
        </div>

        {/* Initial Hero HTML Overlay (Fades out as scroll starts) */}
        <div
          ref={heroContentRef}
          className="relative z-10 max-w-4xl mx-auto w-full my-auto flex flex-col items-center text-center px-4 pt-28 pb-12 transition-all duration-100"
        >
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

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg sm:text-xl font-medium text-[#A78BFA] mb-3 tracking-wide"
          >
            Hi, I'm
          </motion.p>

          {/* Main Large Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-[#F5F3FF] leading-none mb-4 drop-shadow-[0_0_40px_rgba(139,92,246,0.35)]"
          >
            <span className="text-gradient block">
              {personalData.name}
            </span>
          </motion.h1>

          {/* Subtitle / Role */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F3FF] tracking-tight mb-6"
          >
            {personalData.title}
          </motion.h2>

          {/* Rotating Role Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-2 text-base sm:text-lg font-semibold text-[#A78BFA] mb-6 h-8"
          >
            <Code2 size={20} className="text-[#8B5CF6] shrink-0" />
            <TextReveal text={personalData.roles[roleIndex]} />
          </motion.div>

          {/* Short Bio Description */}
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

        {/* Seamless Rightward Projects Horizontal Container */}
        <div
          ref={projectsContainerRef}
          className="absolute inset-0 z-10 flex flex-col justify-between py-8 sm:py-12 pointer-events-auto transition-transform duration-75 ease-out"
          style={{ transform: 'translateX(100vw)', opacity: 0 }}
        >
          {/* Projects Header Overlay */}
          <div
            ref={projectsHeaderRef}
            className="relative z-20 max-w-6xl mx-auto w-full text-center px-4 shrink-0 transition-opacity duration-200"
            style={{ opacity: 0 }}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-[#10101A]/90 border border-[#8B5CF6]/40 text-xs font-bold text-[#A78BFA] uppercase tracking-wider backdrop-blur-md shadow-md inline-block mb-2">
              FEATURED WORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#F5F3FF] tracking-tight">
              My Projects
            </h2>
            <p className="text-sm sm:text-base text-[#9CA3AF] mt-2 max-w-xl mx-auto">
              Scroll horizontally to explore my featured full-stack applications & details.
            </p>
          </div>

          {/* Horizontal Projects Track */}
          <div className="relative z-10 w-full my-auto overflow-hidden">
            <div
              ref={projectsTrackRef}
              className="flex items-center gap-6 sm:gap-10 px-6 sm:px-16 w-max transition-transform duration-75 ease-out"
              style={{ transform: 'translateX(0px)' }}
            >
              {projectsData.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator & Progress Bar */}
        <div className="relative z-20 w-full pb-6 flex flex-col items-center justify-center pointer-events-none">
          {/* Scroll Down Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex flex-col items-center justify-center cursor-pointer mb-3"
          >
            <a
              href="#skills"
              className="flex flex-col items-center gap-1.5 text-xs font-medium tracking-widest text-[#9CA3AF] hover:text-[#A78BFA] transition-colors pointer-events-auto"
            >
              <span>SCROLL TO EXPLORE</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="p-1 rounded-full border border-[#252535] bg-[#10101A]"
              >
                <ChevronDown size={14} className="text-[#8B5CF6]" />
              </motion.div>
            </a>
          </motion.div>

          {/* Bottom Progress Bar Indicator */}
          <div className="w-48 sm:w-64 h-1 rounded-full bg-[#10101A] border border-[#252535] overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#61DAFB]"
              style={{ width: '0%' }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
