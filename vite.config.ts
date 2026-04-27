import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'sb-4vd1f8enl72g.vercel.run',
      '.vercel.run',
    ],
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
