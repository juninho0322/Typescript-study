import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:"https://juninho0322.github.io/typeAndReact-studyProject/",
  plugins: [react()],
})
