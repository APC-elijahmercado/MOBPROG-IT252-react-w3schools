import React, { useContext } from 'react';
import ReactDOM from 'react-dom';
import { ThemeContext } from '../context/ThemeContext';

const Modal = ({ isOpen, onClose, project }) => {
  const { state } = useContext(ThemeContext);

  // 1. Guard clause when closed or missing project data
  if (!isOpen || !project) return null;

  const modalRoot = document.getElementById('modal-root') || document.body;
  const toolsList = Array.isArray(project.tools) ? project.tools.join(', ') : project.tools;

  // 2. Render modal into #modal-root via ReactDOM.createPortal
  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 10, 12, 0.78)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: state.darkMode ? '#1b1b1f' : '#ffffff',
          color: state.darkMode ? '#f5f3ee' : '#141416',
          padding: '2rem',
          borderRadius: '10px',
          maxWidth: '480px',
          width: '100%',
          borderTop: '4px solid #d91c24',
          borderBottom: '3px solid #f2a900',
        }}
      >
        <small style={{ color: '#f2a900', fontWeight: 'bold' }}>{project.course}</small>
        <h2 style={{ margin: '0.25rem 0 1rem' }}>{project.title}</h2>
        <p style={{ marginBottom: '1rem' }}>{project.description}</p>
        {toolsList && (
          <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            <strong>Tools Used:</strong> {toolsList}
          </p>
        )}
        <p style={{ fontSize: '0.85rem', opacity: 0.82, marginBottom: '1.5rem' }}>
          Built during my 2nd Year at Asia Pacific College. Ready for live OJT technical interview demo.
        </p>
        <button type="button" className="btn-primary" onClick={onClose}>
          Close Preview
        </button>
      </div>
    </div>,
    modalRoot
  );
};

export default Modal;