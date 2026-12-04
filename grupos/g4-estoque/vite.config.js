import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Versão de demonstração: um site estático, sem gateway. `npm run build` gera a pasta dist/.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { port: 8083 },
});
