import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Use '/' for most hosting platforms (Vercel, Netlify, etc.)
  // Use './' for GitHub Pages or subdirectory deployments
  base: '/',
})


