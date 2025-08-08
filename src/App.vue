<script setup>
// 【执行顺序 7】App.vue 根组件加载
// 引入主单词列表页面组件
import WordList from "./views/WordList.vue";
</script>

<template>
  <!-- 【执行顺序 8】渲染根组件模板 -->
  <!-- 应用主入口，渲染单词查询页面 -->
  <WordList />
</template>

<style scoped>
/* 可在此处添加全局样式 */
</style>
