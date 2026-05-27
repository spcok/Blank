import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    TanStackRouterVite(),
    tailwindcss(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'KOA Admin V3',
        short_name: 'KOA Admin',
        theme_color: '#0A0B0E',
        background_color: '#0A0B0E',
        display: 'standalone',
        orientation: 'any'
      }
    })
  ],
  server: {
    port: 3000,
    host: true,
    strictPort: true
  }
});