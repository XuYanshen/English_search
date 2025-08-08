# English Search 后端服务器

## 项目简介

这是一个基于 Node.js + Express + MySQL 的后端服务器，为英语单词查找工具提供数据存储和 API 服务。

### 为什么使用 JavaScript 而不是 Java？

这是一个**全栈 JavaScript 项目**，采用前后端分离架构：

1. **前端部分** (`src/` 目录)：

   - 使用 Vue.js 框架
   - 包含组件、视图、API 调用等前端代码

2. **后端部分** (`server/` 目录)：
   - 使用 Node.js + Express.js
   - 提供 RESTful API 接口
   - 连接 MySQL 数据库

#### 选择 JavaScript 全栈开发的优势：

- **语言统一**：前后端都使用 JavaScript，减少学习成本
- **开发效率高**：Node.js 生态系统丰富，开发速度快
- **社区活跃**：npm 包管理器有大量现成的库
- **非阻塞 I/O**：适合处理大量并发请求
- **事件驱动**：性能优秀
- **轻量级**：启动快速，资源占用少

## 技术栈

- **Node.js**: 运行环境
- **Express**: Web 框架
- **MySQL**: 数据库
- **mysql2**: MySQL 驱动
- **CORS**: 跨域支持

## 数据库配置

- **主机**: localhost
- **端口**: 3306
- **用户名**: root
- **密码**: 1234
- **数据库名**: english_search

## 安装和运行

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 确保 MySQL 服务运行

确保你的 MySQL 服务已经启动，并且可以使用以下配置连接：

- 主机: localhost
- 端口: 3306
- 用户名: root
- 密码: 1234

### 3. 启动服务器

```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

服务器将在 http://localhost:3000 启动。

## 自动初始化

服务器启动时会自动：

1. 创建数据库（如果不存在）
2. 创建表（如果不存在）
3. 插入初始数据（如果表为空）

## API 接口说明

### 单词管理接口

- **GET** `/api/words` - 获取单词列表（支持搜索参数）
- **POST** `/api/words` - 添加新单词
- **PUT** `/api/words/:id` - 更新指定单词
- **DELETE** `/api/words/:id` - 删除指定单词

### 数据库连接测试

- **GET** `/api/test` - 测试数据库连接状态

### 示例请求

```bash
# 获取所有单词
GET http://localhost:3000/api/words

# 搜索单词
GET http://localhost:3000/api/words?search=import

# 添加新单词
POST http://localhost:3000/api/words
Content-Type: application/json

{
  "word": "example",
  "pinyin": "伊格赞普",
  "type": "名词",
  "meaning": "例子、示例"
}
```

## 端口说明

- **后端服务器**: 3000 端口
- **前端服务器**: 616 端口（由前端项目配置）
- **MySQL 数据库**: 3306 端口

## 项目架构说明

### 文件结构

```
English-search/
├── src/                    # 前端代码 (Vue.js)
│   ├── api/               # 前端API调用
│   ├── views/             # 页面视图
│   ├── App.vue           # 根组件
│   └── main.js           # 入口文件
├── server/                # 后端代码 (Node.js)
│   ├── server.js          # 主服务器文件
│   ├── package.json       # 后端依赖配置
│   └── README.md          # 后端文档
├── public/                # 公共静态文件
│   └── favicon.svg        # 自定义网站图标
├── .vscode/               # VSCode配置
│   └── extensions.json    # 推荐扩展配置
├── package.json           # 前端依赖配置
├── vite.config.js         # Vite配置文件
└── README.md              # 项目说明文档
```

### 🗂️ 项目清理说明

项目已进行代码清理，删除了以下不必要的文件：

**已删除的前端文件：**

- `src/components/` - Vue.js 默认组件（HelloWorld.vue, TheWelcome.vue, WelcomeItem.vue）
- `src/components/icons/` - Vue.js 默认图标组件
- `src/assets/` - Vue.js 默认样式和资源文件

**已删除的静态文件：**

- `public/favicon.ico` - Vue.js 默认图标

**新增文件：**

- `public/favicon.svg` - 自定义网站图标（书本样式，适合英语学习工具）
- `.vscode/extensions.json` - VSCode 开发环境推荐扩展

### 技术架构

- **前端**: Vue.js + Vite (端口: 616)
- **后端**: Node.js + Express (端口: 3000)
- **数据库**: MySQL (端口: 3306)
- **通信**: RESTful API + CORS

## 注意事项

1. 确保 MySQL 服务正在运行
2. 确保数据库配置正确
3. 如果修改数据库配置，请更新 `server.js` 中的 `dbConfig` 对象
4. 前端项目运行在 616 端口，确保 CORS 配置正确
5. 这是一个全栈 JavaScript 项目，前后端都使用 JavaScript 语言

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

## 📝 版本信息

**项目版本**: 1.1.0  
**最后更新**: 2024 年 12 月  
**更新内容**:

- 🧹 代码清理：移除 Vue.js 默认模板和样式
- 🎨 自定义图标：添加适合英语学习工具的书本图标
- ⚙️ 开发环境：配置 VSCode 推荐扩展
- 📝 文档更新：完善项目说明和结构说明
