import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/Portfolio-Website/",
  // three.js is lazy-loaded in its own chunk, which is expected to be large
  build: { chunkSizeWarningLimit: 700 },
  // Vitest: run tests in a simulated browser (jsdom)
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    css: false,
  },
})
