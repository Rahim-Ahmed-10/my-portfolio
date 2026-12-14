import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { resumeUrl } from '../data/config';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Stack', id: 'stack' },
  { label: 'Projects', id: 'projects' },
  { label: 'Milestones', id: 'milestones' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 24;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0.15,
      }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const scrollToSection = useCallback((id) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetElement = document.getElementById(id);
    if (targetElement) {
      const headerOffset = 104;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementPosition - headerOffset),
        behavior: 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        setActiveSection(targetId);
        scrollToSection(targetId);
      }, 120);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, location.hash, scrollToSection]);

  const handleSmoothScroll = useCallback(
    (e, id) => {
      e.preventDefault();
      setActiveSection(id);
      setIsMobileMenuOpen(false);

      if (location.pathname !== '/') {
        navigate(id === 'hero' ? '/' : `/#${id}`);
        return;
      }

      scrollToSection(id);
    },
    [location.pathname, navigate, scrollToSection]
  );

  const currentSection = location.pathname === '/projects' ? 'projects' : activeSection;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 xl:px-12 py-3"
    >
      <nav
        aria-label="Primary Navigation"
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 md:px-6 py-2.5 rounded-full transition-colors duration-300 border ${
          scrolled
            ? 'bg-slate-950/90 backdrop-blur-xl border-slate-700/70 shadow-lg'
            : 'bg-slate-950/65 backdrop-blur-md border-white/10'
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => handleSmoothScroll(e, 'hero')}
          className="flex items-center gap-3 group select-none"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 border border-cyan-500/40 font-mono text-sm font-bold text-cyan-300 group-hover:border-cyan-400 transition-colors">
            RM
          </span>

          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors">
              Md Rahim Miah
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              Full-Stack Web Developer
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-900/80 border border-white/10">
          {NAV_ITEMS.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleSmoothScroll(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  isActive ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-cyan-500/15 border border-cyan-400/40"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full border border-white/15 hover:border-slate-400/50 text-xs font-medium text-slate-200 hover:text-white transition-colors"
          >
            Resume
          </a>

          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, 'contact')}
            className="px-4 py-2 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-semibold transition-colors"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-200 hover:text-cyan-300 transition-colors"
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden max-w-7xl mx-auto mt-2.5 rounded-2xl bg-slate-950/95 backdrop-blur-xl border border-white/10 p-4 flex flex-col gap-2 shadow-xl"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleSmoothScroll(e, item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="grid grid-cols-2 gap-2.5 pt-2 mt-1 border-t border-white/10">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2 text-xs font-medium border border-white/15 rounded-xl text-slate-200 hover:bg-white/5 transition-colors"
              >
                Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, 'contact')}
                className="text-center py-2 text-xs font-semibold bg-cyan-400 hover:bg-cyan-300 text-slate-950 rounded-xl transition-colors"
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;