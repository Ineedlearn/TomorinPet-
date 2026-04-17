const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 600,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#1e1b4b', // 深蓝背景
    frame: true, // 保持窗口边框
    titleBarStyle: 'default',
    icon: path.join(__dirname, 'app/frontend/public/penguin.jpg'), // 设置窗口图标
  });

  // 加载构建好的前端文件
  mainWindow.loadFile(path.join(__dirname, 'app/frontend/dist/index.html'));

  // 开发模式下打开开发者工具（调试用）
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // 设置窗口可拖动（无边框窗口功能）
  mainWindow.setAlwaysOnTop(true); // 总是在最前面
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC 通信示例
ipcMain.on('app-version', (event) => {
  event.reply('app-version', app.getVersion());
});