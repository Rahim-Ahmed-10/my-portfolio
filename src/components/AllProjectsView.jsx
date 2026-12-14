import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaSearch } from 'react-icons/fa';
import { projectsData } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetailsModal from './ProjectDetailsModal';

const AllProjectsView = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const tabs = ['All', 'Full-Stack', 'Frontend'];

  const fullStackCount = useMemo(
    () => projectsData.filter((p) => p.githubServer || p.category === 'Full-Stack').length,
    []
  );
  const frontendCount = useMemo(
    () => projectsData.filter((p) => !p.githubServer && p.category !== 'Full-Stack').length,
    []
  );

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const isFullStack = project.category === 'Full-Stack' || Boolean(project.githubServer);

      let matchesTab = true;
      if (activeTab === 'Full-Stack') {
        matchesTab = isFullStack;
      } else if (activeTab === 'Frontend') {
        matchesTab = !isFullStack;
      }

      let matchesSearch = true;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inTitle = project.title.toLowerCase().includes(query);
        const inProblem = project.problem?.toLowerCase().includes(query);
        const inDesc = project.description?.toLowerCase().includes(query);
        const inTech = project.techStack?.some((t) => t.toLowerCase().includes(query));
        const inFeatures = project.features?.some((f) => f.toLowerCase().includes(query));
        matchesSearch = Boolean(inTitle || inProblem || inDesc || inTech || inFeatures);
      }

      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-24 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto">
      {/* Top Bar */}
      <div className="mb-8">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
          >
            <FaArrowLeft className="text-[11px]" />
            <span>Back to Home</span>
          </button>
        ) : (
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-cyan-300 text-xs font-mono uppercase tracking-wider transition-colors"
          >
            <FaArrowLeft className="text-[11px]" />
            <span>Back to Home</span>
          </Link>
        )}
      </div>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/10">
        <div className="space-y-2.5 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 block">
            Project Archive
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            All Projects
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Full-stack and frontend builds with architecture breakdowns, source repositories, and
            live deployments.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono text-slate-400 shrink-0">
          <div>
            <span className="text-slate-100 font-bold text-base block">{projectsData.length}</span>
            <span>Total</span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div>
            <span className="text-cyan-300 font-bold text-base block">{fullStackCount}</span>
            <span>Full-Stack</span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div>
            <span className="text-slate-200 font-bold text-base block">{frontendCount}</span>
            <span>Frontend</span>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const count =
              tab === 'All'
                ? projectsData.length
                : tab === 'Full-Stack'
                ? fullStackCount
                : frontendCount;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-medium uppercase tracking-wider transition-colors cursor-pointer border ${
                  activeTab === tab
                    ? 'bg-cyan-950/60 border-cyan-400/50 text-cyan-300'
                    : 'bg-slate-900/70 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name, tech, or feature..."
            className="w-full bg-slate-900/80 border border-white/10 focus:border-cyan-400/60 rounded-lg pl-9 pr-8 py-2 text-xs font-mono text-slate-200 placeholder-slate-500 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs cursor-pointer"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div layout className="min-h-[360px]">
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                  showRepoLinks
                />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center space-y-3 bg-slate-950/60 border border-white/10 rounded-2xl p-8">
              <p className="text-sm font-mono text-slate-300">
                No projects match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('All');
                }}
                className="px-4 py-2 rounded-lg bg-slate-900 border border-white/15 text-cyan-300 font-mono text-xs uppercase hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default AllProjectsView;
