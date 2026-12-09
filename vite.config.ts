import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite ayarları; React ve Tailwind eklentilerini bağlıyoruz.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
