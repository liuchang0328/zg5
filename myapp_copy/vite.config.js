import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path' // 导入 path 模块
import postcssImport from 'postcss-import'// 引入 postcss-import 插件
// import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'// 引入 autoprefixer 插件
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  resolve: {
    alias: {
      // 明确指定 @ 指向 src 目录
      '@': path.resolve(__dirname, './src')
    }
  },// 配置路径别名
  css: {
    postcss: {
      plugins: [
        postcssImport,
        // tailwindcss, // 建议开启，Tailwind 不影响 rem 转换
        autoprefixer
      ]
    }
  }
})