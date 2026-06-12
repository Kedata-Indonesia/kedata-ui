import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
  },
  resolve: {
    alias: {
      '@kedataindo/slots': resolve(__dirname, '../slots/src/index.ts'),
      '@kedataindo/react-icons': resolve(__dirname, '../react-icons/src/index.ts'),
    },
  },
});
