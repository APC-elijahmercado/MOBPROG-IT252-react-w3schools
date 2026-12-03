import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';

const projectsData = [
  {
    id: 1,
    title: "Mercado's BLOG",
    course: 'HTML • CSS GRID',
    isCompleted: true,
    description:
      'A multi-page personal blog built with semantic HTML and CSS Grid, featuring a clean layout that adapts smoothly across mobile and desktop screens.',
    tools: ['HTML', 'CSS Grid', 'Responsive Web Design'],
  },
  {
    id: 2,
    title: 'Daily Expense Tracker',
    course: 'HTML • CSS • JS',
    isCompleted: true,
    description:
      'An interactive web app for logging daily expenses, filtering entries by category, and dynamically calculating total spending in real time.',
    tools: ['HTML', 'CSS', 'JavaScript (DOM)'],
  },
  {
    id: 3,
    title: 'APC Student Portfolio',
    course: 'REACT • VITE • SCSS',
    isCompleted: false,
    description:
      'A mobile-responsive personal portfolio built with React, React Router, and modular SCSS to showcase my 2nd-year IT coursework and web projects.',
    tools: ['React', 'Vite', 'React Router', 'SCSS'],
  },
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    filter === 'Completed'
      ? projectsData.filter((project) => project.isCompleted)
      : projectsData;

  return (
    <section style={{ padding: '2rem 0' }}>
      <h2>2nd-Year Personal &amp; Academic Projects</h2>

      <div style={{ display: 'flex', gap: '0.75rem', margin: '1.25rem 0 2rem', flexWrap: 'wrap' }}>
        <button
          className={filter === 'All' ? 'btn-gold' : 'btn-primary'}
          onClick={() => setFilter('All')}
        >
          All Projects ({projectsData.length})
        </button>
        <button
          className={filter === 'Completed' ? 'btn-gold' : 'btn-primary'}
          onClick={() => setFilter('Completed')}
        >
          Completed Only
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            course={project.course}
            tools={project.tools}
            isCompleted={project.isCompleted}
            description={project.description}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <Modal
        isOpen={Boolean(selectedProject)}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;