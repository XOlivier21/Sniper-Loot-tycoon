const OCRReader = require('./ocr-reader');
const MouseAutomation = require('./mouse-automation');
const fs = require('fs');
const path = require('path');

class SniperLogic {
  constructor(configPath = './config.json') {
    this.ocr = new OCRReader();
    this.mouse = new MouseAutomation();
    this.configPath = configPath;
    this.config = null;
    this.isRunning = false;
    this.stats = {
      rolled: 0,
      kept: 0,
      sniped: 0
    };
    this.onLog = null;
  }

  log(msg, type = 'info') {
    console.log(msg);
    if (this.onLog) this.onLog(msg, type);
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
    await this.ocr.initialize(); // Initialise le vrai moteur OCR
    this.loadConfig();
  }

  // Démarrer le sniper
  async start() {
    if (this.isRunning) {
      console.log('Sniper déjà en cours d\'exécution');
      return;
    }

    this.isRunning = true;
    this.log('Démarrage du sniper...', 'info');

    while (this.isRunning) {
      try {
        // 1. Cliquer sur Roll en premier pour générer des stats
        console.log('Lancement du roll...');
        await this.rollNext();

        // 2. Pause pour laisser l'animation du jeu afficher le texte
        await new Promise(resolve => 
          setTimeout(resolve, this.config.rollDelay || 800)
        );

        // 3. Capturer les stats à l'écran
        const { x, y, width, height } = this.config.captureRegion;
        const ocrText = await this.ocr.readStatsFromRegion(x, y, width, height);
        
        // 4. Extraire et parser les stats
        const stats = this.ocr.parseStats(ocrText);
        if (Object.keys(stats).length > 0) {
          const statsStr = Object.entries(stats).map(([k, v]) => `${k}: ${v}`).join(' | ');
          this.log(`🔍 Lu: ${statsStr}`, 'info');
        } else {
          // Si l'extraction échoue, on affiche le texte brut par sécurité
          const cleanLog = ocrText.replace(/\n+/g, ' | ').trim();
          if (cleanLog) {
            this.log(`🔍 Brut: ${cleanLog}`, 'info');
          }
        }
        this.stats.rolled++;

        // 5. Vérifier si les stats correspondent aux critères
        if (Object.keys(stats).length > 0) {
          const matchMode = this.config.matchMode || 'AND';
          const matchResult = this.ocr.matchesCriteria(stats, this.config.criteria, matchMode);
          if (matchResult.isMatch) {
            this.log(`🎯 COMBO TROUVÉ ! ${matchResult.matchedMods.join(' ET ')}`, 'success');
            this.stats.sniped++;
            this.stop(); // On a trouvé nos stats ! Arrêt de la macro.
          }
        }

      } catch (error) {
        console.error('Erreur pendant le sniper:', error);
      }
    }

    this.log('Sniper arrêté', 'info');
  }

  // Arrêter le sniper
  stop() {
    this.isRunning = false;
    this.log('Arrêt du sniper...', 'info');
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
