import { motion } from 'framer-motion';

const FOCUS_AREAS = [
  {
    title: 'Frontend Architecture',
    detail:
      'Building responsive, accessible interfaces with React 19, Next.js, and Tailwind CSS—keeping component state clean and interactions fast.'
  },
  {
    title: 'Backend & Data Modeling',
    detail:
      'Structuring REST APIs in Node.js and Express with MongoDB persistence, input validation, and conflict checks across multi-role workflows.'
  },
  {
    title: 'Auth & Integrations',
    detail:
      'Implementing session-based authentication, role-based access control (Better-Auth), and payment flows (Stripe) across client and server.'
  }
];

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="pt-24 lg:pt-32 pb-20 px-4 sm:px-6 md:px-10 lg:px-12 max-w-[1440px] mx-auto scroll-mt-32"
      id="about"
    >
      {/* Section Header */}
      <div className="border-b border-white/10 pb-6 mb-10 space-y-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 block">
          About
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
          Background &amp; Practical Focus
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Honest, Concise Narrative */}
        <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-slate-300 leading-relaxed">
          <p>
            I started in the Humanities stream while teaching myself how the web works. What pulled
            me into software development was building tools people can open in a browser and use
            right away—from clinic appointment booking to school administration workflows.
          </p>
          <p>
            Through hands-on projects and structured full-stack training, I&apos;ve focused on
            connecting clean UI design with reliable backend logic: modeling MongoDB data,
            designing Express endpoints, handling multi-role permissions with Better-Auth, and
            integrating Stripe checkout.
          </p>
          <p>
            I&apos;m currently seeking a junior full-stack developer role or internship where I can
            contribute to production features, learn from experienced engineers, and write clear,
            maintainable code.
          </p>

          {/* Compact Quick Facts */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block">
                Target Role
              </span>
              <span className="text-sm font-semibold text-slate-100">
                Junior Full-Stack / Intern
              </span>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block">
                Training
              </span>
              <span className="text-sm font-semibold text-slate-100">
                Programming Hero (Batch 13)
              </span>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block">
                Education
              </span>
              <span className="text-sm font-semibold text-slate-100">
                HSC — Humanities
              </span>
            </div>
          </div>
        </div>

        {/* Right: Scannable Engineering Capabilities */}
        <div className="lg:col-span-5 bg-slate-950/85 border border-white/10 rounded-2xl p-6 space-y-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
            How I Build
          </h3>

          <div className="space-y-4 divide-y divide-white/10">
            {FOCUS_AREAS.map((item, idx) => (
              <div key={item.title} className={idx > 0 ? 'pt-4 space-y-1.5' : 'space-y-1.5'}>
                <h4 className="text-sm font-semibold text-slate-100">{item.title}</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
