@echo off
chcp 65001 >nul
title 特价机票发现平台

echo ========================================
echo    特价机票发现平台 - 一键启动
echo ========================================
echo.

:: 启动飞猪爬虫API服务
echo [1/2] 启动飞猪API服务 (端口 8000)...
start "Fliggy API" cmd /k "cd /d %~dp0\backend && python fliggy_scraper.py"

:: 等待API服务启动
timeout /t 3 /nobreak >nul

:: 启动前端开发服务器
echo [2/2] 启动前端服务 (端口 5173)...
start "Frontend Dev" cmd /k "cd /d %~dp0\frontend && npm run dev"

echo.
echo ========================================
echo    服务已启动
echo    - 飞猪API: http://localhost:8000
echo    - 前端页面: http://localhost:5173
echo ========================================
echo.
echo 关闭时请关闭所有命令窗口
pause
