import { motion } from 'framer-motion';

const FOCUS_AREAS = [
  {
    title: 'Frontend Architecture',
    detail:
      'Building responsive, accessible interfaces with React 19, Next.js, and Tailwind CSS—keeping component state clean and interactions fast.',
  },
  {
    title: 'Backend & Data Modeling',
    detail:
      'Structuring REST APIs in Node.js and Express with MongoDB and PostgreSQL/Prisma persistence, input validation, and reliable multi-role workflows.',
  },
  {
    title: 'Auth & Integrations',
    detail:
      'Implementing session-based authentication, role-based access control (Better-Auth), and payment flows (Stripe) across client and server.',
  },
];

const QUICK_FACTS = [
  {
    label: 'Target Role',
    value: 'Junior Full-Stack / Intern',
  },
  {
    label: 'Training',
    value: 'Programming Hero (Batch 13)',
  },
  {
    label: 'Education',
    value: 'HSC — Humanities',
  },
];

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-28"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
        <div className="space-y-2.5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Background &amp; Practical Focus
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            How I approach full-stack engineering—from clean interface structure to dependable APIs and data flows.
          </p>
        </div>
        <div className="h-px flex-1 bg-white/10 hidden md:block mb-3 ml-8" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Narrative & Quick Facts */}
        <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed">
          <p>
            I started in the Humanities stream while teaching myself how the web works. What pulled
            me into software development was building tools people can open in a browser and use
            right away—from clinic appointment booking to school administration workflows.
          </p>
          <p>
            Through hands-on projects and structured full-stack training, I&apos;ve focused on
            connecting clean UI design with reliable backend logic: modeling database schemas,
            designing Express endpoints, handling multi-role permissions with Better-Auth, and
            integrating Stripe checkout.
          </p>
          <p>
            I&apos;m currently seeking a junior full-stack developer role or internship where I can
            contribute to production features, learn from experienced engineers, and write clear,
            maintainable code.
          </p>

          {/* Compact Quick Facts */}
          <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block">
                  {fact.label}
                </span>
                <span className="text-sm font-semibold text-slate-100 block">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Engineering Capabilities */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-950/85 border border-white/10 p-5 sm:p-7 space-y-5">
          <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            How I Build
          </h3>

          <div className="space-y-4 divide-y divide-white/10">
            {FOCUS_AREAS.map((item, idx) => (
              <div
                key={item.title}
                className={idx > 0 ? 'pt-4 space-y-1.5' : 'space-y-1.5'}
              >
                <h4 className="text-sm font-semibold text-slate-100">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
