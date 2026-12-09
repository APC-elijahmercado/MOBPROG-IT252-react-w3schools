import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 1. Standard Vite configuration for Vercel deployment
export default defineConfig({
  plugins: [react()],
});