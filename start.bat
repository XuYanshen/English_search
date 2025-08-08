@echo off
chcp 65001 >nul
title English Search 项目启动器

echo.
echo ========================================
echo    🚀 English Search 项目启动器
echo ========================================
echo.

:: 检查 Node.js 是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误：未检测到 Node.js，请先安装 Node.js
    echo 下载地址：https://nodejs.org/
    pause
    exit /b 1
)

:: 检查是否在正确的目录
if not exist "package.json" (
    echo ❌ 错误：请在项目根目录下运行此脚本
    pause
    exit /b 1
)

echo ✅ 环境检查通过
echo.

:: 安装前端依赖（如果需要）
if not exist "node_modules" (
    echo 📦 正在安装前端依赖...
    npm install
    if errorlevel 1 (
        echo ❌ 前端依赖安装失败
        pause
        exit /b 1
    )
)

:: 安装后端依赖（如果需要）
if not exist "server\node_modules" (
    echo 📦 正在安装后端依赖...
    cd server
    npm install
    if errorlevel 1 (
        echo ❌ 后端依赖安装失败
        pause
        exit /b 1
    )
    cd ..
)

echo.
echo 🎯 启动服务...
echo.

:: 启动后端服务器
echo 🔧 启动后端服务器 (端口: 3000)...
start "English Search - 后端服务器" cmd /k "cd /d %cd%\server && echo 后端服务器启动中... && npm run dev"

:: 等待后端启动
echo ⏳ 等待后端服务器启动...
timeout /t 3 /nobreak >nul

:: 启动前端服务器
echo 🌐 启动前端服务器 (端口: 616)...
start "English Search - 前端服务器" cmd /k "cd /d %cd% && echo 前端服务器启动中... && npm run dev"

echo.
echo ========================================
echo    ✅ 项目启动完成！
echo ========================================
echo.
echo 📍 访问地址：
echo    🌐 前端: http://localhost:616
echo    🔧 后端: http://localhost:3000
echo.
echo 💡 提示：
echo    • 关闭对应的控制台窗口即可停止服务
echo    • 前端和后端可以独立启动/停止
echo    • 按 Ctrl+C 可以停止当前服务
echo.
echo 🎉 开始使用 English Search 吧！
echo.
pause
