import React, { useContext } from 'react';
import ReactDOM from 'react-dom';
import { ThemeContext } from '../context/ThemeContext';

const Modal = ({ isOpen, onClose, project }) => {
  const { state } = useContext(ThemeContext);

  // 1. Guard clause for closed modal or missing item data
  if (!isOpen || !project) return null;

  // 2. Use #modal-root when present, falling back to document.body
  const portalTarget = document.getElementById('modal-root') || document.body;

  // 3. Render full-view image or project details via React Portal
  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.82)',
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
          padding: '1.25rem',
          borderRadius: '10px',
          maxWidth: project.imageSrc ? '820px' : '480px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          borderTop: '5px solid #003366',
        }}
      >
        {project.imageSrc ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            <img
              src={project.imageSrc}
              alt={project.title || 'Full preview'}
              style={{
                maxWidth: '100%',
                maxHeight: '72vh',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
            <button type="button" className="btn-unified" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            {project.course && (
              <small style={{ color: state.darkMode ? '#f2a900' : '#9a6500', fontWeight: 'bold' }}>
                {project.course}
              </small>
            )}
            <h2 style={{ margin: '0.25rem 0 1rem' }}>{project.title}</h2>
            <p style={{ marginBottom: '1rem' }}>{project.description}</p>
            {Array.isArray(project.tools) && project.tools.length > 0 && (
              <p style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <strong>Tools Used:</strong> {project.tools.join(', ')}
              </p>
            )}
            <button type="button" className="btn-unified" onClick={onClose}>
              Close Preview
            </button>
          </>
        )}
      </div>
    </div>,
    portalTarget
  );
};

export default Modal;