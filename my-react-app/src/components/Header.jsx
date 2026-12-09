import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Header.module.css';

// 1. Header component consuming ThemeContext and Router links
const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.brand}>
        Elijah Roman F. Mercado | APC
      </Link>

      {/* 2. Navigation links and dark/light mode toggle */}
      <nav className={styles.navLinks}>
        <Link to="/" className={styles.link}>Home</Link>
        <Link to="/projects" className={styles.link}>Projects</Link>
        <Link to="/contact" className={styles.link}>Contact</Link>
        <button
          className={styles.themeBtn}
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          aria-label="Toggle color theme"
        >
          {state.darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </nav>
    </header>
  );
};

export default Header;