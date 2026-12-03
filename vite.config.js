import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    // Keep fonts as separate cached files instead of inlining them into CSS.
    assetsInlineLimit: (file) => (/\.(woff2?|ttf)$/.test(file) ? false : undefined),
    rollupOptions: {
      // The prerender (SSR) build keeps `three` external, so it gets no chunk of its own.
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              three: ['three'],
            },
          },
    },
  },
}));
