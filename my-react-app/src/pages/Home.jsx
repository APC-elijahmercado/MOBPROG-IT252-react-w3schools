import React, { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import LegacyBadge from '../components/LegacyBadge';

// 1. Determine animal match based on reaction ping in milliseconds
const getAnimalByPing = (ms) => {
  if (ms < 180) return { name: 'Peregrine Falcon', note: 'Blazing-fast ping!' };
  if (ms < 250) return { name: 'Cheetah', note: 'Super quick reflexes!' };
  if (ms < 350) return { name: 'Red Fox', note: 'Sharp and responsive!' };
  if (ms < 500) return { name: 'House Cat', note: 'Chill reflexes, still ready.' };
  return { name: 'Giant Tortoise', note: 'Slow and steady ping!' };
};

// 2. Home page presenting Elijah Roman F. Mercado's profile, actions, and centered ping reaction test
const Home = () => {
  const { state } = useContext(ThemeContext);
  const navigate = useNavigate();

  // 3. High-contrast gold/amber tone depending on active theme
  const goldTextColor = state.darkMode ? '#f2a900' : '#9a6500';

  // 4. Reaction ping state and timer refs
  const [phase, setPhase] = useState('idle'); // 'idle' | 'waiting' | 'ready' | 'result' | 'early'
  const [pingMs, setPingMs] = useState(null);
  const [bestPingMs, setBestPingMs] = useState(null);

  const timeoutRef = useRef(null);
  const startTimeRef = useRef(null);

  // 5. Shared button action for the three hero buttons
  const handleSharedAction = () => {
    navigate('/projects');
  };

  // 6. Clear pending timer cleanly
  const clearDelayTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearDelayTimer();
  }, []);

  // 7. Start waiting phase with randomized delay before green/ready trigger
  const startPingTest = () => {
    clearDelayTimer();
    const delayMs = 1000 + Math.floor(Math.random() * 2000);

    setPingMs(null);
    setPhase('waiting');

    timeoutRef.current = setTimeout(() => {
      startTimeRef.current = performance.now();
      setPhase('ready');
    }, delayMs);
  };

  // 8. Handle clicking the reaction pad
  const handlePadClick = () => {
    if (phase === 'idle' || phase === 'early' || phase === 'result') {
      startPingTest();
      return;
    }

    if (phase === 'waiting') {
      clearDelayTimer();
      setPhase('early');
      return;
    }

    if (phase === 'ready') {
      const elapsed = Math.round(performance.now() - (startTimeRef.current || performance.now()));
      setPingMs(elapsed);
      setBestPingMs((prevBest) => (prevBest === null || elapsed < prevBest ? elapsed : prevBest));
      setPhase('result');
    }
  };

  const animalMatch = pingMs !== null ? getAnimalByPing(pingMs) : null;

  // 9. Pad appearance based on current reaction phase
  let padBg = '#003366';
  let padLabel = 'Click to Start Reaction Test';
  if (phase === 'waiting') {
    padBg = '#8a4b00';
    padLabel = 'Wait for GO... (do not click yet)';
  } else if (phase === 'ready') {
    padBg = '#1b5e20';
    padLabel = 'CLICK NOW!';
  } else if (phase === 'early') {
    padBg = '#9a1c1c';
    padLabel = 'Too early! Click to try again';
  } else if (phase === 'result' && pingMs !== null) {
    padBg = '#003366';
    padLabel = `${pingMs} ms — Click to test again`;
  }

  return (
    <div>
      {/* 10. Campus status banner */}
      <LegacyBadge />

      <section className="container">
        <div
          style={{
            backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
            color: state.darkMode ? '#f5f3ee' : '#141416',
            border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
            borderLeft: '6px solid #003366',
            borderRadius: '10px',
            padding: '2rem',
            boxShadow: state.darkMode ? '0 6px 18px rgba(0, 0, 0, 0.35)' : '5px 5px 0px #141416',
            marginBottom: '1.75rem',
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

          {/* 11. Short description */}
          <p style={{ maxWidth: '720px', opacity: 0.92, marginBottom: '1.25rem' }}>
            Aspiring software &amp; mobile developer building clean, responsive React web applications
            with practical frontend architecture, reusable components, and accessible interfaces.
          </p>

          {/* 12. Contact details and profile links */}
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

          {/* 13. Three blue buttons sharing identical color, clean edges, and identical handler */}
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

        {/* 14. Centered ping reaction speed test with speed-based animal result */}
        <div
          style={{
            backgroundColor: state.darkMode ? '#1b1b1f' : '#ffffff',
            color: state.darkMode ? '#f5f3ee' : '#141416',
            border: state.darkMode ? '1px solid #333338' : '2px solid #141416',
            borderRadius: '10px',
            padding: '1.5rem',
            maxWidth: '520px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              color: goldTextColor,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontSize: '0.8rem',
              marginBottom: '0.25rem',
            }}
          >
            Reflex Speed Check
          </p>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Reaction Time (ms)</h2>

          <button
            type="button"
            onClick={handlePadClick}
            style={{
              width: '100%',
              padding: '1.5rem 1rem',
              marginTop: '0.5rem',
              marginBottom: '1rem',
              backgroundColor: padBg,
              color: '#ffffff',
              border: '2px solid #141416',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {padLabel}
          </button>

          {animalMatch && pingMs !== null && (
            <div style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>
              <p>
                <strong>Your Ping:</strong> {pingMs} ms
                {bestPingMs !== null ? ` (Best: ${bestPingMs} ms)` : ''}
              </p>
              <p>
                <strong>Your Speed Animal:</strong> {animalMatch.name} — {animalMatch.note}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;