// 【执行顺序 14】API 模块加载
// 引入 axios 库，用于发送 HTTP 请求
import axios from 'axios';

// API 基础地址配置
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * 【执行顺序 15】创建 axios 实例
 * 配置基础 URL 和超时时间，用于统一管理 API 请求
 */
const api = axios.create({
  baseURL: API_BASE_URL,    // 设置基础 URL，所有请求都会基于此地址
  timeout: 5000,            // 设置请求超时时间为 5 秒
});

/**
 * 【执行顺序 16】获取单词列表函数
 * @param {string} search - 搜索关键词，可选参数，默认为空字符串
 * @returns {Promise<Array>} 返回单词数组
 * @description 支持按单词、谐音、释义进行模糊搜索
 */
export const getWords = async (search = '') => {
  try {
    // 【执行顺序 17】发送 HTTP 请求到后端
    const response = await api.get('/words', {
      params: { search }  // 将搜索参数作为查询字符串传递
    });
    return response.data;  // 返回响应数据
  } catch (error) {
    console.error('❌ 获取单词失败:', error);
    throw error;  // 重新抛出错误，让调用者处理
  }
};

/**
 * 添加新单词
 * @param {Object} wordData - 单词数据对象
 * @param {string} wordData.word - 单词（必填）
 * @param {string} wordData.pinyin - 谐音读法
 * @param {string} wordData.type - 词性
 * @param {string} wordData.meaning - 释义
 * @returns {Promise<Object>} 返回新创建的单词对象（包含ID）
 * @description 向数据库添加一个新的单词记录
 */
export const addWord = async (wordData) => {
  try {
    // 发送 POST 请求到 /words 端点，传递单词数据
    const response = await api.post('/words', wordData);
    return response.data;  // 返回新创建的单词信息
  } catch (error) {
    console.error('❌ 添加单词失败:', error);
    throw error;  // 重新抛出错误，让调用者处理
  }
};

/**
 * 更新单词信息
 * @param {number|string} id - 单词的唯一标识符
 * @param {Object} wordData - 要更新的单词数据对象
 * @param {string} wordData.word - 单词（必填）
 * @param {string} wordData.pinyin - 谐音读法
 * @param {string} wordData.type - 词性
 * @param {string} wordData.meaning - 释义
 * @returns {Promise<Object>} 返回更新后的单词对象
 * @description 根据ID更新指定单词的信息
 */
export const updateWord = async (id, wordData) => {
  try {
    // 发送 PUT 请求到 /words/{id} 端点，传递更新的数据
    const response = await api.put(`/words/${id}`, wordData);
    return response.data;  // 返回更新后的单词信息
  } catch (error) {
    console.error('❌ 更新单词失败:', error);
    throw error;  // 重新抛出错误，让调用者处理
  }
};

/**
 * 删除单词
 * @param {number|string} id - 要删除的单词的唯一标识符
 * @returns {Promise<Object>} 返回删除操作的结果信息
 * @description 根据ID删除指定的单词记录
 */
export const deleteWord = async (id) => {
  try {
    // 发送 DELETE 请求到 /words/{id} 端点
    const response = await api.delete(`/words/${id}`);
    return response.data;  // 返回删除操作的结果
  } catch (error) {
    console.error('❌ 删除单词失败:', error);
    throw error;  // 重新抛出错误，让调用者处理
  }
};

/**
 * 测试数据库连接
 * @returns {Promise<Object>} 返回连接状态信息
 * @description 用于检查后端服务器和数据库连接是否正常
 */
export const testConnection = async () => {
  try {
    // 发送 GET 请求到 /test 端点，测试连接状态
    const response = await api.get('/test');
    return response.data;  // 返回连接状态信息
  } catch (error) {
    console.error('❌ 测试连接失败:', error);
    throw error;  // 重新抛出错误，让调用者处理
  }
};