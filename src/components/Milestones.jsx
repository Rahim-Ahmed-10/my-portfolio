import { motion } from 'framer-motion';

const MILESTONES = [
  {
    index: '01',
    period: '2026',
    role: 'Team Capstone · ByteCode Breakers',
    title: 'EduNexus — School Management System',
    detail:
      'Built a role-based full-stack platform with Next.js, TypeScript, Express.js, PostgreSQL, Prisma ORM, and Better-Auth.',
    highlight: 'Secured 2nd place out of 30+ teams',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
  },
  {
    index: '02',
    period: '2026',
    role: 'Full-Stack Production Builds',
    title: 'Production Web Applications',
    detail:
      'Developed and deployed end-to-end applications across rental fleets, healthcare booking, and event ticketing.',
    highlight: 'React 19 · Next.js · Node · MongoDB · Stripe',
    tags: ['React 19', 'Next.js', 'Node.js', 'MongoDB'],
  },
  {
    index: '03',
    period: '2025 – 2026',
    role: 'Cohort & Delivery · Programming Hero',
    title: 'Complete Web Development & Endgame-13',
    detail:
      'Completed intensive full-stack training and collaborative team sprints focused on REST APIs, clean UI, and Git workflows.',
    highlight: 'Batch 13 & Endgame-13 graduate',
    tags: ['REST APIs', 'Tailwind CSS', 'Git & GitHub'],
  },
];

const Milestones = () => {
  return (
    <motion.section
      id="milestones"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-32"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
        <div className="space-y-2.5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Journey &amp; Highlights
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Selected Milestones
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            A concise editorial timeline of key team builds, full-stack applications, and cohort milestones.
          </p>
        </div>
        <div className="h-px flex-1 bg-white/10 hidden md:block mb-3 ml-8" />
      </div>

      {/* Editorial Timeline Rows */}
      <div className="border-t border-white/10 divide-y divide-white/10">
        {MILESTONES.map((item) => (
          <article
            key={item.index}
            className="group relative py-7 sm:py-9 px-2 sm:px-3 rounded-xl hover:bg-white/[0.015] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors duration-200"
          >
            {/* Left: Index, Period & Role */}
            <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-baseline lg:items-start gap-x-3 gap-y-1.5 font-mono">
              <div className="flex items-center gap-2.5">
                <span className="text-xs tracking-widest text-cyan-400 font-semibold">
                  {item.index}
                </span>
                <span className="text-slate-600">/</span>
                <span className="text-xs text-slate-300">
                  {item.period}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 leading-snug">
                {item.role}
              </span>
            </div>

            {/* Middle: Title, Summary & Outcome */}
            <div className="lg:col-span-5 space-y-2.5">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.detail}
              </p>
              <p className="text-[11px] font-mono text-cyan-300/90 pt-0.5">
                ↳ {item.highlight}
              </p>
            </div>

            {/* Right: Stack Tags */}
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-1.5 pt-0.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-slate-950/90 border border-white/10 group-hover:border-white/15 text-[11px] font-mono text-slate-300 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
};

export default Milestones;
