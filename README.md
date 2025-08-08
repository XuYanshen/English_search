# English Search 英语单词查找工具

## 📋 项目简介

这是一个基于 **Vue3 + Element Plus + Node.js + MySQL** 的英语单词查找工具，支持查找、增加、编辑、删除常用编程相关英语单词，适合初学者和开发者快速查阅和记忆。

**核心特性：**

- ✅ 数据持久化存储（MySQL 数据库）
- ✅ 实时搜索（支持单词、谐音、释义模糊搜索）
- ✅ 完整的增删改查功能
- ✅ 美观的用户界面（Element Plus）
- ✅ 前后端分离架构
- ✅ 自定义网站图标
- ✅ 简洁的代码结构（已清理默认模板）

## 🏗️ 技术架构

### 前端技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Element Plus** - Vue 3 的 UI 组件库
- **Axios** - HTTP 客户端，用于与后端 API 通信
- **Vite** - 前端构建工具

### 后端技术栈

- **Node.js** - JavaScript 运行环境
- **Express** - Web 应用框架
- **MySQL** - 关系型数据库
- **mysql2** - MySQL 驱动

### 🎨 自定义设计

- **自定义图标** - 使用 SVG 格式的书本图标，适合英语学习工具主题
- **简洁界面** - 移除默认 Vue.js 模板，专注于核心功能
- **开发体验** - 配置 VSCode 推荐扩展，提升开发效率

## 📁 项目结构

```
English-search/
├── src/                    # 前端源码
│   ├── api/               # API接口
│   │   └── words.js       # 单词相关API
│   ├── views/             # 页面组件
│   │   └── WordList.vue   # 主页面组件
│   ├── App.vue           # 根组件
│   └── main.js           # 入口文件
├── server/               # 后端源码
│   ├── server.js         # 服务器主文件
│   ├── package.json      # 后端依赖配置
│   └── README.md         # 后端说明文档
├── public/               # 公共静态文件
│   └── favicon.svg       # 自定义网站图标
├── .vscode/              # VSCode配置
│   └── extensions.json   # 推荐扩展配置
├── package.json          # 前端依赖配置
├── vite.config.js        # Vite配置文件
├── start.bat             # 一键启动脚本
└── README.md             # 项目说明文档
```

### 🗂️ 文件清理说明

项目已进行代码清理，删除了以下不必要的文件：

**已删除的前端文件：**

- `src/components/` - Vue.js 默认组件（HelloWorld.vue, TheWelcome.vue, WelcomeItem.vue）
- `src/components/icons/` - Vue.js 默认图标组件
- `src/assets/` - Vue.js 默认样式和资源文件

**已删除的后端文件：**

- `public/favicon.ico` - Vue.js 默认图标

**新增文件：**

- `public/favicon.svg` - 自定义网站图标（书本样式，适合英语学习工具）
- `.vscode/extensions.json` - VSCode 开发环境推荐扩展

## 🚀 快速开始

### 环境要求

- Node.js 16+
- MySQL 8.0+
- 确保 MySQL 服务运行在 localhost:3306

### 1. 克隆项目

```bash
git clone <项目地址>
cd English-search
```

### 2. 安装依赖

```bash
# 安装前端依赖
npm install

# 安装后端依赖
cd server
npm install
cd ..
```

### 3. 配置数据库

确保 MySQL 服务运行，并使用以下配置：

- **主机**: localhost
- **端口**: 3306
- **用户名**: root
- **密码**: 1234

### 4. 启动项目

#### 方法一：使用启动脚本（推荐）

**完整启动脚本**（包含环境检查和依赖安装）：
```bash
start.bat
```

**快速启动脚本**（跳过检查，直接启动）：
```bash
quick-start.bat
```

#### 方法二：手动启动

```bash
# 启动后端服务器
cd server
npm run dev

# 新开一个终端，启动前端服务器
npm run dev
```

### 5. 停止服务

- **方式一**：直接关闭对应的控制台窗口
- **方式二**：运行 `stop.bat` 脚本一键停止所有服务
- **方式三**：在控制台中按 `Ctrl+C` 停止当前服务

### 5. 访问应用

- **前端地址**: http://localhost:616 (用户界面，提供网页交互)
- **后端 API**: http://localhost:3000 (数据接口，提供增删改查服务)

## 📊 数据库设计

### words 表结构

| 字段名     | 类型         | 说明       | 约束                        |
| ---------- | ------------ | ---------- | --------------------------- |
| id         | INT          | 主键，自增 | PRIMARY KEY, AUTO_INCREMENT |
| word       | VARCHAR(100) | 单词       | NOT NULL                    |
| pinyin     | VARCHAR(200) | 谐音读法   | -                           |
| type       | VARCHAR(50)  | 词性       | -                           |
| meaning    | TEXT         | 释义       | -                           |
| created_at | TIMESTAMP    | 创建时间   | DEFAULT CURRENT_TIMESTAMP   |
| updated_at | TIMESTAMP    | 更新时间   | ON UPDATE CURRENT_TIMESTAMP |

