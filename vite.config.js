import { defineConfig } from 'vite';

// Konfigurasi Vite untuk VIROLA.
// - server.port: port pengembangan lokal (http://localhost:5173)
// - build.chunkSizeWarningLimit: konten 9 bab cukup besar, batas peringatan dinaikkan
export default defineConfig({
  server: {
    port: 5173,
    open: false
  },
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900
  }
});
