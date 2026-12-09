import React, { Suspense, lazy, useContext, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeContext, ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Home from './pages/Home';

// 1. Code-split secondary routes with React.lazy
const Projects = lazy(() => import('./pages/Projects'));
const Gallery = lazy(() => import('./components/Gallery'));
const ContactForm = lazy(() => import('./components/ContactForm'));

// 2. Shell component syncing document title and theme surface with route & context
const PortfolioShell = () => {
  const { state } = useContext(ThemeContext);
  const location = useLocation();

  useEffect(() => {
    const routeTitles = {
      '/': 'Home | Elijah Roman F. Mercado (APC)',
      '/projects': 'Projects | Elijah Roman F. Mercado (APC)',
      '/gallery': 'Gallery | Elijah Roman F. Mercado (APC)',
      '/contact': 'Contact | Elijah Roman F. Mercado (APC)',
    };
    document.title = routeTitles[location.pathname] || 'Elijah Roman F. Mercado | APC Portfolio';
  }, [location.pathname]);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: state.darkMode ? '#111113' : '#f5f3ee',
        color: state.darkMode ? '#f5f3ee' : '#141416',
        transition: 'background-color 0.2s ease, color 0.2s ease',
      }}
    >
      <Header />

      <main>
        <Suspense
          fallback={
            <div className="container">
              <p>Loading section...</p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<ContactForm />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
};

// 3. Top-level App wrapping router and ThemeProvider
const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;