import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
       // All API calls
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      // Proxy local images to backend
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      // Proxy cloudinary URLs if needed OR if the backend constructs them as /uploads
    },
  },
})
