const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 500,
    height: 600,
    frame: true, // 有边框的窗口
    transparent: false,
    alwaysOnTop: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
      webSecurity: true
    },
    icon: path.join(__dirname, 'renderer/icon.png')
  });

  // 加载渲染页面
  mainWindow.loadFile(path.join(__dirname, 'renderer/index.html'));

  // 开发模式下打开开发者工具
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // 设置窗口拖拽
  mainWindow.setSkipTaskbar(false);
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

// IPC 通信处理
ipcMain.handle('get-weather', async (event, city) => {
  // 这里会调用天气API
  return {
    temp: 22,
    description: '晴朗',
    humidity: 45,
    windSpeed: 12,
    weatherType: 'clear',
    city: city || '本地'
  };
});

ipcMain.handle('play-sound', async (event, soundFile) => {
  // 这里会播放声音
  console.log('Playing sound:', soundFile);
  return { success: true };
});