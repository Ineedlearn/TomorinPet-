@echo off
chcp 65001 > nul
set NODE_ENV=development
echo Starting Penguin Assistant with DevTools...
echo.
npm run electron:dev
pause