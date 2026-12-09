import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import LegacyBadge from '../components/LegacyBadge';

// 1. Home page presenting Elijah Roman F. Mercado's profile and unified quick actions
const Home = () => {
  const { state } = useContext(ThemeContext);
  const navigate = useNavigate();

  // 2. High-contrast gold/amber tone depending on active theme
  const goldTextColor = state.darkMode ? '#f2a900' : '#9a6500';

  // 3. Shared button action for all three hero buttons
  const handleSharedAction = () => {
    navigate('/projects');
  };

  return (
    <div>
      {/* 4. Campus status banner */}
      <LegacyBadge />

      <section className="container">
        <div
          style={{
            backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
            color: state.darkMode ? '#f5f3ee' : '#141416',
            border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
            borderLeft: '6px solid #d91c24',
            borderRadius: '10px',
            padding: '2rem',
            boxShadow: state.darkMode ? '0 6px 18px rgba(0, 0, 0, 0.35)' : '5px 5px 0px #141416',
          }}
        >
          <p
            style={{
              color: goldTextColor,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontSize: '0.85rem',
              marginBottom: '0.4rem',
            }}
          >
            MOBPROG-IT252 • 2nd Year BSIT • Asia Pacific College
          </p>

          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', marginBottom: '0.75rem' }}>
            Elijah Roman F. Mercado
          </h1>

          {/* 5. Short description kept identical to previous version */}
          <p style={{ maxWidth: '720px', opacity: 0.92, marginBottom: '1.25rem' }}>
            Aspiring software &amp; mobile developer building clean, responsive React web applications
            with practical frontend architecture, reusable components, and accessible interfaces.
          </p>

          {/* 6. Contact details and profile links */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem 1.5rem',
              fontSize: '0.92rem',
              marginBottom: '1.5rem',
              paddingTop: '0.75rem',
              borderTop: state.darkMode ? '1px solid #2e2e34' : '1px solid #e2dfd7',
            }}
          >
            <span>
              <strong>Email:</strong>{' '}
              <a href="mailto:efmercado@student.apc.edu.ph" style={{ color: goldTextColor }}>
                efmercado@student.apc.edu.ph
              </a>
            </span>
            <span>
              <strong>Phone:</strong> 09932019341
            </span>
            <span>
              <strong>GitHub:</strong>{' '}
              <a
                href="https://github.com/APC-elijahmercado/MOBPROG-IT252-react-w3schools"
                target="_blank"
                rel="noreferrer"
                style={{ color: goldTextColor }}
              >
                APC-elijahmercado
              </a>
            </span>
            <span>
              <strong>LinkedIn:</strong>{' '}
              <a
                href="https://www.linkedin.com/in/elijah-roman-mercado-33b050223/"
                target="_blank"
                rel="noreferrer"
                style={{ color: goldTextColor }}
              >
                Elijah Roman Mercado
              </a>
            </span>
          </div>

          {/* 7. Three blue buttons sharing identical color, clean edges, and identical handler */}
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn-unified" onClick={handleSharedAction}>
              Explore Projects
            </button>
            <button type="button" className="btn-unified" onClick={handleSharedAction}>
              View Photo Gallery
            </button>
            <button type="button" className="btn-unified" onClick={handleSharedAction}>
              Guestbook &amp; Contact
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;