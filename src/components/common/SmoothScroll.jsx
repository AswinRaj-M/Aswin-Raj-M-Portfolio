import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !motionPreference.matches,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    // Global Lenis window instance
    window.lenis = lenis;
    const syncMotion = () => { lenis.options.smoothWheel = !motionPreference.matches; };
    motionPreference.addEventListener('change', syncMotion);

    return () => {
      cancelAnimationFrame(rafId);
      motionPreference.removeEventListener('change', syncMotion);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  return <>{children}</>;
}
