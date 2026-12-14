import { motion } from 'framer-motion';
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaCertificate,
  FaExternalLinkAlt,
  FaAward,
} from 'react-icons/fa';

const EDUCATION_DATA = [
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Tarail Muktijuddhya Govt College — Humanities Group',
    duration: '2023 – 2024',
    status: 'Completed Exams',
    desc: 'Studied Higher Secondary education in the Humanities group while simultaneously building practical full-stack web applications and mastering modern JavaScript ecosystems.',
    icon: FaGraduationCap,
    links: [],
  },
  {
    degree: 'Complete Web Development Course (Batch 13)',
    institution: 'Programming Hero',
    duration: '2025',
    status: 'Certified',
    desc: 'Intensive full-stack development program covering responsive UI engineering with React & Next.js, REST API architecture with Node.js & Express, authentication workflows, and MongoDB/PostgreSQL database modeling.',
    icon: FaCertificate,
    links: [
      {
        label: 'View Certificate',
        url: 'https://drive.google.com/file/d/1nzZmO61RczAdp33XpSPf_gBb8VymoZt0/view?usp=drive_link',
        icon: FaExternalLinkAlt,
      },
      {
        label: 'Letter of Recommendation',
        url: 'https://drive.google.com/file/d/1laPy2BVqrcMw4-VYe6L9wF9YHk5gTE18/view?usp=drive_link',
        icon: FaAward,
      },
    ],
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-28"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
        <div className="space-y-2.5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Academic &amp; Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Education &amp; Training
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Academic foundation paired with hands-on, project-driven training in modern full-stack web engineering.
          </p>
        </div>
        <div className="h-px flex-1 bg-white/10 hidden md:block mb-3 ml-8" />
      </div>

      {/* Clean Timeline List */}
      <div className="relative max-w-4xl mx-auto">
        {/* Subtle vertical connector line on desktop */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-7 top-6 bottom-6 w-px bg-white/10"
        />

        <div className="space-y-6 sm:space-y-8">
          {EDUCATION_DATA.map((edu, index) => {
            const IconComponent = edu.icon;
            return (
              <motion.article
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
                className="relative sm:pl-20"
              >
                {/* Timeline Node Icon */}
                <div className="hidden sm:flex absolute left-0 top-1 w-14 h-14 rounded-2xl bg-slate-900 border border-white/10 items-center justify-center text-xl text-cyan-300 shadow-sm">
                  <IconComponent />
                </div>

                {/* Card Body */}
                <div className="rounded-2xl bg-slate-950/85 border border-white/10 hover:border-cyan-400/35 p-5 sm:p-7 transition-colors duration-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 sm:hidden mb-1">
                        <span className="p-2 rounded-lg bg-slate-900 border border-white/10 text-cyan-300 text-sm">
                          <IconComponent />
                        </span>
                        <span className="text-xs font-mono text-cyan-300">{edu.duration}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-100">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-slate-300">
                        {edu.institution}
                      </p>
                    </div>

                    {/* Meta Badges */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
                        <FaCalendarAlt className="text-[11px] text-slate-400" />
                        <span>{edu.duration}</span>
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          edu.status === 'Certified'
                            ? 'bg-cyan-950/50 border-cyan-500/30 text-cyan-300'
                            : 'bg-slate-900 border-white/10 text-slate-300'
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {edu.desc}
                  </p>

                  {/* Verification Links */}
                  {edu.links.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      {edu.links.map((link) => {
                        const LinkIcon = link.icon;
                        return (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-white/15 hover:border-cyan-400/40 text-xs font-medium text-slate-200 hover:text-cyan-300 transition-colors"
                          >
                            <LinkIcon className="text-xs text-cyan-400" />
                            <span>{link.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
