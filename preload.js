const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  getVersions: () => ipcRenderer.invoke('get-versions'),
  onAppVersion: (callback) => ipcRenderer.on('app-version', callback),
  removeListener: (channel, callback) => ipcRenderer.removeListener(channel, callback),
});