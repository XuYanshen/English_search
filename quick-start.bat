@echo off
chcp 65001 >nul
title English Search 快速启动

echo.
echo 🚀 快速启动 English Search 项目...
echo.

:: 启动后端服务器
echo 🔧 启动后端服务器...
start "English Search - 后端服务器" cmd /k "cd /d %cd%\server && npm run dev"

:: 等待后端启动
timeout /t 2 /nobreak >nul

:: 启动前端服务器
echo 🌐 启动前端服务器...
start "English Search - 前端服务器" cmd /k "cd /d %cd% && npm run dev"

echo.
echo ✅ 服务启动完成！
echo 📍 前端: http://localhost:616
echo 📍 后端: http://localhost:3000
echo.
echo 💡 关闭控制台窗口即可停止服务
echo.
