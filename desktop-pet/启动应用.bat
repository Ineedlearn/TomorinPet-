@echo off
chcp 65001 > nul
title Tomorin 桌面宠物
echo 🐧 正在启动 Tomorin 桌面宠物...
echo.
npm start
if errorlevel 1 (
    echo.
    echo ❌ 启动失败，请检查错误信息
    pause
)