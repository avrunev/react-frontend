import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In dev we proxy /api to Flask so the browser sees a same-origin request and
// CORS is not triggered at all. The CORS config on Flask still matters for
// production and for Playwright's direct API (request) tests.
//
// To intentionally exercise the *real* cross-origin path (and the Flask CORS
// headers) from the browser, set VITE_DIRECT_API=1 — then the frontend calls
// http://127.0.0.1:5000 directly instead of going through the proxy.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
    },
  },
});
