import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes,
  FaExternalLinkAlt,
  FaGithub,
  FaServer,
} from 'react-icons/fa';
import StackBreakdown from './StackBreakdown';

const ProjectDetailsModal = ({ project, onClose }) => {
  // Lock body scroll while modal is open
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  // Dismiss on Escape key
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const isFullStack = project
    ? project.category === 'Full-Stack' || Boolean(project.githubServer)
    : false;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 pt-20 sm:pt-24 bg-black/80 backdrop-blur-md overflow-hidden"
        >
          <motion.div
            key={project.id ?? project.title}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative w-full max-w-3xl max-h-[86vh] bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex items-center justify-between gap-4 shrink-0 bg-[#0a0a0a]">
              <div className="flex items-center gap-3 min-w-0">
                <h3
                  id="project-modal-title"
                  className="text-lg sm:text-xl font-semibold tracking-tight text-slate-100 truncate"
                >
                  {project.title}
                </h3>
                <span
                  className={`shrink-0 text-[11px] font-mono px-2.5 py-0.5 rounded-md border ${
                    isFullStack
                      ? 'text-cyan-300 bg-cyan-950/40 border-cyan-500/30'
                      : 'text-slate-300 bg-slate-900 border-white/10'
                  }`}
                >
                  {isFullStack ? 'Full-Stack' : 'Frontend'}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                title="Close (ESC)"
                aria-label="Close project details"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent="true"
              className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 custom-scrollbar"
            >
              {/* Preview Image */}
              {project.image && (
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-slate-900">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              )}

              {/* Problem & Overview */}
              {(project.problem || project.description) && (
                <div className="space-y-2">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                    Problem &amp; Overview
                  </h4>
                  {project.problem && (
                    <p className="text-slate-200 text-sm leading-relaxed">
                      {project.problem}
                    </p>
                  )}
                  {project.description && project.description !== project.problem && (
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>
              )}

              {/* Architecture & Tech Stack */}
              <div className="space-y-2.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Tech Stack by Layer
                </h4>
                <StackBreakdown
                  stackLayers={project.stackLayers}
                  fallbackStack={project.techStack}
                />
              </div>

              {/* Key Features */}
              {Array.isArray(project.features) && project.features.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                    Key Features
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {project.features.map((feature, idx) => (
                      <li key={`${feature}-${idx}`} className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-1 select-none shrink-0">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical Challenge & Resolution */}
              {(project.challenges || project.resolution) && (
                <div className="rounded-xl bg-slate-900/60 border border-white/10 p-4 sm:p-5 space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                    Technical Challenge &amp; Resolution
                  </h4>
                  {project.challenges && (
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-slate-200 block">
                        Challenge
                      </span>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {project.challenges}
                      </p>
                    </div>
                  )}
                  {project.resolution && (
                    <div className="space-y-1 pt-2 border-t border-white/10">
                      <span className="text-xs font-semibold text-cyan-300 block">
                        How It Was Resolved
                      </span>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {project.resolution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Next Steps / Planned Improvements */}
              {project.improvements && (
                <div className="space-y-1.5">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Planned Next Steps
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.improvements}
                  </p>
                </div>
              )}
            </div>

            {/* Footer Links */}
            <div className="px-5 sm:px-7 py-4 bg-[#0a0a0a] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubClient && (
                  <a
                    href={project.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/15 text-slate-200 text-xs font-medium transition-colors"
                  >
                    <FaGithub className="text-sm" />
                    <span>{project.githubServer ? 'Client Repo' : 'GitHub Repo'}</span>
                  </a>
                )}

                {project.githubServer && (
                  <a
                    href={project.githubServer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/15 text-slate-200 text-xs font-medium transition-colors"
                  >
                    <FaServer className="text-xs text-slate-400" />
                    <span>Server Repo</span>
                  </a>
                )}
              </div>

              {project.livelink && (
                <a
                  href={project.livelink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-semibold transition-colors"
                >
                  <FaExternalLinkAlt className="text-[11px]" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailsModal;
