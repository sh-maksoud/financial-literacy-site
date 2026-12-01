import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' يجعل الموقع يعمل من أي مجلد (GitHub Pages / Netlify / فتح dist محلياً)
export default defineConfig({
  plugins: [react()],
  base: './',
})
