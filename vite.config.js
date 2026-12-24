import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Older phones stay supported: Vite's own default starts at Chrome 111 and Safari 16.4.
    target: ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14'],
    // Keep fonts as separate cached files instead of inlining them into CSS.
    assetsInlineLimit: (file) => (/\.(woff2?|ttf)$/.test(file) ? false : undefined),
    // scripts/prerender.mjs looks up each language's file here, then deletes the manifest.
    manifest: true,
  },
});
