import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// 1. Mount main APC Portfolio App into #root
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);