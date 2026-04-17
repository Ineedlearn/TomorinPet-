@echo off
echo 正在启动企鹅天气桌面助手...
echo.

REM 检查前端是否已构建
if not exist "app\frontend\dist\index.html" (
    echo 前端未构建，正在构建中...
    cd app\frontend
    call npm run build
    cd ..\..
)

REM 启动 Electron
echo 启动 Electron 应用...
npm run electron:dev

pause