import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_SUPABASE_');
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (key && !key.startsWith('sb_publishable_')) {
    throw new Error(
      'VITE_SUPABASE_PUBLISHABLE_KEY must be a publishable key, not a secret or service role key.',
    );
  }
  return {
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
  };
});
