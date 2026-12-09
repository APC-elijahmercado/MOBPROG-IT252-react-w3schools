import React, { useCallback, useContext, useMemo, useState, useTransition } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import withLogger from '../hoc/withLogger';

// 1. Wrap ProjectCard with withLogger HOC outside render
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

// 2. Hoisted portfolio project dataset
const initialProjects = [
  {
    id: 1,
    title: "Mercado's BLOG",
    course: 'WEBPROG',
    tools: ['HTML5', 'CSS3', 'JavaScript'],
    isCompleted: true,
    description:
      'Responsive blog layout and article showcase built with semantic HTML, modular CSS, and interactive client-side behavior.',
  },
  {
    id: 2,
    title: 'Daily Expense Tracker',
    course: 'MOBPROG',
    tools: ['JavaScript', 'React', 'LocalStorage'],
    isCompleted: true,
    description:
      'Personal finance tracker for logging daily expenses, viewing category totals, and managing budget entries smoothly.',
  },
  {
    id: 3,
    title: 'APC Student Portfolio',
    course: 'MOBPROG-IT252',
    tools: ['React', 'Vite', 'React Router', 'SCSS'],
    isCompleted: false,
    description:
      'Responsive React portfolio on branch Mercado_customize_my_website featuring Context/useReducer theming, portal modals, photo gallery, and guestbook form.',
  },
  {
    id: 4,
    title: 'Python Calculator',
    course: 'Personal Project',
    tools: ['Python', 'Terminal'],
    isCompleted: true,
    description:
      'Command-line Python calculator built independently to handle basic arithmetic operations and practice clean terminal input/output logic.',
  },
];

const Projects = () => {
  const { state } = useContext(ThemeContext);
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'completed' | 'ongoing'
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPending, startTransition] = useTransition();

  // 3. Memoized filtered project list
  const filteredProjects = useMemo(() => {
    if (filterMode === 'completed') {
      return initialProjects.filter((item) => item.isCompleted);
    }
    if (filterMode === 'ongoing') {
      return initialProjects.filter((item) => !item.isCompleted);
    }
    return initialProjects;
  }, [filterMode]);

  // 4. Memoized handlers for filter switching and modal selection
  const handleFilterChange = useCallback((nextFilter) => {
    startTransition(() => {
      setFilterMode(nextFilter);
    });
  }, []);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  return (
    <section className="container">
      <p
        style={{
          color: state.darkMode ? '#f2a900' : '#9a6500',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          fontSize: '0.85rem',
        }}
      >
        Academic &amp; Personal Work
      </p>
      <h2 style={{ margin: '0.35rem 0 0.75rem' }}>Featured Projects</h2>
      <p style={{ marginBottom: '1.25rem', opacity: 0.88 }}>
        Filter by completion status and click any card to inspect details in a portal modal.
      </p>

      {/* 5. Filter buttons matching the Home buttons */}
      <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
        <button
          type="button"
          className="btn-unified"
          style={{ opacity: filterMode === 'all' ? 1 : 0.72 }}
          onClick={() => handleFilterChange('all')}
        >
          All ({initialProjects.length})
        </button>
        <button
          type="button"
          className="btn-unified"
          style={{ opacity: filterMode === 'completed' ? 1 : 0.72 }}
          onClick={() => handleFilterChange('completed')}
        >
          Completed
        </button>
        <button
          type="button"
          className="btn-unified"
          style={{ opacity: filterMode === 'ongoing' ? 1 : 0.72 }}
          onClick={() => handleFilterChange('ongoing')}
        >
          Ongoing
        </button>
        {isPending && (
          <span
            style={{
              fontSize: '0.85rem',
              color: state.darkMode ? '#f2a900' : '#003366',
              fontWeight: 600,
            }}
          >
            Updating list...
          </span>
        )}
      </div>

      {/* 6. Responsive 2-column grid rendered via .map() */}
      <div className="project-grid">
        {filteredProjects.map((project) => (
          <LoggedProjectCard
            key={project.id}
            title={project.title}
            course={project.course}
            tools={project.tools}
            isCompleted={project.isCompleted}
            description={project.description}
            onSelect={handleSelectProject}
          />
        ))}
      </div>

      {/* 7. Modal detail preview */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  );
};

export default Projects;