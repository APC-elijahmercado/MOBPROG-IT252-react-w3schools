import React from 'react';
import { Link } from 'react-router-dom';

// 1. Landing section introducing APC student profile and OJT focus
const Home = () => {
  return (
    <section style={{ padding: '2rem 0' }}>
      <p style={{ color: '#f2a900', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
        School of Computing and Information Technologies
      </p>
      <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0 1rem' }}>
        Hi, I&apos;m Elijah Roman F. Mercado — Aspiring Developer
      </h1>
      <p style={{ maxWidth: '650px', fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}>
        2nd Year BSIT student at Asia Pacific College (Makati City). Focused on building practical Python utilities and clean, mobile-responsive web applications.
      </p>

      {/* 2. Primary call-to-action navigation buttons */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/projects">
          <button className="btn-primary">Explore My Projects</button>
        </Link>
        <Link to="/contact">
          <button className="btn-gold">Hire for OJT / Internship</button>
        </Link>
      </div>
    </section>
  );
};

export default Home;