// 【执行顺序 19】后端服务器启动 - 模块加载
const express = require('express');        // Express.js 框架，用于创建 Web 服务器
const cors = require('cors');              // CORS 中间件，允许跨域请求
const mysql = require('mysql2/promise');   // MySQL 数据库驱动，支持 Promise 和异步操作

// 【执行顺序 20】创建 Express 应用实例
const app = express();
const PORT = 3000;                         // 服务器端口号

// 配置中间件
app.use(cors());                           // 启用 CORS，允许前端跨域访问
app.use(express.json());                   // 解析 JSON 格式的请求体

// MySQL 数据库连接配置
const dbConfig = {
  host: 'localhost',                       // 数据库主机地址
  port: 3306,                              // MySQL 默认端口
  user: 'root',                            // 数据库用户名
  password: '1234'                         // 数据库密码
};

/**
 * 初始化数据库
 * 创建数据库、表结构，并建立连接池
 */
async function initDatabase() {
  try {
    // 第一步：创建初始连接池（不指定数据库，用于创建数据库）
    const initialPool = mysql.createPool(dbConfig);
    const connection = await initialPool.getConnection();
    
    // 第二步：创建数据库（如果不存在）
    await connection.execute('CREATE DATABASE IF NOT EXISTS english_search');
    connection.release();                   // 释放连接
    await initialPool.end();                // 关闭初始连接池
    
    // 第三步：创建正式连接池，指定数据库名称
    global.pool = mysql.createPool({
      ...dbConfig,
      database: 'english_search'            // 指定要使用的数据库
    });
    
    // 第四步：获取新的连接，用于创建表结构
    const newConnection = await global.pool.getConnection();
    
    // 第五步：创建单词表（如果不存在）
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS words (
        id INT AUTO_INCREMENT PRIMARY KEY,  -- 主键，自动递增
        word VARCHAR(100) NOT NULL,         -- 单词，必填字段
        pinyin VARCHAR(200),                -- 谐音读法
        type VARCHAR(50),                   -- 词性
        meaning TEXT,                       -- 释义
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,           -- 创建时间
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP  -- 更新时间
      )
    `;
    
    await newConnection.execute(createTableSQL);
    
    newConnection.release();                // 释放连接
    console.log('✅ 数据库初始化完成');
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error);
  }
}

// ==================== API 路由定义 ====================

/**
 * 【执行顺序 23】获取单词列表 API 路由
 * GET /api/words
 * 支持搜索功能：可以按单词、谐音、释义进行模糊搜索
 */
app.get('/api/words', async (req, res) => {
  try {
    const { search } = req.query;          // 获取搜索参数
    let sql = 'SELECT * FROM words';       // 基础查询语句
    let params = [];                       // 查询参数数组
    
    // 如果有搜索关键词，添加搜索条件
    if (search) {
      sql += ' WHERE word LIKE ? OR pinyin LIKE ? OR meaning LIKE ?';
      const searchTerm = `%${search}%`;    // 使用模糊匹配
      params = [searchTerm, searchTerm, searchTerm];  // 在三个字段中搜索
    }
    
    sql += ' ORDER BY created_at DESC';    // 按创建时间倒序排列
    
    // 【执行顺序 24】执行数据库查询
    const [rows] = await global.pool.execute(sql, params);
    // 【执行顺序 25】返回查询结果给前端
    res.json(rows);                        // 返回查询结果
  } catch (error) {
    console.error('❌ 获取单词失败:', error);
    res.status(500).json({ error: '获取数据失败' });
  }
});

/**
 * 添加新单词
 * POST /api/words
 * 接收单词信息并插入数据库
 */
app.post('/api/words', async (req, res) => {
  try {
    const { word, pinyin, type, meaning } = req.body;  // 从请求体中获取数据
    
    // 数据验证：单词不能为空
    if (!word) {
      return res.status(400).json({ error: '单词不能为空' });
    }
    
    // 执行插入操作
    const sql = 'INSERT INTO words (word, pinyin, type, meaning) VALUES (?, ?, ?, ?)';
    const [result] = await global.pool.execute(sql, [word, pinyin, type, meaning]);
    
    // 返回新创建的单词信息
    res.json({ 
      id: result.insertId,     // 新插入记录的ID
      word, 
      pinyin, 
      type, 
      meaning 
    });
  } catch (error) {
    console.error('❌ 添加单词失败:', error);
    res.status(500).json({ error: '添加数据失败' });
  }
});

/**
 * 更新单词信息
 * PUT /api/words/:id
 * 根据ID更新指定单词的信息
 */
app.put('/api/words/:id', async (req, res) => {
  try {
    const { id } = req.params;             // 从URL参数中获取单词ID
    const { word, pinyin, type, meaning } = req.body;  // 从请求体中获取更新数据
    
    // 数据验证：单词不能为空
    if (!word) {
      return res.status(400).json({ error: '单词不能为空' });
    }
    
    // 执行更新操作
    const sql = 'UPDATE words SET word = ?, pinyin = ?, type = ?, meaning = ? WHERE id = ?';
    const [result] = await global.pool.execute(sql, [word, pinyin, type, meaning, id]);
    
    // 检查是否成功更新（affectedRows为0表示没有找到匹配的记录）
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: '单词不存在' });
    }
    
    // 返回更新后的单词信息
    res.json({ id, word, pinyin, type, meaning });
  } catch (error) {
    console.error('❌ 更新单词失败:', error);
    res.status(500).json({ error: '更新数据失败' });
  }
});

/**
 * 删除单词
 * DELETE /api/words/:id
 * 根据ID删除指定的单词
 */
app.delete('/api/words/:id', async (req, res) => {
  try {
    const { id } = req.params;             // 从URL参数中获取单词ID
    
    // 执行删除操作
    const sql = 'DELETE FROM words WHERE id = ?';
    const [result] = await global.pool.execute(sql, [id]);
    
    // 检查是否成功删除（affectedRows为0表示没有找到匹配的记录）
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: '单词不存在' });
    }
    
    // 返回删除成功消息
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('❌ 删除单词失败:', error);
    res.status(500).json({ error: '删除数据失败' });
  }
});

/**
 * 测试数据库连接
 * GET /api/test
 * 用于检查数据库连接是否正常
 */
app.get('/api/test', async (req, res) => {
  try {
    // 尝试获取数据库连接
    const connection = await global.pool.getConnection();
    connection.release();                   // 立即释放连接
    
    // 返回连接成功信息
    res.json({ 
      message: '数据库连接正常', 
      timestamp: new Date().toISOString()  // 当前时间戳
    });
  } catch (error) {
    console.error('❌ 数据库连接测试失败:', error);
    res.status(500).json({ error: '数据库连接失败' });
  }
});

// ==================== 服务器启动和关闭 ====================

/**
 * 【执行顺序 21】启动服务器
 * 监听指定端口，初始化数据库，并输出启动信息
 */
app.listen(PORT, async () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log('📊 正在初始化数据库...');
  // 【执行顺序 22】初始化数据库
  await initDatabase();                     // 初始化数据库
  console.log('✅ 服务器启动完成');
});

/**
 * 优雅关闭服务器
 * 监听 SIGINT 信号（Ctrl+C），确保数据库连接正确关闭
 */
process.on('SIGINT', async () => {
  console.log('\n🛑 正在关闭服务器...');
  
  // 如果数据库连接池存在，则关闭它
  if (global.pool) {
    await global.pool.end();
    console.log('✅ 数据库连接已关闭');
  }
  
  console.log('👋 服务器已关闭');
  process.exit(0);                          // 正常退出程序
}); 