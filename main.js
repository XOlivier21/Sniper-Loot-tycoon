const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const SniperLogic = require('./sniper-logic');

let mainWindow;
let sniper = null;

// Créer la fenêtre principale
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      enableRemoteModule: false,
      sendSync: false,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('index.html');

  // Ouvrir DevTools en développement (dé-commenter si besoin)
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Initialiser Electron
app.on('ready', createWindow);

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

// ==================== IPC Handlers ====================

// Initialiser le sniper
ipcMain.handle('sniper:init', async () => {
  try {
    sniper = new SniperLogic('./config.json');
    await sniper.initialize();
    return { success: true, message: 'Sniper initialisé avec succès' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Démarrer le sniper
ipcMain.handle('sniper:start', async () => {
  try {
    if (!sniper) {
      await sniper.initialize();
    }
    sniper.start();
    return { success: true, message: 'Sniper démarré' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Arrêter le sniper
ipcMain.handle('sniper:stop', async () => {
  try {
    if (sniper) {
      sniper.stop();
    }
    return { success: true, message: 'Sniper arrêté' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Obtenir les statistiques
ipcMain.handle('sniper:stats', async () => {
  try {
    if (sniper) {
      return { success: true, stats: sniper.getStats() };
    }
    return { success: false, error: 'Sniper non initialisé' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Charger la configuration
ipcMain.handle('config:load', async () => {
  try {
    if (sniper) {
      sniper.loadConfig();
      return { success: true, config: sniper.config };
    }
    return { success: false, error: 'Sniper non initialisé' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Sauvegarder la configuration
ipcMain.handle('config:save', async (event, newConfig) => {
  try {
    if (sniper) {
      sniper.saveConfig(newConfig);
      return { success: true, message: 'Configuration sauvegardée' };
    }
    return { success: false, error: 'Sniper non initialisé' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Ajouter un critère
ipcMain.handle('criteria:add', async (event, criterion) => {
  try {
    if (sniper) {
      sniper.config.criteria.push(criterion);
      sniper.saveConfig(sniper.config);
      return { success: true, criteria: sniper.config.criteria };
    }
    return { success: false, error: 'Sniper non initialisé' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Supprimer un critère
ipcMain.handle('criteria:remove', async (event, index) => {
  try {
    if (sniper) {
      sniper.config.criteria.splice(index, 1);
      sniper.saveConfig(sniper.config);
      return { success: true, criteria: sniper.config.criteria };
    }
    return { success: false, error: 'Sniper non initialisé' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
