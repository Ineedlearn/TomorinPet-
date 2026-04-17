@echo off
chcp 65001 > nul
title 企鹅天气助手
cd /d "%~dp0"
echo Starting Penguin Weather Assistant...
echo.
npx electron electron.js
if errorlevel 1 (
    echo.
    echo Error: Could not start the application.
    echo Please ensure Node.js is installed and try again.
    pause
)