import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standalone PSEO Agent frontend — builds and runs independently of the old
// Landing Page Builder client (client/). Dev-time /api proxy points at the
// same existing Express backend's deployed origin, so hosted development
// previews work without requiring a second server process in the frontend
// sandbox. The backend and its routes remain unchanged. In production,
// where this frontend may be deployed to a different origin than the API
// (Hostinger/Vercel/Amplify/etc.), api.js instead reads VITE_API_BASE_URL to
// build absolute request URLs — see .env.example.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://studio.b2botix.ai',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
