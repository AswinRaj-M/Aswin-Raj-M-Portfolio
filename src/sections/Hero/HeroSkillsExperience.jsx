import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Code2 } from 'lucide-react';
import Button from '../../components/common/Button';
import TextReveal from '../../components/animations/TextReveal';
import { personalData } from '../../data/personalData';
import Architecture from '../../components/skills/Architecture';
import { phase } from '../../components/skills/architectureData';
import Hero from './Hero';
import Projects from '../Projects/Projects';

const compactQuery = '(max-width: 930px), (max-height: 560px), (prefers-reduced-motion: reduce)';
const architectureDistance = 435;
const transitionStart = architectureDistance * .9;
const transitionDistance = 135;
const projectsOffset = transitionStart + transitionDistance;

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const sync = () => setMatches(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [query]);
  return matches;
}

export default function HeroSkillsExperience() {
  const sectionRef = useRef(null);
  const skills3DProgressRef = useRef(0);
  
  const heroContentRef = useRef(null);
  const transitionRef = useRef(0);
  const skillsPaneRef = useRef(null);
  const projectsPaneRef = useRef(null);
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollHintRef = useRef(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const compact = useMediaQuery(compactQuery);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [verticalTransition, setVerticalTransition] = useState(false);
  const [sceneRequested, setSceneRequested] = useState(false);

  useEffect(() => {
    // The browser can resolve a deep link before React has mounted the scroll track.
    if (!['#skills', '#projects'].includes(location.hash)) return;
    const frame = requestAnimationFrame(() => {
      const anchor = document.getElementById(location.hash.slice(1));
      if (anchor && window.scrollY === 0) {
        if (window.lenis) window.lenis.scrollTo(anchor, { immediate: true, force: true });
        else anchor.scrollIntoView();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Rotating role text timer
  useEffect(() => {
    if (compact) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [compact]);

  useEffect(() => {
    if (compact) return;
    const section = sectionRef.current;
    const hero = heroContentRef.current;
    const skills = skillsPaneRef.current;
    const projects = projectsPaneRef.current;
    const header = projects.querySelector('.projects-heading');
    const cards = [...projects.querySelectorAll('.project-entrance')];
    const hint = scrollHintRef.current;
    let requested = false;
    let width, height, previousY;
    function sync() {
      const y = Math.max(0, -section.getBoundingClientRect().top);
      if (y === previousY) return;
      previousY = y;
      const journey = Math.max(0, Math.min(1, (y / height * 100 - transitionStart) / transitionDistance));
      const travel = phase(journey, 0, 1);
      const p = y < transitionStart * height / 100
        ? y / (architectureDistance * height / 100)
        : .9 + .1 * journey;
      skills3DProgressRef.current = Math.min(1, p);
      transitionRef.current = travel;
      if (p > .006 && p < 1 && !requested) {
        requested = true;
        setSceneRequested(true);
      }

      const heroFade = 1 - phase(p, 0, .15);
      hero.style.opacity = heroFade;
      hero.style.transform = `translateY(${-20*(1-heroFade)}px) scale(${.98+.02*heroFade})`;
      hero.inert = heroFade < .2;
      hero.style.pointerEvents = hero.inert ? 'none' : 'auto';
      hint.style.opacity = heroFade;
      hint.inert = hero.inert;

      skills.style.opacity = phase(p,.025,.155) * (1 - phase(journey,.24,.86));
      skills.inert = p < .14 || journey > .12;
      skills.style.transform = verticalTransition ? `translateY(${-travel*height*.18}px)`
        : `perspective(1400px) translate3d(${-width*.15*travel}px,${-height*.18*travel*travel}px,${-220*travel}px)`;
      skills.style.setProperty('--logo-visibility', phase(p,.55,.735));
      skills.style.setProperty('--tools-visibility', phase(p,.6,.75));
      for (let i = 0; i < 4; i++) {
        const start = .15 + (3-i)*.027;
        skills.style.setProperty('--layer-' + i, phase(p,start,start+.11));
      }

      // Compensate the section's natural top only during the flight. At touchdown
      // its transform becomes identity, so document scrolling continues seamlessly.
      const naturalTop = projectsOffset * height / 100 - y;
      const remaining = 1 - travel;
      const x = verticalTransition ? 0 : width * (.54*remaining*remaining + .08*Math.sin(Math.PI*travel));
      const visualY = height * .66 * remaining;
      const offsetY = journey < 1 ? visualY - naturalTop : 0;
      projects.style.visibility = journey === 0 ? 'hidden' : 'visible';
      projects.style.opacity = phase(journey,.08,.49);
      projects.style.transform = verticalTransition ? `translateY(${offsetY}px)`
        : `perspective(1400px) translate3d(${x}px,${offsetY}px,${-460*remaining}px) rotateX(${5*remaining}deg) rotateY(${-7*remaining}deg)`;
      projects.inert = journey < .8;
      const heading = phase(journey,.15,.66);
      header.style.opacity = heading;
      header.style.transform = `translate3d(${(1-heading)*40}px,${(1-heading)*45}px,0)`;
      cards.forEach((card, i) => {
        const reveal = phase(journey,.26+Math.min(i,3)*.09,.83+Math.min(i,3)*.05);
        const rest = 1 - reveal;
        card.style.opacity = reveal;
        card.style.transform = verticalTransition ? `translateY(${rest*40}px)`
          : `perspective(1100px) translate3d(${rest*90}px,${rest*100}px,${-rest*150}px) rotateX(${rest*6}deg) rotateY(${-rest*5}deg)`;
      });
      stageRef.current.style.visibility = journey === 1 ? 'hidden' : 'visible';
      progressBarRef.current.style.width = `${Math.min(1,y/(projectsOffset*height/100))*100}%`;
      progressBarRef.current.parentElement.style.opacity = 1-phase(journey,0,.2);
    }
    function measure() {
      previousY = undefined;
      width = section.clientWidth;
      height = window.innerHeight;
      sync();
    }
    measure();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', measure);
    };
  }, [compact, verticalTransition]);

  if (compact) {
    return (
      <>
        {reducedMotion ? (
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
        ) : <Hero />}
        <section id="skills" aria-label="Skills"><Architecture staticView /></section>
        <Projects />
      </>
    );
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-project-journey relative w-full bg-[#08080D]"
    >
      <div data-nav-start="skills" style={{ top: `${architectureDistance*.15}vh` }} className="absolute left-0" />
      <div id="skills" style={{ top: `${architectureDistance*.81}vh` }} className="absolute left-0" />
      <div data-nav-start="projects" style={{ top: `${transitionStart + transitionDistance*.65}vh` }} className="absolute left-0" />

      {/* Viewport Sticky Multi-Phase Container */}
      <div ref={stageRef} className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between items-center bg-[#08080D]">
        
        {/* Ambient Grid Pattern & Radial Glow Orbs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[400px] sm:h-[550px] bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#61DAFB]/10 rounded-full blur-[140px] pointer-events-none" />

        <div
          ref={skillsPaneRef}
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: 0, willChange: 'transform, opacity' }}
        >
          <Architecture progressRef={skills3DProgressRef} transitionRef={transitionRef}
            active={sceneRequested} onUnavailable={() => setVerticalTransition(true)} />
        </div>

        {/* Initial Hero HTML Overlay (Fades out as scroll starts) */}
        <div
          ref={heroContentRef}
          className="relative z-10 max-w-4xl mx-auto w-full my-auto flex flex-col items-center text-center px-4 pt-28 pb-12 pointer-events-none"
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

        {/* Bottom Scroll Indicator & Progress Bar */}
        <div className="relative z-20 w-full pb-6 flex flex-col items-center justify-center pointer-events-none">
          <div ref={scrollHintRef}>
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

          </div>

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
      <Projects sectionRef={projectsPaneRef} cinematic
        style={{ marginTop: `${projectsOffset - 100}vh` }} />
    </section>
  );
}
