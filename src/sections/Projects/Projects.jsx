import React, { useState, useEffect, useRef } from 'react';
import SectionTitle from '../../components/common/SectionTitle';
import ProjectCard from './ProjectCard';
import { projectsData } from '../../data/projectsData';

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressRef = useRef(0);

  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (!sectionRef.current || !trackRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) return;

      // Progress 0.0 -> 1.0
      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollableDistance));
      progressRef.current = progress;

      // Max horizontal translation distance
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const maxTranslateX = Math.max(0, trackWidth - viewportWidth + 60);

      // Translate track horizontally along X-axis
      trackRef.current.style.transform = `translateX(${-progress * maxTranslateX}px)`;

      // Update bottom progress bar width
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, progress * 100)}%`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    let lenisUnsub;
    if (window.lenis) {
      window.lenis.on('scroll', handleScroll);
      lenisUnsub = () => window.lenis.off('scroll', handleScroll);
    }

    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (lenisUnsub) lenisUnsub();
    };
  }, [prefersReducedMotion]);

  // Reduced motion static fallback
  if (prefersReducedMotion) {
    return (
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#08080D]">
        <div className="max-w-6xl mx-auto">
          <SectionTitle
            badge="FEATURED WORK"
            title="My Projects"
            subtitle="A selection of recent projects showcasing full-stack web applications and clean code."
          />
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {projectsData.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-[#08080D] border-t border-[#252535]"
      style={{ height: '350vh' }}
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between py-8 sm:py-12 bg-[#08080D]">
        
        {/* Ambient Radial Violet Orbs */}
        <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#61DAFB]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Fixed Top Section Header */}
        <div className="relative z-20 max-w-6xl mx-auto w-full text-center px-4 shrink-0">
          <SectionTitle
            badge="FEATURED WORK"
            title="My Projects"
            subtitle="Scroll to explore my featured full-stack applications & interactive projects."
          />
        </div>

        {/* Horizontal Project Track */}
        <div className="relative z-10 w-full my-auto flex justify-start md:justify-center items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex items-center justify-start md:justify-center gap-4 sm:gap-10 px-6 sm:px-16 w-max transition-transform duration-75 ease-out"
            style={{ transform: 'translateX(0px)' }}
          >
            {projectsData.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        {/* Bottom Horizontal Scroll Progress Bar */}
        <div className="relative z-20 w-full flex flex-col items-center justify-center shrink-0">
          <div className="flex items-center gap-3 text-xs font-semibold text-[#9CA3AF] mb-2">
            <span>01</span>
            <div className="w-40 sm:w-64 h-1 rounded-full bg-[#10101A] border border-[#252535] overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#61DAFB]"
                style={{ width: '0%' }}
              />
            </div>
            <span>0{projectsData.length}</span>
          </div>
          <span className="text-[10px] tracking-widest text-[#A78BFA] uppercase font-semibold">
            HORIZONTAL PROJECT EXPERIENCE
          </span>
        </div>

      </div>
    </section>
  );
}
