@echo off
chcp 65001 >nul
title 关闭服务

echo 正在关闭所有服务...
taskkill //F //IM node.exe >nul 2>&1
taskkill //F //IM python.exe >nul 2>&1
echo 所有服务已关闭
pause
