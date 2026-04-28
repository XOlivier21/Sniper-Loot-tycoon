const Tesseract = require('tesseract.js');
// On remplace le module manquant par un objet factice pour éviter le crash
const robot = {
    moveMouse: (x, y) => { console.log(`Simul: Bouge vers ${x}, ${y}`); },
    mouseClick: () => { console.log("Simul: Clic"); },
    getMousePos: () => ({ x: 0, y: 0 }),
    setMouseDelay: () => {}
};

class OCRReader {
  constructor() {
    this.worker = null;
  }

  async initialize() {
    this.worker = await Tesseract.createWorker();
  }

  // Capturer une région de l'écran et extraire le texte
  async readStatsFromRegion(x, y, width, height) {
    try {
      // Capture la région de l'écran
      const screenshot = robot.screen.capture(x, y, width, height);
      
      // Traite l'image avec Tesseract
      const { data: { text } } = await this.worker.recognize(screenshot);
      
      return text;
    } catch (error) {
      console.error('Erreur OCR:', error);
      return '';
    }
  }

  // Parser les stats d'un texte OCR
  parseStats(ocrText) {
    const stats = {};
    const lines = ocrText.split('\n').filter(line => line.trim());
    
    for (const line of lines) {
      // Format attendu: "Critical Chance: 15%" ou "Attack Speed: 1.2"
      const match = line.match(/(.+?):\s*([\d.]+)/);
      if (match) {
        const modName = match[1].trim();
        const value = parseFloat(match[2]);
        stats[modName] = value;
      }
    }
    
    return stats;
  }

  // Comparer les stats extraites avec les critères de l'utilisateur
  matchesCriteria(stats, criteria) {
    return criteria.every(crit => {
      const value = stats[crit.mod];
      return value !== undefined && value >= crit.min;
    });
  }

  async terminate() {
    if (this.worker) {
      await this.worker.terminate();
    }
  }
}

module.exports = OCRReader;
