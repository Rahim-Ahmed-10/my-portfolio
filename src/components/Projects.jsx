import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { projectsData } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetailsModal from './ProjectDetailsModal';

export const ProjectsModal = ProjectDetailsModal;

const Projects = ({ onExploreAll }) => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProjects = useMemo(() => {
    return projectsData.filter((p) => p.featured !== false).slice(0, 3);
  }, []);

  const handleExploreClick = () => {
    if (onExploreAll) {
      onExploreAll();
    } else {
      navigate('/projects');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-32 relative"
      data-purpose="featured-projects-section"
      id="projects"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 border-b border-white/10 pb-8">
        <div className="space-y-2.5 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 block">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Projects
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Production web applications built with React, Next.js, Node.js, and MongoDB—focused on
            role-based workflows, clean API boundaries, and responsive interfaces.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExploreClick}
          className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
        >
          <span>All projects ({projectsData.length})</span>
          <FaArrowRight className="text-[11px]" />
        </button>
      </div>

      {/* 3-Column Featured Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelectedProject}
            showRepoLinks
          />
        ))}
      </div>

      {/* Archive CTA */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={handleExploreClick}
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/15 hover:border-cyan-400/50 text-slate-100 hover:text-cyan-300 text-xs font-mono font-semibold uppercase tracking-wider transition-colors cursor-pointer"
        >
          <span>View All Projects ({projectsData.length})</span>
          <FaArrowRight className="text-xs" />
        </button>
      </div>

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </motion.section>
  );
};

export default Projects;
