import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
      tailwindcss(),
  ],
  build: {
    // Evergreen browsers only (see CLAUDE.md): no down-levelling
    target: 'esnext',
  },
})
