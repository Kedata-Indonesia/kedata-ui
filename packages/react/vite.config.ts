import { defineConfig } from 'vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'react',
      fileName: 'index',
    },
    minify: false,
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        /^@zag-js\/*/,
        /^@kedata-ui\/*/,
        /^@kedataindo\/*/,
        'tailwind-merge',
        'clsx',
        'sweetalert2',
      ],
      output: {
        dir: 'dist',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          '@kedataindo/slots': 'slots',
          '@kedataindo/react-icons': 'reactIcons',
          clsx: 'clsx',
          'tailwind-merge': 'tailwindMerge',
          sweetalert2: 'Swal',
        },
      },
    },
  },
});
