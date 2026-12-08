import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import useScrollProgress from '../../hooks/useScrollProgress';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const scrollY = useScrollProgress();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isScrolled = scrollY > 20;

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const threshold = 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.querySelector(`[data-nav-start="${sections[i]}"]`) || document.getElementById(sections[i]);
        if (section && section.getBoundingClientRect().top <= threshold) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto rounded-2xl transition-all duration-300 px-6 py-3.5 flex items-center justify-between ${
          isScrolled
            ? 'bg-[#08080D]/85 backdrop-blur-xl border border-[#252535] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-black tracking-tight text-[#F5F3FF] group flex items-center gap-1 select-none"
        >
          <span className="transition-all duration-300 group-hover:text-[#A78BFA] group-hover:drop-shadow-[0_0_12px_rgba(139,92,246,0.6)]">
            ASWIN RAJ M
          </span>
          <span className="text-[#8B5CF6] text-2xl font-bold group-hover:animate-ping">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#10101A]/60 p-1.5 rounded-full border border-[#252535]/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 rounded-full select-none ${
                  isActive ? 'text-[#F5F3FF]' : 'text-[#9CA3AF] hover:text-[#F5F3FF]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.25)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#F5F3FF] bg-[#8B5CF6]/10 border border-[#8B5CF6]/40 hover:bg-[#8B5CF6] transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.2)] hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-[#10101A] border border-[#252535] text-[#9CA3AF] hover:text-[#F5F3FF] transition-colors"
          aria-label="Toggle mobile navigation menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 mx-4 p-4 rounded-2xl bg-[#08080D]/95 backdrop-blur-2xl border border-[#252535] shadow-2xl flex flex-col gap-2"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30'
                      : 'text-[#9CA3AF] hover:text-[#F5F3FF] hover:bg-[#10101A]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-3 rounded-xl bg-[#8B5CF6] text-[#F5F3FF] font-semibold text-sm shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
