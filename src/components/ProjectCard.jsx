import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaServer } from 'react-icons/fa';
import StackBreakdown from './StackBreakdown';

/**
 * Clean project card displaying problem solved, layered stack, key features, and technical challenge/resolution.
 */
const ProjectCard = ({ project, index = 0, onSelect, showRepoLinks = false }) => {
  const isFullStack = project.category === 'Full-Stack' || Boolean(project.githubServer);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group flex flex-col justify-between h-full bg-slate-950/85 border border-white/10 hover:border-cyan-400/40 rounded-2xl p-5 sm:p-6 transition-colors duration-200"
      data-purpose="project-card"
    >
      <div className="space-y-4">
        {/* Clean Screenshot Preview */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="block w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-white/10 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
          aria-label={`Inspect ${project.title} details`}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </button>

        {/* Title & Category */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left cursor-pointer focus:outline-none"
            >
              {project.title}
            </button>
          </h3>

          <span
            className={`shrink-0 text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-md border ${
              isFullStack
                ? 'text-cyan-300 bg-cyan-950/50 border-cyan-500/30'
                : 'text-slate-300 bg-slate-900 border-white/10'
            }`}
          >
            {isFullStack ? 'Full-Stack' : 'Frontend'}
          </span>
        </div>

        {/* Problem Solved */}
        <p className="text-slate-300 text-sm leading-relaxed">
          {project.problem || project.description}
        </p>

        {/* Tech Stack by Layer */}
        <div className="pt-3 border-t border-white/10">
          <StackBreakdown
            stackLayers={project.stackLayers}
            fallbackStack={project.techStack}
            compact
          />
        </div>

        {/* Key Features */}
        {Array.isArray(project.features) && project.features.length > 0 && (
          <div className="pt-3 border-t border-white/10 space-y-1.5">
            <h4 className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Key Features
            </h4>
            <ul className="space-y-1 text-xs text-slate-300 leading-relaxed">
              {project.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5 select-none">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technical Challenge & Resolution */}
        {(project.challenges || project.resolution) && (
          <div className="pt-3 border-t border-white/10">
            <div className="border-l-2 border-cyan-500/50 pl-3 space-y-1.5 text-xs leading-relaxed">
              {project.challenges && (
                <p className="text-slate-400">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-200 mr-1.5">
                    Challenge:
                  </span>
                  {project.challenges}
                </p>
              )}
              {project.resolution && (
                <p className="text-slate-300">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 mr-1.5">
                    Resolution:
                  </span>
                  {project.resolution}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center gap-2 pt-4 mt-5 border-t border-white/10">
        {project.livelink && (
          <a
            href={project.livelink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-semibold transition-colors"
          >
            <FaExternalLinkAlt className="text-[10px]" />
            <span>Live Demo</span>
          </a>
        )}

        {showRepoLinks && project.githubClient && (
          <a
            href={project.githubClient}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 text-xs font-medium transition-colors"
            title="Client Source Code"
          >
            <FaGithub className="text-xs" />
            <span>Client</span>
          </a>
        )}

        {showRepoLinks && project.githubServer && (
          <a
            href={project.githubServer}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-200 text-xs font-medium transition-colors"
            title="Server Source Code"
          >
            <FaServer className="text-xs text-slate-400" />
            <span>Server</span>
          </a>
        )}

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="ml-auto inline-flex items-center justify-center py-2 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 text-xs font-medium transition-colors cursor-pointer"
        >
          Full Details →
        </button>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
