import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative base keeps the build working on GitHub Pages project URLs
  // (username.github.io/repo) and on a custom domain at the root.
  base: './',
  plugins: [react()],
})
