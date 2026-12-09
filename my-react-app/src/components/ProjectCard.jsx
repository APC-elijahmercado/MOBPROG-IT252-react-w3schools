import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

// 1. ProjectCard using destructured props and ThemeContext
const ProjectCard = ({ title, course, tools = [], isCompleted, description, onSelect }) => {
  const { state } = useContext(ThemeContext);

  // 2. Theme-aware CSS-in-JS inline style object
  const cardStyle = {
    border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
    borderLeft: isCompleted ? '5px solid #003366' : '5px solid #d91c24',
    borderRadius: '10px',
    padding: '1.5rem',
    backgroundColor: state.darkMode
      ? '#1b1b1f'
      : isCompleted
      ? '#ffffff'
      : '#f5f3ee',
    color: state.darkMode ? '#f5f3ee' : '#141416',
    boxShadow: state.darkMode
      ? '0 4px 12px rgba(0, 0, 0, 0.35)'
      : '4px 4px 0px #141416',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  };

  // 3. Conditional status badge via if/else
  let statusBadge;
  if (isCompleted) {
    statusBadge = <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>✓ Completed</span>;
  } else {
    statusBadge = <span style={{ color: '#d91c24', fontWeight: 'bold' }}>⏳ Ongoing Project</span>;
  }

  // 4. Card body and unified button action
  return (
    <div style={cardStyle}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', gap: '0.5rem', flexWrap: 'wrap' }}>
          {course && (
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#f2a900', background: '#003366', padding: '2px 8px', borderRadius: '4px' }}>
              {course}
            </span>
          )}
          <small>{statusBadge}</small>
        </div>

        <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.75rem' }}>{description}</p>
        <p style={{ fontSize: '0.85rem', marginBottom: '1.15rem' }}>
          <strong>Tech Stack:</strong> {Array.isArray(tools) ? tools.join(' • ') : tools}
        </p>
      </div>

      <button
        type="button"
        className="btn-unified"
        onClick={() => onSelect({ title, course, tools, description })}
      >
        View Details
      </button>
    </div>
  );
};

export default ProjectCard;