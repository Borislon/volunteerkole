import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' позволява build-ът да се отваря и от обикновен хостинг, и от папка.
export default defineConfig({
  base: './',
  plugins: [react()],
});
