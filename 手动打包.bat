@echo off
chcp 65001 > nul
echo ========================================
echo    🐧 企鹅助手手动打包程序
echo ========================================
echo.

REM 检查前端是否已构建
if not exist "app\frontend\dist\index.html" (
    echo 📦 前端未构建，正在构建中...
    cd app\frontend
    call npm run build
    cd ..\..
    echo ✅ 前端构建完成
    echo.
)

REM 创建发布目录
if not exist "release" mkdir release

REM 创建应用目录
if not exist "release\企鹅天气助手" mkdir "release\企鹅天气助手"

REM 复制必要文件
echo 📋 复制应用文件...
xcopy /Y electron.js "release\企鹅天气助手\" > nul
xcopy /Y preload.js "release\企鹅天气助手\" > nul
xcopy /Y package.json "release\企鹅天气助手\" > nul

REM 复制前端构建文件
xcopy /E /I /Y "app\frontend\dist" "release\企鹅天气助手\frontend" > nul

REM 复制依赖模块
xcopy /E /I /Y "node_modules\electron-store" "release\企鹅天气助手\node_modules\electron-store" > nul

REM 创建启动脚本
echo 📝 创建启动脚本...
(
echo @echo off
echo chcp 65001 ^> nul
echo title 企鹅天气助手
echo cd /d "%%~dp0"
echo npm install electron-store 2^> nul
echo npx electron electron.js
) > "release\企鹅天气助手\启动企鹅助手.bat"

REM 创建安装说明
(
echo # 企鹅天气助手 v1.0.0 🐧
echo.
echo ## 使用方法
echo.
echo 1. **首次使用**：双击 "启动企鹅助手.bat"
echo 2. **系统要求**：需要安装 Node.js（建议 v16+）
echo 3. **首次启动**：会自动下载必要的依赖（可能需要几分钟）
echo.
echo ## 功能特色
echo.
echo - 🌤️ 实时天气显示
echo - 🎵 点击企鹅播放语音
echo - 🎽 天气配件自动变化
echo - ✨ 粒子特效动画
echo - 🎨 深夜蓝主题
echo.
echo ## 互动提示
echo.
echo - 点击企鹅：播放语音 + 显示随机台词
echo - 企鹅配件会根据天气变化
echo - 可拖拽窗口调整位置
echo.
echo ## 系统要求
echo.
echo - Windows 10/11
echo - Node.js v16 或更高版本
echo - 稳定的网络连接
echo.
echo ## 故障排除
echo.
echo 如遇问题：
echo 1. 确保网络连接正常
echo 2. 检查 Node.js 是否正确安装
echo 3. 尝试重新双击启动脚本
echo.
echo 🐧 享受你的企鹅天气助手！
) > "release\企鹅天气助手\使用说明.txt"

echo ✅ 打包完成！
echo.
echo 📦 应用文件位于：release\企鹅天气助手\
echo.
echo 🚀 使用方法：
echo    1. 将整个 "企鹅天气助手" 文件夹复制到任意位置
echo    2. 双击 "启动企鹅助手.bat" 启动应用
echo.

pause