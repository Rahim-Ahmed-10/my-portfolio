import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
  FaServer,
  FaShieldAlt,
  FaGoogle,
  FaStripe,
  FaCubes,
  FaCode,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiReactrouter,
  SiRadixui,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiJsonwebtokens,
  SiFramer,
  SiGreensock,
  SiVercel,
} from 'react-icons/si';

const SKILLS_DATA = [
  // Frontend
  { name: 'HTML5', desc: 'Semantic markup & accessible web standards', icon: <FaHtml5 className="text-[#E34F26]" />, category: 'Frontend' },
  { name: 'CSS3', desc: 'Responsive layouts & modern grid/flexbox', icon: <FaCss3Alt className="text-[#1572B6]" />, category: 'Frontend' },
  { name: 'JavaScript', desc: 'ES6+, async flows & modular architecture', icon: <SiJavascript className="text-[#F7DF1E]" />, category: 'Frontend' },
  { name: 'TypeScript', desc: 'Type-safe interfaces & scalable codebases', icon: <SiTypescript className="text-[#3178C6]" />, category: 'Frontend' },
  { name: 'React 19', desc: 'Component architecture & state management', icon: <FaReact className="text-[#61DAFB]" />, category: 'Frontend' },
  { name: 'Next.js', desc: 'App Router, SSR & full-stack optimization', icon: <SiNextdotjs className="text-slate-100" />, category: 'Frontend' },
  { name: 'React Router', desc: 'Client-side routing & protected navigation', icon: <SiReactrouter className="text-[#CA4245]" />, category: 'Frontend' },
  { name: 'Tailwind CSS', desc: 'Utility-first responsive UI styling', icon: <SiTailwindcss className="text-[#06B6D4]" />, category: 'Frontend' },
  { name: 'HeroUI', desc: 'Modern accessible React UI components', icon: <FaCode className="text-cyan-300" />, category: 'Frontend' },
  { name: 'Radix UI', desc: 'Unstyled, accessible UI primitives', icon: <SiRadixui className="text-slate-100" />, category: 'Frontend' },
  { name: 'Framer Motion', desc: 'Declarative UI transitions & gestures', icon: <SiFramer className="text-slate-100" />, category: 'Frontend' },
  { name: 'GSAP', desc: 'Timeline-driven web animations', icon: <SiGreensock className="text-[#88CE02]" />, category: 'Frontend' },
  { name: 'Lenis', desc: 'Smooth scroll behavior across viewports', icon: <FaCode className="text-sky-300" />, category: 'Frontend' },
  { name: 'Matter.js', desc: '2D rigid-body physics interactions', icon: <FaCubes className="text-cyan-400" />, category: 'Frontend' },

  // Backend & Databases
  { name: 'Node.js', desc: 'Event-driven server runtime environment', icon: <FaNodeJs className="text-[#339933]" />, category: 'Backend & Databases' },
  { name: 'Express.js', desc: 'RESTful routing & middleware pipelines', icon: <SiExpress className="text-slate-100" />, category: 'Backend & Databases' },
  { name: 'REST APIs', desc: 'Structured endpoints, validation & error handling', icon: <FaServer className="text-cyan-400" />, category: 'Backend & Databases' },
  { name: 'MongoDB', desc: 'Document modeling & aggregation pipelines', icon: <SiMongodb className="text-[#47A248]" />, category: 'Backend & Databases' },
  { name: 'PostgreSQL', desc: 'Relational schemas & structured SQL queries', icon: <SiPostgresql className="text-[#4169E1]" />, category: 'Backend & Databases' },
  { name: 'Prisma ORM', desc: 'Type-safe database migrations & queries', icon: <SiPrisma className="text-slate-100" />, category: 'Backend & Databases' },

  // Auth, Payments & Tools
  { name: 'Better-Auth', desc: 'Session management & role-based access', icon: <FaShieldAlt className="text-cyan-400" />, category: 'Auth & DevOps' },
  { name: 'JWT', desc: 'Stateless token authentication & guards', icon: <SiJsonwebtokens className="text-amber-300" />, category: 'Auth & DevOps' },
  { name: 'Google Auth', desc: 'OAuth 2.0 social sign-in integration', icon: <FaGoogle className="text-[#4285F4]" />, category: 'Auth & DevOps' },
  { name: 'Stripe', desc: 'Checkout sessions & webhook payment flows', icon: <FaStripe className="text-[#008CDD]" />, category: 'Auth & DevOps' },
  { name: 'Git', desc: 'Branching, rebasing & version control', icon: <FaGitAlt className="text-[#F05032]" />, category: 'Auth & DevOps' },
  { name: 'GitHub', desc: 'Repositories, pull requests & collaboration', icon: <FaGithub className="text-slate-100" />, category: 'Auth & DevOps' },
  { name: 'Vercel', desc: 'CI/CD previews & serverless deployment', icon: <SiVercel className="text-slate-100" />, category: 'Auth & DevOps' },
];

const TABS = ['All', 'Frontend', 'Backend & Databases', 'Auth & DevOps'];

const SkillCard = ({ skill }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.96 }}
    transition={{ duration: 0.22 }}
    className="group flex items-start gap-3.5 rounded-xl bg-slate-950/85 border border-white/10 hover:border-cyan-400/35 p-4 transition-colors duration-200"
  >
    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-xl shrink-0 group-hover:border-white/20 transition-colors">
      {skill.icon}
    </div>

    <div className="min-w-0 space-y-1">
      <h3 className="text-sm font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
        {skill.name}
      </h3>
      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
        {skill.desc}
      </p>
    </div>
  </motion.div>
);

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');
  const tags = SKILLS_DATA.map((s) => s.name);

  const filteredSkills =
    activeTab === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeTab);

  return (
    <section
      id="stack"
      data-purpose="skills-grid"
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-28"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div className="space-y-2.5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Tech Stack &amp; Tools
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Technical Stack
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Technologies I use to design responsive interfaces, build secure APIs, model databases, and deploy production applications.
          </p>
        </div>
        <div className="h-px flex-1 bg-white/10 hidden md:block mb-3 ml-8" />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-cyan-300'
                  : 'text-slate-400 hover:text-slate-100 bg-slate-900/70 border border-white/10'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeSkillsTab"
                  className="absolute inset-0 rounded-full bg-cyan-500/15 border border-cyan-400/40"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Compact Horizontal Skill Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Skills;