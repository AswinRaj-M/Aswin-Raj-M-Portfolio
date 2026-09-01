import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Code2 } from 'lucide-react';
import Button from '../../components/common/Button';
import TextReveal from '../../components/animations/TextReveal';
import { personalData } from '../../data/personalData';
import SkillsScene from '../../components/skills/SkillsScene';
import { skills } from '../../components/skills/skillData';
import { projectsData } from '../../data/projectsData';
import ProjectCard from '../Projects/ProjectCard';
import SectionTitle from '../../components/common/SectionTitle';

export default function HeroSkillsExperience() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  
  const heroContentRef = useRef(null);
  const skillsCanvasWrapperRef = useRef(null);
  const projectsWrapperRef = useRef(null);
  const projectsTrackRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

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

  // Calculate smooth scroll progress (0 -> 1) bound to Lenis inertia
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollableDistance));
      progressRef.current = progress;

      // --- PHASE 1: Hero HTML Content Fade (0.0 -> 0.22) ---
      if (heroContentRef.current) {
        const heroOpacity = Math.max(0, 1 - progress * 4.5);
        heroContentRef.current.style.opacity = heroOpacity;
        heroContentRef.current.style.transform = `scale(${1 - progress * 0.15}) translateY(${-progress * 60}px)`;
        heroContentRef.current.style.pointerEvents = heroOpacity > 0.2 ? 'auto' : 'none';
      }

      // --- PHASE 2: 3D Skills Fade out as Projects enter (0.42 -> 0.60) ---
      if (skillsCanvasWrapperRef.current) {
        if (progress > 0.42) {
          const skillsFade = Math.max(0, 1 - (progress - 0.42) * 4.0);
          skillsCanvasWrapperRef.current.style.opacity = skillsFade;
          skillsCanvasWrapperRef.current.style.pointerEvents = skillsFade > 0.2 ? 'auto' : 'none';
        } else {
          skillsCanvasWrapperRef.current.style.opacity = 1;
          skillsCanvasWrapperRef.current.style.pointerEvents = 'auto';
        }
      }

      // --- PHASE 3: Horizontal Projects Pan (0.42 -> 1.0) ---
      if (projectsWrapperRef.current && projectsTrackRef.current) {
        if (progress >= 0.38) {
          const projectsOpacity = Math.min(1, (progress - 0.38) * 5.0);
          projectsWrapperRef.current.style.opacity = projectsOpacity;
          projectsWrapperRef.current.style.pointerEvents = projectsOpacity > 0.3 ? 'auto' : 'none';

          // Progress normalized within projects phase (0.42 -> 1.0)
          const projectsProgress = Math.max(0, Math.min(1, (progress - 0.42) / 0.58));
          const trackWidth = projectsTrackRef.current.scrollWidth;
          const viewportWidth = window.innerWidth;
          const maxTranslateX = Math.max(0, trackWidth - viewportWidth + 80);

          projectsTrackRef.current.style.transform = `translateX(${-projectsProgress * maxTranslateX}px)`;

          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${Math.min(100, projectsProgress * 100)}%`;
          }
        } else {
          projectsWrapperRef.current.style.opacity = 0;
          projectsWrapperRef.current.style.pointerEvents = 'none';
        }
      }

      // Update indicator arrow
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = Math.max(0, 1 - progress * 3.0);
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
  }, [prefersReducedMotion]);

  // Reduced motion accessibility fallback view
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
        <section id="skills" className="py-20 px-4 bg-[#08080D] border-t border-[#252535]">
          <div className="max-w-5xl mx-auto">
            <SectionTitle badge="TECH STACK" title="Skills & Technologies" subtitle="Tools and frameworks I use." />
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-8">
              {skills.map((s) => (
                <div key={s.id} className="p-4 rounded-xl bg-[#12121B] border border-[#252535] text-center">
                  <h4 className="font-bold text-[#F5F3FF]">{s.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="projects" className="py-20 px-4 bg-[#08080D] border-t border-[#252535]">
          <div className="max-w-6xl mx-auto">
            <SectionTitle badge="FEATURED WORK" title="My Projects" subtitle="Explore my full-stack projects." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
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
      style={{ height: '520vh' }}
    >
      {/* Anchor targets for #skills and #projects navigation links */}
      <div id="skills" className="absolute top-[100vh] left-0 w-full pointer-events-none" />
      <div id="projects" className="absolute top-[260vh] left-0 w-full pointer-events-none" />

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
            <li key={p.id}>{p.title} - {p.description}</li>
          ))}
        </ul>
      </div>

      {/* Viewport Sticky Animation Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between items-center bg-[#08080D]">
        
        {/* Ambient Grid Pattern & Radial Violet Orbs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[400px] sm:h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" />

        {/* 3D R3F Canvas Experience (Skills Emergence) */}
        <div ref={skillsCanvasWrapperRef} className="absolute inset-0 z-0 transition-opacity duration-300">
          <SkillsScene progressRef={progressRef} isMobile={isMobile} />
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

        {/* Phase 2: Horizontal Projects Experience Overlay (Enters from Right ->) */}
        <div
          ref={projectsWrapperRef}
          className="absolute inset-0 z-20 flex flex-col justify-between py-8 sm:py-12 bg-[#08080D]/90 backdrop-blur-md transition-opacity duration-300 pointer-events-none"
          style={{ opacity: 0 }}
        >
          {/* Ambient Glows */}
          <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#61DAFB]/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Fixed Top Projects Section Header */}
          <div className="relative z-20 max-w-6xl mx-auto w-full text-center px-4 shrink-0 pt-16 sm:pt-12">
            <SectionTitle
              badge="FEATURED WORK"
              title="My Projects"
              subtitle="Scroll to explore my featured full-stack applications & interactive projects."
            />
          </div>

          {/* Horizontal Track of Project Cards */}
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

          {/* Bottom Progress Bar Indicator */}
          <div className="relative z-20 w-full flex flex-col items-center justify-center shrink-0 pb-4">
            <div className="flex items-center gap-3 text-xs font-semibold text-[#9CA3AF] mb-2">
              <span>01</span>
              <div className="w-40 sm:w-64 h-1 rounded-full bg-[#10101A] border border-[#252535] overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#61DAFB]"
                  style={{ width: '0%' }}
                />
              </div>
              <span>04</span>
            </div>
            <span className="text-[10px] tracking-widest text-[#A78BFA] uppercase font-semibold">
              SCROLL RIGHT FOR PROJECTS →
            </span>
          </div>
        </div>

        {/* Bottom Scroll Indicator Arrow */}
        <div
          ref={scrollIndicatorRef}
          className="relative z-10 w-full pb-6 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-200"
        >
          <div className="flex flex-col items-center justify-center cursor-pointer">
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
          </div>
        </div>

      </div>
    </section>
  );
}
