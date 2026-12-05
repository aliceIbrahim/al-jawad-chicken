import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Required for the existing GitHub Pages project URL.
  base: '/al-jawad-chicken/'
});
