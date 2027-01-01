import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep these proxies in step with the redirects in netlify.toml.
const proxy = {
  '/api/deezer': {
    target: 'https://api.deezer.com',
    changeOrigin: true,
    rewrite: (path) => path.replace('/api/deezer', ''),
  },
  '/api/lrclib': {
    target: 'https://lrclib.net',
    changeOrigin: true,
    rewrite: (path) => path.replace('/api/lrclib', '/api'),
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
});
