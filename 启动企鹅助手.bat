@echo off
chcp 65001 > nul
echo ========================================
echo    🐧 企鹅天气桌面助手启动程序
echo ========================================
echo.

REM 设置应用缓存目录
set APP_CACHE_DIR=%USERPROFILE%\AppData\Local\TomorinPet
if not exist "%APP_CACHE_DIR%" mkdir "%APP_CACHE_DIR%"

REM 检查前端是否已构建
if not exist "app\frontend\dist\index.html" (
    echo 📦 前端未构建，正在构建中...
    echo    这可能需要几分钟时间...
    echo.
    cd app\frontend
    call npm run build
    if errorlevel 1 (
        echo.
        echo ❌ 构建失败，请检查错误信息
        pause
        exit /b 1
    )
    cd ..\..
    echo ✅ 前端构建完成
    echo.
)

echo 🚀 启动 Electron 应用...
echo.
npm run electron:dev

if errorlevel 1 (
    echo.
    echo ❌ 启动失败，请检查错误信息
    pause
)

pause