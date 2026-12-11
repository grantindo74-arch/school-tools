import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/school-tools/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: false,
  },
});
