import React, { useState, useMemo, useCallback, useTransition } from 'react';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';

// 1. Wrap ProjectCard with logger HOC and define static project list
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const APC_PROJECTS = [
  {
    id: 1,
    title: 'Terminal Calculator',
    course: 'PYTHON • CLI',
    tools: ['Python', 'Terminal / Command Line'],
    description: 'I built a terminal calculator because I wanted to test what I can do.',
    isCompleted: true,
  },
  {
    id: 2,
    title: 'Random Number Generator (1–10)',
    course: 'PYTHON • CLI',
    tools: ['Python', 'Random Module', 'Terminal / Command Line'],
    description: 'I built a random number generator (1–10) because I wanted to test what I can do.',
    isCompleted: true,
  },
];

const Projects = () => {
  // 2. State, memoized filtering, memoized callback, and transition hook
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  const filteredProjects = useMemo(() => {
    return APC_PROJECTS.filter((p) => (filter === 'ALL' ? true : p.isCompleted));
  }, [filter]);

  const handleSelectProject = useCallback((projectObj) => {
    setSelectedProject(projectObj);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  // 3. Filter controls, project grid, and portal modal
  return (
    <section>
      <h2 style={{ marginBottom: '1rem' }}>2nd-Year Personal &amp; Academic Projects</h2>

      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          className={filter === 'ALL' ? 'btn-gold' : 'btn-primary'}
          onClick={() => handleFilterChange('ALL')}
        >
          All Projects ({APC_PROJECTS.length})
        </button>
        <button
          className={filter === 'COMPLETED' ? 'btn-gold' : 'btn-primary'}
          onClick={() => handleFilterChange('COMPLETED')}
        >
          Completed Only
        </button>
        {isPending && <span>Updating list...</span>}
      </div>

      <div className="project-grid">
        {filteredProjects.map((proj) => (
          <LoggedProjectCard
            key={proj.id}
            {...proj}
            onSelect={handleSelectProject}
          />
        ))}
      </div>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  );
};

export default Projects;