const { app, BrowserWindow, ipcMain, globalShortcut, screen } = require('electron');
const path = require('path');
const SniperLogic = require('./sniper-logic');

let mainWindow;
let calibrationWindow = null;
let sniper = null;
let isSniperRunning = false;

// Créer la fenêtre principale
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 850,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      enableRemoteModule: false,
      sendSync: false,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('index.html');
  mainWindow.setAlwaysOnTop(true); // Optionnel si tu veux qu'elle reste visible

  // Ouvrir DevTools en développement (dé-commenter si besoin)
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

async function getSniper() {
  if (!sniper) {
    sniper = new SniperLogic('./config.json');
    sniper.onLog = (msg, type) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('backend-log', msg, type);
      }
    };
    await sniper.initialize();
  }
  return sniper;
}

async function handleStartSniper() {
  if (isSniperRunning) return { success: false, error: 'Sniper is already running' };
  try {
    const s = await getSniper();
    isSniperRunning = true;
    s.start();
    return { success: true, message: 'Sniper started' };
  } catch (error) {
    isSniperRunning = false;
    return { success: false, error: error.message };
  }
}

function handleStopSniper() {
  if (!isSniperRunning) return { success: false, error: 'Sniper is already stopped' };
  try {
    if (sniper) {
      sniper.stop();
    }
    isSniperRunning = false;
    return { success: true, message: 'Sniper stopped' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// Initialiser Electron
app.on('ready', createWindow);

app.on('ready', () => {
  // Enregistrer les raccourcis globaux
  globalShortcut.register('CommandOrControl+1', () => {
    handleStartSniper();
  });
  
  globalShortcut.register('CommandOrControl+2', () => {
    handleStopSniper();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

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

// Démarrer le sniper
ipcMain.handle('sniper:start', async () => {
  return await handleStartSniper();
});

// Arrêter le sniper
ipcMain.handle('sniper:stop', async () => {
  return handleStopSniper();
});

// Obtenir les statistiques
ipcMain.handle('sniper:stats', async () => {
  try {
    if (sniper) {
      return { success: true, stats: sniper.getStats(), isRunning: isSniperRunning };
    }
    return { success: false, error: 'Sniper non initialisé', isRunning: false };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Charger la configuration
ipcMain.handle('config:load', async () => {
  try {
    const s = await getSniper();
    s.loadConfig();
    
    // Restaure la liste des mods si elle a été accidentellement effacée lors d'une ancienne sauvegarde
    if (!s.config.availableMods || s.config.availableMods.length === 0) {
      s.config.availableMods = [
        "Health Increased", "Magic Resistance", "Physical Resistance",
        "Thorns Damage", "Damage Increased", "Critical Hit Damage",
        "Bonus Damage", "Maximum Health", "Life Steal",
        "Critical Hit rate", "Extra Item Rarity", "Extra Item Value",
        "Gold Drop Quantity", "Potion Drop Quantity",
        "Inventory Size"
      ];
      s.saveConfig(s.config);
    }
    
    return { success: true, config: s.config };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Sauvegarder la configuration
ipcMain.handle('config:save', async (event, newConfig) => {
  try {
    const s = await getSniper();
    // Fusionne la nouvelle config (coordonnées) avec l'ancienne (pour ne pas perdre les mods et critères)
    const mergedConfig = { ...s.config, ...newConfig };
    s.saveConfig(mergedConfig);
    return { success: true, message: 'Configuration sauvegardée' };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Ajouter un critère
ipcMain.handle('criteria:add', async (event, criterion) => {
  try {
    const s = await getSniper();
    if (!s.config.criteria) s.config.criteria = [];
    s.config.criteria.push(criterion);
    s.saveConfig(s.config);
    return { success: true, criteria: s.config.criteria };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Supprimer un critère
ipcMain.handle('criteria:remove', async (event, index) => {
  try {
    const s = await getSniper();
    if (s.config.criteria && s.config.criteria.length > index) {
      s.config.criteria.splice(index, 1);
      s.saveConfig(s.config);
    }
    return { success: true, criteria: s.config.criteria };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Lancer la fenêtre de calibration
ipcMain.handle('sniper:calibrate', async () => {
  return new Promise((resolve) => {
    if (calibrationWindow) calibrationWindow.close();

    const primaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = primaryDisplay.bounds;
    const scale = primaryDisplay.scaleFactor; // Récupère le zoom Windows (1.0, 1.25, 1.5, etc.)

    calibrationWindow = new BrowserWindow({
      width,
      height,
      x: primaryDisplay.bounds.x,
      y: primaryDisplay.bounds.y,
      transparent: true,
      frame: false,
      alwaysOnTop: true,
      skipTaskbar: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false
      }
    });

    calibrationWindow.loadFile('calibration.html');

    ipcMain.once('calibration:done', (event, data) => {
      // Conversion des pixels virtuels en pixels physiques réels
      const scaledData = {
        x: Math.round(data.x * scale),
        y: Math.round(data.y * scale),
        width: Math.round(data.width * scale),
        height: Math.round(data.height * scale)
      };
      resolve({ success: true, data: scaledData });
      if (calibrationWindow) {
        calibrationWindow.close();
        calibrationWindow = null;
      }
    });

    ipcMain.once('calibration:cancel', () => {
      resolve({ success: false });
      if (calibrationWindow) {
        calibrationWindow.close();
        calibrationWindow = null;
      }
    });
  });
});
