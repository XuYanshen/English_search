@echo off
chcp 65001 >nul
title English Search 项目停止器

echo.
echo ========================================
echo    🛑 English Search 项目停止器
echo ========================================
echo.

echo 🔍 正在查找并停止相关进程...

:: 停止前端开发服务器 (Vite)
taskkill /f /im node.exe /fi "WINDOWTITLE eq English Search - 前端服务器*" >nul 2>&1
taskkill /f /im node.exe /fi "WINDOWTITLE eq *Vite*" >nul 2>&1

:: 停止后端服务器 (Express)
taskkill /f /im node.exe /fi "WINDOWTITLE eq English Search - 后端服务器*" >nul 2>&1
taskkill /f /im node.exe /fi "WINDOWTITLE eq *nodemon*" >nul 2>&1

:: 停止端口 616 和 3000 上的进程
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :616') do (
    taskkill /f /pid %%a >nul 2>&1
)

for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000') do (
    taskkill /f /pid %%a >nul 2>&1
)

echo.
echo ✅ 所有服务已停止
echo.
echo 📍 已停止的服务：
echo    🌐 前端服务器 (端口: 616)
echo    🔧 后端服务器 (端口: 3000)
echo.
echo 💡 提示：
echo    • 如果仍有进程未停止，请手动关闭对应的控制台窗口
echo    • 下次启动时请运行 start.bat
echo.
pause
