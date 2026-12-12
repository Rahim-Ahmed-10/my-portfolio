import { motion } from 'framer-motion';
import { FaArrowRight, FaFileAlt } from 'react-icons/fa';
import { resumeUrl } from '../data/config';
import profileImg from '../assets/profile-new.png';

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="pt-4 pb-20 sm:pt-8 sm:pb-24 lg:pt-12 lg:pb-28 px-4 sm:px-6 md:px-10 lg:px-12 max-w-[1440px] mx-auto scroll-mt-32"
      data-purpose="hero-banner"
      id="hero"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Intro & Primary Actions */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6 text-left">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span>Open to Junior Full-Stack Roles &amp; Internships</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-100 leading-[1.08]">
              Md Rahim Miah
            </h1>
            <p className="text-lg sm:text-xl font-medium text-slate-300">
              Full-Stack Developer — React, Next.js, Node.js &amp; MongoDB
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            I build practical, end-to-end web applications—from responsive React and Next.js
            interfaces to role-based REST APIs, MongoDB data models, and Stripe checkout flows.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>View Projects</span>
              <FaArrowRight className="text-xs" />
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/15 hover:border-cyan-400/50 text-slate-200 text-xs sm:text-sm font-medium transition-colors"
            >
              <FaFileAlt className="text-xs text-slate-400" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="px-3 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors"
            >
              Contact me →
            </a>
          </div>
        </div>

        {/* Right: Portrait & Quick Context */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col items-start lg:items-end">
          <div className="w-full max-w-[300px] sm:max-w-[320px] rounded-2xl bg-slate-950/90 border border-white/10 p-3 space-y-3">
            <div className="aspect-square rounded-xl overflow-hidden bg-slate-900 border border-white/10">
              <img
                alt="Md Rahim Miah"
                className="w-full h-full object-cover object-top"
                src={profileImg}
                fetchPriority="high"
                decoding="sync"
                width="320"
                height="320"
              />
            </div>
            <div className="px-1 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Dhaka, Bangladesh</span>
              <span className="text-slate-300">Full-Stack Web</span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
