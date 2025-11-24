import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
  react(),
  tailwindcss()
],

  // Prevent Vite from trying to pre-bundle native lightningcss and ignore backups
  optimizeDeps: {
    exclude: ['lightningcss']
  },
  server: {
    watch: {
      // ignore the backup node_modules folder created during troubleshooting
      ignored: ['**/node_modules_backup/**']
    }
  },
  resolve: {
    alias: {
      // ensure imports are resolved consistently
      '@': path.resolve(__dirname, 'src')
    }
  }
})