## 🔌 API 接口文档

### 基础信息

- **基础 URL**: http://localhost:3000/api
- **数据格式**: JSON
- **请求方法**: GET, POST, PUT, DELETE

### 接口列表

#### 1. 获取单词列表

- **URL**: `GET /api/words`
- **参数**:
  - `search` (可选): 搜索关键词
- **响应**: 单词数组

#### 2. 添加新单词

- **URL**: `POST /api/words`
- **参数**:
  ```json
  {
    "word": "单词",
    "pinyin": "谐音",
    "type": "词性",
    "meaning": "释义"
  }
  ```
- **响应**: 新创建的单词对象

#### 3. 更新单词

- **URL**: `PUT /api/words/:id`
- **参数**: 同添加单词
- **响应**: 更新后的单词对象

#### 4. 删除单词

- **URL**: `DELETE /api/words/:id`
- **响应**: 成功消息

#### 5. 测试数据库连接

- **URL**: `GET /api/test`
- **响应**: 连接状态

## 🛠️ 开发流程

### 前端开发流程

1. **组件设计**: 使用 Vue 3 Composition API
2. **数据管理**: 通过 API 与后端通信
3. **状态管理**: 使用 Vue 的响应式系统
4. **UI 构建**: 基于 Element Plus 组件库

### 后端开发流程

1. **数据库设计**: 设计表结构和关系
2. **API 设计**: 定义 RESTful 接口
3. **业务逻辑**: 实现 CRUD 操作
4. **错误处理**: 统一的错误处理机制

### 数据流程

```
用户操作 → 前端组件 → API调用 → 后端处理 → 数据库操作 → 返回结果 → 前端更新
```

## 📝 代码规范

### 前端规范

- 使用 Vue 3 Composition API
- 组件名使用 PascalCase
- 文件名使用 kebab-case
- 使用 ES6+语法

### 后端规范

- 使用 async/await 处理异步操作
- 统一的错误处理
- RESTful API 设计
- 清晰的代码注释

## 🔧 配置文件说明

### vite.config.js

```javascript
export default {
  plugins: [vue()],
  server: {
    port: 616, // 前端开发服务器端口
  },
};
```

### server/server.js

```javascript
const PORT = 3000; // 后端服务器端口
const dbConfig = {
  host: "localhost",
  port: 3306,
  user: "root",
  password: "1234",
};
```

## 🚀 部署说明

### 开发环境

- 前端: http://localhost:616
- 后端: http://localhost:3000
- 数据库: localhost:3306

### 生产环境

- 需要配置环境变量
- 使用 PM2 管理 Node.js 进程
- 配置 Nginx 反向代理
- 使用 HTTPS

## 🎯 项目优化

### 代码清理

项目已进行深度清理，移除了所有不必要的文件：

1. **删除 Vue.js 默认模板** - 移除 HelloWorld、TheWelcome 等默认组件
2. **删除默认样式** - 移除 base.css、main.css 等默认样式文件
3. **删除默认图标** - 移除 Vue.js 默认 logo
4. **添加自定义图标** - 使用适合英语学习工具的书本图标
5. **配置开发环境** - 添加 VSCode 推荐扩展配置

### 优化效果

- **代码更简洁** - 只保留核心功能代码
- **维护更容易** - 减少不必要的文件
- **主题更统一** - 自定义图标符合项目主题
- **开发体验更好** - 配置了合适的开发工具

## 🐛 常见问题

### 1. 数据库连接失败

- 检查 MySQL 服务是否启动
- 确认数据库配置是否正确
- 检查防火墙设置

### 2. 前端无法访问后端

- 确认后端服务器是否启动
- 检查 CORS 配置
- 验证 API 地址是否正确

### 3. 端口被占用

- 修改配置文件中的端口号
- 或者关闭占用端口的程序

## 📞 技术支持

如有问题，请检查：

1. 控制台错误信息
2. 网络连接状态
3. 数据库连接状态
4. 端口占用情况

---

**项目版本**: 1.1.0  
**最后更新**: 2024 年 12 月  
**开发者**: AI Assistant  
**更新内容**:

- 🧹 代码清理：移除 Vue.js 默认模板和样式
- 🎨 自定义图标：添加适合英语学习工具的书本图标
- ⚙️ 开发环境：配置 VSCode 推荐扩展
- 📝 文档更新：完善项目说明和结构说明
