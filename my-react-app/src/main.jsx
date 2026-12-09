import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.scss';
import './styles/global.css';
import App from './App.jsx';

// 1. Mount root application into #root
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);