const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 600,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // 加载测试页面
  mainWindow.loadFile(path.join(__dirname, 'test.html'));
}

app.whenReady().then(createWindow);