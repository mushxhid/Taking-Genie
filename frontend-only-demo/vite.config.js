// FILE: vite.config.js
// PURPOSE: Settings for Vite (the tool that runs our React app on localhost).

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // On some Windows computers Vite misses file changes. "usePolling" makes it
    // check the files again and again, so the page always shows the latest code.
    watch: {
      usePolling: true,
    },
  },
})
