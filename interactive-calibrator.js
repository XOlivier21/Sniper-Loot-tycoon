// On remplace l'ancien robotjs par un simulateur vide pour l'instant
const robot = {
    moveMouse: (x, y) => { console.log(`Déplacement vers ${x}, ${y}`); },
    mouseClick: () => { console.log("Clic simulé"); },
    getMousePos: () => ({ x: 0, y: 0 }),
    setMouseDelay: () => {}
};
const { BrowserWindow } = require('electron');

class InteractiveCalibrator {
  constructor() {
    this.overlayWindow = null;
    this.capturedCoordinates = [];
    this.mode = null;
  }

  /**
   * Créer une fenêtre overlay transparente pour le calibrage
   */
  createOverlayWindow() {
    this.overlayWindow = new BrowserWindow({
      width: 1920,
      height: 1080,
      transparent: true,
      alwaysOnTop: true,
      focusable: true,
      fullscreenable: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        enableRemoteModule: false,
        preload: undefined
      }
    });

    // HTML du overlay - affiche la croix de calibrage
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { margin: 0; padding: 0; background: transparent; }
          .crosshair { position: fixed; width: 30px; height: 30px; border: 2px solid red; border-radius: 50%; pointer-events: none; top: -15px; left: -15px; z-index: 10000; display: none; }
          .zone-preview { position: fixed; border: 2px dashed yellow; pointer-events: none; z-index: 9999; display: none; background: rgba(255, 255, 0, 0.1); }
          .info-box { position: fixed; bottom: 20px; left: 20px; background: rgba(0, 0, 0, 0.9); color: white; padding: 15px; border-radius: 8px; font-family: monospace; z-index: 10001; min-width: 300px; }
          .info-text { margin: 5px 0; }
          .coordinates { color: #00ff00; }
          .instruction { color: #ffff00; }
        </style>
      </head>
      <body>
        <div class="crosshair"></div>
        <div class="zone-preview"></div>
        <div class="info-box">
          <div class="instruction" id="instruction">Hover la souris pour voir les coordonnées...</div>
          <div class="coordinates">X: <span id="coordX">0</span>, Y: <span id="coordY">0</span></div>
          <div class="info-text" id="mode">Mode: --</div>
          <div class="info-text" id="step">Étape: --</div>
          <div style="margin-top: 10px; border-top: 1px solid #666; padding-top: 10px;">
            <div class="info-text">🖱️ Clique pour sélectionner</div>
            <div class="info-text">ESC pour annuler</div>
          </div>
        </div>
      </body>
      <script>
        const crosshair = document.querySelector('.crosshair');
        const zonePreview = document.querySelector('.zone-preview');
        const coordX = document.getElementById('coordX');
        const coordY = document.getElementById('coordY');
        const modeText = document.getElementById('mode');
        const stepText = document.getElementById('step');
        const instruction = document.getElementById('instruction');

        let calibrationData = null;

        // Récupérer les données du calibrage
        window.calibrationData = calibrationData;

        // Tracker la souris
        document.addEventListener('mousemove', (e) => {
          coordX.textContent = e.clientX;
          coordY.textContent = e.clientY;
          crosshair.style.display = 'block';
          crosshair.style.left = (e.clientX - 15) + 'px';
          crosshair.style.top = (e.clientY - 15) + 'px';
        });

        // Écouter les messages du process principal
        window.addEventListener('message', (event) => {
          if (event.source !== window) return;
          
          const data = event.data;
          if (data.type === 'calibration-update') {
            calibrationData = data;
            modeText.textContent = 'Mode: ' + data.mode;
            stepText.textContent = 'Étape: ' + data.step;
            instruction.textContent = data.instruction;

            // Afficher la zone preview si en mode region
            if (data.mode === 'region' && data.startX !== undefined) {
              zonePreview.style.display = 'block';
              zonePreview.style.left = data.startX + 'px';
              zonePreview.style.top = data.startY + 'px';
              zonePreview.style.width = (event.clientX - data.startX) + 'px';
              zonePreview.style.height = (event.clientY - data.startY) + 'px';
            } else {
              zonePreview.style.display = 'none';
            }
          }
        });

        // Envoyer les clics au process principal
        document.addEventListener('click', (e) => {
          window.parent.postMessage({
            type: 'click',
            x: e.clientX,
            y: e.clientY
          }, '*');
        });

        // ESC pour annuler
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            window.parent.postMessage({ type: 'cancel' }, '*');
          }
        });
      </script>
    </html>
    `;

    this.overlayWindow.loadURL(`data:text/html;charset=UTF-8,${encodeURIComponent(html)}`);
    return this.overlayWindow;
  }

  /**
   * Démarrer le calibrage d'un bouton
   */
  async calibrateButton(buttonName) {
    return new Promise((resolve) => {
      if (!this.overlayWindow) {
        this.createOverlayWindow();
      }

      this.mode = 'button';
      this.overlayWindow.show();
      this.overlayWindow.focus();

      const handler = (event) => {
        if (event.channel === 'calibrate:click') {
          const { x, y } = event.args[0];
          this.overlayWindow.hide();
          this.mode = null;
          resolve({ x, y });
        } else if (event.channel === 'calibrate:cancel') {
          this.overlayWindow.hide();
          this.mode = null;
          resolve(null);
        }
      };

      this.overlayWindow.webContents.on('ipc-message', handler);
    });
  }

  /**
   * Démarrer le calibrage d'une région (zone carrée)
   */
  async calibrateRegion() {
    return new Promise((resolve) => {
      if (!this.overlayWindow) {
        this.createOverlayWindow();
      }

      this.mode = 'region';
      this.overlayWindow.show();
      this.overlayWindow.focus();

      let startX, startY;
      const handler = (event) => {
        if (event.channel === 'calibrate:click') {
          const { x, y } = event.args[0];
          if (startX === undefined) {
            startX = x;
            startY = y;
            // Envoyer l'info qu'on a commencé
          } else {
            // Deuxième clic = fin du region
            this.overlayWindow.hide();
            this.mode = null;
            resolve({
              x: startX,
              y: startY,
              width: Math.abs(x - startX),
              height: Math.abs(y - startY)
            });
          }
        } else if (event.channel === 'calibrate:cancel') {
          this.overlayWindow.hide();
          this.mode = null;
          resolve(null);
        }
      };

      this.overlayWindow.webContents.on('ipc-message', handler);
    });
  }

  /**
   * Fermer l'overlay
   */
  closeOverlay() {
    if (this.overlayWindow) {
      this.overlayWindow.close();
      this.overlayWindow = null;
    }
  }
}

module.exports = InteractiveCalibrator;
