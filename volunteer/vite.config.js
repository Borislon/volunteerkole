import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' позволява build-ът да се отваря и от обикновен хостинг, и от папка.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: false, // ако портът е зает, Vite избира следващия свободен
    open: true, // отваря браузъра автоматично
  },
  preview: { host: 'localhost', port: 4173, open: true },
});
