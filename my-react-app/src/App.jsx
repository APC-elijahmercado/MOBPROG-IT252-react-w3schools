import React, { useEffect, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import LegacyBadge from './components/LegacyBadge';
import Header from './components/Header';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './styles/global.css';
import './styles/variables.scss';

// 1. Lazy-loaded routes for Gallery and Contact/Guestbook
const Gallery = lazy(() => import('./components/Gallery'));
const ContactForm = lazy(() => import('./components/ContactForm'));

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);

  // 2. Sync browser tab title with current theme mode
  useEffect(() => {
    document.title = state.darkMode
      ? "Elijah's Portfolio (Dark Mode)"
      : "Elijah's Portfolio (Light Mode)";
  }, [state.darkMode]);

  // 3. Layout shell with banner, header, and routed pages
  return (
    <div
      style={{
        backgroundColor: state.darkMode ? '#121212' : '#f4f6f9',
        color: state.darkMode ? '#f5f5f5' : '#121212',
        minHeight: '100vh',
        transition: 'background-color 0.25s ease, color 0.25s ease',
      }}
    >
      <LegacyBadge />
      <Header />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/gallery"
            element={
              <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading Gallery...</div>}>
                <Gallery />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>
    </div>
  );
};

// 4. Root provider and BrowserRouter setup for Vercel
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}