// 【执行顺序 5】Vue 应用主入口文件
import { createApp } from 'vue'
// 引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import App from './App.vue'

// 【执行顺序 6】创建并挂载 Vue 应用
createApp(App).use(ElementPlus,{locale: zhCn,}).mount('#app')
