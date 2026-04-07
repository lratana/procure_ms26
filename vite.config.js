import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
//const url = "https://script.google.com/macros/s/AKfycbwJvhojwJAW28xyia_dnI5CSRyqmPuhhfatWH0rSXLetDlyiwYA41gfVUtZz87keK0/exec"
// https://vite.dev/config/
export default defineConfig({

  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "https://script.google.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) =>
          path.replace(
            /^\/api/,
            "/macros/s/AKfycbwJvhojwJAW28xyia_dnI5CSRyqmPuhhfatWH0rSXLetDlyiwYA41gfVUtZz87keK0/exec"
          ),
      },
    },
  },
})
