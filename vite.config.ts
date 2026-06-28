import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import type { Connect } from 'vite'

const appRoutes = ['/login', '/rejestracja', '/kursy', '/lekcja']

function appRoutesFallback() {
  return {
    name: 'app-routes-fallback',
    configureServer(server: { middlewares: { use: (fn: Connect.NextHandleFunction) => void } }) {
      server.middlewares.use((req, _res, next) => {
        if (req.url && appRoutes.some((route) => req.url!.startsWith(route))) {
          req.url = '/app.html'
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), appRoutesFallback()],
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        app: 'app.html',
      },
    },
  },
})
