import { motion } from 'framer-motion';
import { FaGithub, FaServer } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

/**
 * Balanced project card: keeps a clean reference look while surfacing
 * core problem, tech stack, key highlights, and details trigger.
 */
const ProjectCard = ({ project, index = 0, onSelect, showRepoLinks = false }) => {
  const stackItems =
    Array.isArray(project.techStack) && project.techStack.length > 0
      ? project.techStack
      : project.stackLayers
        ? Object.values(project.stackLayers).flat().filter(Boolean)
        : [];

  const stackText = stackItems.slice(0, 5).join(', ');
  const summaryText = project.problem || project.description || '';
  const highlights = Array.isArray(project.features) ? project.features.slice(0, 2) : [];
  const keyHighlight = project.resolution || project.challenges || '';
  const repoUrl = project.githubClient || project.githubUrl;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex flex-col justify-between h-full rounded-xl bg-slate-950/85 border border-white/10 hover:border-cyan-400/35 p-3.5 sm:p-4 transition-colors duration-200"
      data-purpose="project-card"
    >
      <div className="space-y-3">
        {/* Top Preview Thumbnail */}
        <button
          type="button"
          onClick={() => onSelect?.(project)}
          className="block w-full aspect-[16/9.5] rounded-lg overflow-hidden bg-slate-900 border border-white/10 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          aria-label={`View details for ${project.title}`}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </button>

        {/* Title & Tech Stack Line */}
        <div className="px-0.5 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold tracking-tight text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">
              <button
                type="button"
                onClick={() => onSelect?.(project)}
                className="text-left cursor-pointer focus:outline-none"
              >
                {project.title}
              </button>
            </h3>

            {project.category && (
              <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-white/10">
                {project.category}
              </span>
            )}
          </div>

          {stackText && (
            <p className="text-xs text-cyan-300/80 font-mono line-clamp-1">
              {stackText}
            </p>
          )}
        </div>

        {/* Summary / Problem */}
        {summaryText && (
          <p className="px-0.5 text-xs text-slate-300/90 leading-relaxed line-clamp-2">
            {summaryText}
          </p>
        )}

        {/* Key Highlights (up to 2 concise points) */}
        {highlights.length > 0 && (
          <ul className="px-0.5 pt-2 border-t border-white/10 space-y-1 text-xs text-slate-400">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-1.5 line-clamp-1">
                <span className="text-cyan-400 shrink-0">•</span>
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Key Challenge / Resolution Note */}
        {keyHighlight && (
          <div className="px-0.5 pt-2 border-t border-white/10">
            <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
              <span className="font-mono uppercase text-[10px] text-slate-200 mr-1">
                {project.resolution ? 'Solution:' : 'Challenge:'}
              </span>
              {keyHighlight}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Action Row */}
      <div className="flex items-center justify-between gap-2 pt-3.5 mt-4 px-0.5 border-t border-white/10">
        <div className="flex items-center gap-3">
          {project.livelink && (
            <a
              href={project.livelink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <span>Live Demo</span>
              <FiArrowUpRight className="text-sm" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onSelect?.(project)}
            className="text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            Details
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          {(showRepoLinks || repoUrl) && repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              title="GitHub Repository"
              className="text-slate-400 hover:text-slate-100 transition-colors"
            >
              <FaGithub className="text-sm" />
            </a>
          )}

          {showRepoLinks && project.githubServer && (
            <a
              href={project.githubServer}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} server repository`}
              title="Server Repository"
              className="text-slate-400 hover:text-slate-100 transition-colors"
            >
              <FaServer className="text-xs" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
