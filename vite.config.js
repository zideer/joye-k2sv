import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-k2sv/
export default defineConfig({
  base: '/joye-k2sv/',
  server: {
    port: 5178,
    open: false
  },
  preview: {
    port: 4178
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
