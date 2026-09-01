import React, { useState, useEffect, useRef } from 'react';
import SkillsScene from './SkillsScene';
import { skills } from './skillData';
import SectionTitle from '../common/SectionTitle';

export default function Skills3DSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const progressBarRef = useRef(null);
  const topBadgeRef = useRef(null);

  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion] = useState(() => 
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  // Detect mobile viewport
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Calculate scroll progress (0 -> 1) without forcing React state re-renders
  useEffect(() => {
    if (prefersReducedMotion) return;

    let animFrameId;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / totalScrollableDistance));
      targetProgressRef.current = progress;
    };

    // Smooth RAF loop updating ref & lightweight DOM elements directly
    const updateLoop = () => {
      const target = targetProgressRef.current;
      progressRef.current += (target - progressRef.current) * 0.14;

      const curr = progressRef.current;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, curr * 100)}%`;
      }

      if (topBadgeRef.current) {
        topBadgeRef.current.style.opacity = Math.max(0, 1 - curr * 2.5);
      }

      animFrameId = requestAnimationFrame(updateLoop);
    };

    // Sync with window scroll and Lenis scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    if (window.lenis) {
      window.lenis.on('scroll', handleScroll);
    }

    handleScroll(); // Initial position check
    animFrameId = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (window.lenis) {
        window.lenis.off('scroll', handleScroll);
      }
      cancelAnimationFrame(animFrameId);
    };
  }, [prefersReducedMotion]);

  // Accessibility / Static Fallback when reduced motion is enabled
  if (prefersReducedMotion) {
    return (
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#08080D] border-t border-[#252535]">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            badge="TECH STACK"
            title="Aswin Raj's Skills & Technologies"
            subtitle="Explore the technologies and frameworks I use to construct modern web applications."
          />
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-8">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="p-5 rounded-2xl bg-[#12121B] border border-[#252535] flex flex-col items-center text-center gap-3"
              >
                <span className="text-xs font-bold uppercase" style={{ color: skill.color }}>
                  {skill.category}
                </span>
                <h4 className="text-base font-bold text-[#F5F3FF]">{skill.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full bg-[#08080D] border-t border-[#252535]"
      style={{ height: '280vh' }}
    >
      {/* Screen Reader Accessible Content */}
      <div className="sr-only">
        <h2>Aswin Raj Technical Skills</h2>
        <ul>
          {skills.map((s) => (
            <li key={s.id}>{s.name} - {s.category}</li>
          ))}
        </ul>
      </div>

      {/* Sticky Viewport Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center items-center">
        
        {/* Background Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-radial-gradient opacity-30 pointer-events-none" />

        {/* Top Header Badge Overlay */}
        <div
          ref={topBadgeRef}
          className="absolute top-24 left-1/2 -translate-x-1/2 z-20 pointer-events-none transition-opacity duration-150"
          style={{ opacity: 1 }}
        >
          <span className="px-3.5 py-1.5 rounded-full bg-[#10101A]/90 border border-[#8B5CF6]/40 text-xs font-semibold text-[#A78BFA] backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            ⚡ SCROLL TO EXPLORE SKILLS
          </span>
        </div>

        {/* Three.js R3F Animation Scene */}
        <SkillsScene progressRef={progressRef} isMobile={isMobile} />

        {/* Bottom Progress Bar Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-48 sm:w-64 h-1 rounded-full bg-[#10101A] border border-[#252535] overflow-hidden pointer-events-none">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#61DAFB]"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </section>
  );
}
