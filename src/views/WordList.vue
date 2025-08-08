<script setup>
// 【执行顺序 9】WordList.vue 主页面组件加载
// 引入 Vue 的响应式和计算属性 API
import { ref, computed, onMounted } from "vue";
import { ElMessageBox, ElMessage } from "element-plus";
// 【执行顺序 10】加载 API 函数
import { getWords, addWord, updateWord, deleteWord } from "../api/words.js";

// 单词数据，从数据库获取
const words = ref([]);
const loading = ref(false);

// 搜索框绑定的文本
const searchText = ref("");

// 新增/编辑弹窗相关
const dialogVisible = ref(false); // 控制弹窗显示
const isEdit = ref(false); // 区分新增/编辑
const editIndex = ref(-1); // 编辑时的索引
// 表单数据
const form = ref({
  word: "",
  pinyin: "",
  type: "",
  meaning: "",
});
// 校验规则
const rules = {
  word: [{ required: true, message: "请输入单词", trigger: "blur" }],
  pinyin: [{ required: true, message: "请输入谐音", trigger: "blur" }],
  type: [{ required: true, message: "请输入词性", trigger: "blur" }],
  meaning: [{ required: true, message: "请输入程序释义", trigger: "blur" }],
};
const formRef = ref();

// 【执行顺序 12】加载单词数据函数
const loadWords = async () => {
  loading.value = true;
  try {
    // 【执行顺序 13】调用 API 获取数据
    const data = await getWords(searchText.value);
    words.value = data;
  } catch (error) {
    ElMessage.error("加载数据失败，请检查后端服务是否启动");
    console.error("加载数据失败:", error);
  } finally {
    loading.value = false;
  }
};

// 【执行顺序 11】页面挂载完成后执行
onMounted(() => {
  loadWords();  // 调用加载单词数据函数
});

// 打开新增弹窗
const openAdd = () => {
  isEdit.value = false;
  Object.assign(form.value, { word: "", pinyin: "", type: "", meaning: "" });
  dialogVisible.value = true;
};

// 打开编辑弹窗
const openEdit = (row, idx) => {
  isEdit.value = true;
  editIndex.value = idx;
  Object.assign(form.value, row);
  dialogVisible.value = true;
};

// 提交表单
const handleSubmit = async () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return;
    try {
      if (isEdit.value) {
        // 编辑
        await updateWord(words.value[editIndex.value].id, form.value);
        ElMessage.success("修改成功");
      } else {
        // 新增
        await addWord(form.value);
        ElMessage.success("添加成功");
      }
      dialogVisible.value = false;
      // 重新加载数据
      await loadWords();
    } catch (error) {
      ElMessage.error("操作失败，请重试");
      console.error("操作失败:", error);
    }
  });
};

// 删除单词
const handleDelete = (idx) => {
  const word = words.value[idx];
  ElMessageBox.confirm("确定要删除该单词吗？", "提示", {
    type: "warning",
    confirmButtonText: "删除",
    cancelButtonText: "取消",
  }).then(async () => {
    try {
      await deleteWord(word.id);
      ElMessage.success("删除成功");
      // 重新加载数据
      await loadWords();
    } catch (error) {
      ElMessage.error("删除失败，请重试");
      console.error("删除失败:", error);
    }
  });
};

// 查询按钮点击时触发
const doSearch = async () => {
  await loadWords();
};

// 清空按钮点击时触发，重置搜索框
const clearSearch = async () => {
  searchText.value = "";
  await loadWords();
};

// 监听搜索文本变化，自动搜索
const debouncedSearch = ref(null);
const handleSearchChange = () => {
  if (debouncedSearch.value) {
    clearTimeout(debouncedSearch.value);
  }
  debouncedSearch.value = setTimeout(() => {
    loadWords();
  }, 300);
};

// 计算属性：直接使用从数据库获取的数据
const filteredWords = computed(() => {
  return words.value;
});
</script>

<template>
  <div class="container">
    <!-- 搜索栏，居中展示 -->
    <div class="search-bar">
      <el-input
        v-model="searchText"
        placeholder="搜索单词/谐音/释义"
        clearable
        style="width: 300px"
        @keyup.enter="doSearch"
        @input="handleSearchChange"
      />
      <el-button type="primary" @click="doSearch" style="margin-left: 12px"
        >查询</el-button
      >
      <el-button type="info" @click="clearSearch" style="margin-left: 6px"
        >清空</el-button
      >
      <el-button type="success" @click="openAdd" style="margin-left: 24px"
        >增加单词</el-button
      >
    </div>
    <!-- 单词表格，美化样式 -->
    <el-table
      v-loading="loading"
      :data="filteredWords"
      style="
        width: 100%;
        margin-top: 20px;
        border-radius: 12px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
        overflow: hidden;
      "
      :header-cell-style="{
        fontWeight: 'bold',
        fontSize: '16px',
        background: '#f5f7fa',
      }"
      :row-class-name="
        ({ rowIndex }) => (rowIndex % 2 === 1 ? 'table-row-stripe' : '')
      "
      highlight-current-row
      border
    >
      <el-table-column prop="word" label="单词" width="150" align="center" />
      <el-table-column
        prop="pinyin"
        label="谐音读法"
        width="180"
        align="center"
      />
      <el-table-column label="词性/程序释义" align="center">
        <template #default="scope">
          <span style="color: #888; margin-right: 8px">{{
            scope.row.type
          }}</span>
          {{ scope.row.meaning }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="160" align="center">
        <template #default="scope">
          <el-button
            size="small"
            type="primary"
            @click="openEdit(scope.row, scope.$index)"
            >编辑</el-button
          >
          <el-button
            size="small"
            type="danger"
            @click="handleDelete(scope.$index)"
            style="margin-left: 8px"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <!-- 新增/编辑弹窗表单 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑单词' : '新增单词'"
      width="400px"
      @close="formRef?.resetFields()"
    >
      <el-form
        :model="form"
        :rules="rules"
        ref="formRef"
        label-width="80px"
        status-icon
      >
        <el-form-item label="单词" prop="word">
          <el-input v-model="form.word" />
        </el-form-item>
        <el-form-item label="谐音" prop="pinyin">
          <el-input v-model="form.pinyin" />
        </el-form-item>
        <el-form-item label="词性" prop="type">
          <el-input v-model="form.type" />
        </el-form-item>
        <el-form-item label="释义" prop="meaning">
          <el-input v-model="form.meaning" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
/* 页面主容器样式 */
.container {
  width: 70%;
  margin-left: 15%;
  margin-right: 15%;
  margin-top: 40px;
}
/* 搜索栏居中排列 */
.search-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
}
/* 表格斑马纹行样式 */
.table-row-stripe {
  background: #f9fafc;
}
/* 表格悬浮高亮行样式 */
:deep(.el-table__row:hover) {
  background: #e6f7ff !important;
}
/* 表头加粗 */
:deep(.el-table__header th) {
  font-weight: bold !important;
  font-size: 16px;
}
</style>
