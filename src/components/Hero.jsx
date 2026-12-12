import { motion } from 'framer-motion';
import { FaArrowRight, FaFileAlt, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { resumeUrl } from '../data/config';
import profileImg from '../assets/profile-new.png';

const CORE_STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB'];

const Hero = () => {
  return (
    <section
      id="hero"
      data-purpose="hero-banner"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-28 overflow-x-clip"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 lg:left-1/4 lg:translate-x-0 w-80 h-80 rounded-full bg-cyan-500/[0.06] blur-3xl -z-10"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Right on Desktop, Higher up on Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="order-1 lg:order-2 lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end w-full"
        >
          <div className="w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[330px] mx-auto lg:mx-0 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-white/10 p-3 shadow-xl space-y-3">
            <div className="aspect-square rounded-xl overflow-hidden bg-slate-950 border border-white/10">
              <img
                alt="Md Rahim Miah"
                className="w-full h-full object-cover object-top"
                src={profileImg}
                fetchPriority="high"
                decoding="sync"
                width="330"
                height="330"
              />
            </div>

            <div className="px-1 flex items-center justify-between text-xs font-mono">
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Based in</span>
                <span className="text-slate-300">Dhaka, Bangladesh</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-[10px] uppercase tracking-wider text-slate-500">Focus</span>
                <span className="text-cyan-300">Full-Stack Web</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Left on Desktop, Below Card on Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
          className="order-2 lg:order-1 lg:col-span-7 xl:col-span-8 space-y-5 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-white/10 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span>Open to Junior Full-Stack Roles &amp; Internships</span>
          </div>

          {/* Headline & Subtitle */}
          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-100 leading-[1.08]">
              Md Rahim Miah
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-300 tracking-tight">
              Full-Stack Web Developer building{' '}
              <span className="text-cyan-300">scalable, production-ready</span> web apps.
            </p>
          </div>

          {/* Concise Value Proposition */}
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            I design and engineer end-to-end web applications—combining responsive React &amp;
            Next.js interfaces with role-based REST APIs, relational/NoSQL databases, and secure
            authentication &amp; payment workflows.
          </p>

          {/* Compact Core Stack Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/10 text-[11px] font-mono text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Primary & Secondary Actions */}
          <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <span>View Projects</span>
              <FaArrowRight className="text-xs" />
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-white/15 hover:border-slate-500/60 text-slate-200 text-xs sm:text-sm font-medium transition-colors"
            >
              <FaFileAlt className="text-xs text-slate-400" />
              <span>Resume</span>
            </a>

            {/* Quick Profile Links */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Rahim-Ahmed-10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <FaGithub className="text-sm" />
              </a>
              <a
                href="https://www.linkedin.com/in/rahimahmed01"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 transition-colors"
              >
                <FaLinkedinIn className="text-sm" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;