// 【执行顺序 2】Vite 配置文件加载
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],                    // 加载 Vue 插件
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))  // 设置路径别名
    }
  },
  server: {
    port: 616                          // 设置开发服务器端口
  }
})
