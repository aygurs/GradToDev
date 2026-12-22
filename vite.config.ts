import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/GradToDev/',
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'motion', test: /node_modules[\\/]lenis[\\/]/ }],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
