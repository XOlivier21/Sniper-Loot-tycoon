const FastPixelOCR = require('./ocr-reader-pixel');
const MouseAutomation = require('./mouse-automation');
const fs = require('fs');
const path = require('path');

class SniperLogic {
  constructor(configPath = './config.json') {
    this.ocr = new FastPixelOCR();
    this.mouse = new MouseAutomation();
    this.configPath = configPath;
    this.config = null;
    this.isRunning = false;
    this.stats = {
      rolled: 0,
      kept: 0,
      sniped: 0
    };
  }

  // Charger la configuration
  loadConfig() {
    try {
      const data = fs.readFileSync(this.configPath, 'utf-8');
      this.config = JSON.parse(data);
      console.log('Configuration chargée:', this.config);
    } catch (error) {
      console.error('Erreur en chargeant la config:', error);
      throw error;
    }
  }

  // Sauvegarder la configuration
  saveConfig(newConfig) {
    try {
      fs.writeFileSync(this.configPath, JSON.stringify(newConfig, null, 2));
      this.config = newConfig;
      console.log('Configuration sauvegardée');
    } catch (error) {
      console.error('Erreur en sauvegardant la config:', error);
    }
  }

  // Initialiser le sniper
  async initialize() {
    // Pas besoin d'initialisation pour FastPixelOCR (pas de modèles ML)
    this.loadConfig();
  }

  // Démarrer le sniper
  async start() {
    if (this.isRunning) {
      console.log('Sniper déjà en cours d\'exécution');
      return;
    }

    this.isRunning = true;
    console.log('Démarrage du sniper...');
    console.log('Critères:', this.config.criteria);

    while (this.isRunning) {
      try {
        // 1. Capturer les stats à l'écran
        const { x, y, width, height } = this.config.captureRegion;
        const ocrText = await this.ocr.readStatsFromRegion(x, y, width, height);
        
        // 2. Extraire et parser les stats
        const stats = this.ocr.parseStats(ocrText);
        console.log('Stats détectées:', stats);
        this.stats.rolled++;

        // 3. Vérifier si les stats correspondent aux critères
        if (this.ocr.matchesCriteria(stats, this.config.criteria)) {
          console.log('✓ SNIPER! Item valide détecté!', stats);
          await this.keepItem();
          this.stats.sniped++;
        } else {
          console.log('✗ Stats insuffisantes, roll suivant...');
          await this.rollNext();
        }

        // Pause entre les rolls
        await new Promise(resolve => 
          setTimeout(resolve, this.config.rollDelay || 1000)
        );

      } catch (error) {
        console.error('Erreur pendant le sniper:', error);
      }
    }

    console.log('Sniper arrêté');
    console.log('Stats finales:', this.stats);
  }

  // Arrêter le sniper
  stop() {
    this.isRunning = false;
    console.log('Arrêt du sniper...');
  }

  // Cliquer sur "Keep"
  async keepItem() {
    const { x, y } = this.config.buttons.keep;
    console.log(`Clic sur Keep à (${x}, ${y})`);
    await this.mouse.click(x, y);
    this.stats.kept++;
  }

  // Cliquer sur "Roll"
  async rollNext() {
    const { x, y } = this.config.buttons.roll;
    console.log(`Clic sur Roll à (${x}, ${y})`);
    await this.mouse.click(x, y);
  }

  // Obtenir les statistiques actuelles
  getStats() {
    return this.stats;
  }

  // Terminer proprement
  async terminate() {
    this.stop();
    // FastPixelOCR n'a pas besoin de cleanup
  }
}

module.exports = SniperLogic;
