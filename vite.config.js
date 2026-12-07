import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')

  return {
    plugins: [react()],
    base: '/estudo-react/',
    server: {
      proxy: {
        '/nvidia': {
          target: 'https://integrate.api.nvidia.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/nvidia/, ''),
          headers: { Authorization: `Bearer ${env.NVIDIA_API_KEY}` },
        },
      },
    },
  }
})
