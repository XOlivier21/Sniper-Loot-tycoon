const { contextBridge, ipcRenderer } = require('electron');

// Exposer les APIs au renderer process de manière sécurisée
contextBridge.exposeInMainWorld('sniperAPI', {
  // Sniper controls
  startSniper: () => ipcRenderer.invoke('sniper:start'),
  stopSniper: () => ipcRenderer.invoke('sniper:stop'),
  getStats: () => ipcRenderer.invoke('sniper:stats'),

  // Config management
  loadConfig: () => ipcRenderer.invoke('config:load'),
  saveConfig: (config) => ipcRenderer.invoke('config:save', config),

  // Criteria management
  addCriteria: (criterion) => ipcRenderer.invoke('criteria:add', criterion),
  removeCriteria: (index) => ipcRenderer.invoke('criteria:remove', index),

  // Calibration
  startCalibration: () => ipcRenderer.invoke('sniper:calibrate'),

  // Logging
  onBackendLog: (callback) => ipcRenderer.on('backend-log', (event, msg, type) => callback(msg, type)),
  log: (message) => console.log(message),
  error: (message) => console.error(message)
});
