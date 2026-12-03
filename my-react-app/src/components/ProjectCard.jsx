import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ProjectCard = ({ title, course, tools, isCompleted, description, onSelect }) => {
  const { state } = useContext(ThemeContext);

  // 1. CSS-in-JS inline style object with theme and completion ternary logic
  const cardStyle = {
    border: state.darkMode ? '1px solid #333' : '1px solid #ddd',
    borderRadius: '10px',
    padding: '1.5rem',
    backgroundColor: state.darkMode
      ? '#1e1e1e'
      : isCompleted
      ? '#ffffff'
      : '#fffdf5',
    color: state.darkMode ? '#f1f1f1' : '#1a1a1a',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  // 2. Conditional status badge via if/else
  let statusBadge;
  if (isCompleted) {
    statusBadge = <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>✓ Completed</span>;
  } else {
    statusBadge = <span style={{ color: '#ed6c02', fontWeight: 'bold' }}>⏳ Ongoing APC Project</span>;
  }

  // 3. Card content and detail modal trigger
  return (
    <div style={cardStyle}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#f2a900', background: '#003366', padding: '2px 8px', borderRadius: '4px' }}>
            {course}
          </span>
          <small>{statusBadge}</small>
        </div>

        <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', opacity: 0.85, marginBottom: '0.75rem' }}>{description}</p>
        <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
          <strong>Tools Used:</strong> {tools.join(' • ')}
        </p>
      </div>

      <button
        className="btn-primary"
        onClick={() => onSelect({ title, course, tools, description })}
      >
        View Details
      </button>
    </div>
  );
};

export default ProjectCard;