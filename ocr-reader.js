const Tesseract = require('tesseract.js');
const robot = require('robotjs');
const Jimp = require('jimp');

class OCRReader {
  constructor() {
    this.worker = null;
  }

  async initialize() {
    this.worker = await Tesseract.createWorker();
    // OPTIMISATION EXTRÊME DE LA VITESSE
    await this.worker.setParameters({
      tessedit_pageseg_mode: '6', // Mode 6: Assume que l'image est un bloc de texte simple (saute l'analyse complexe de la mise en page)
      tessedit_char_whitelist: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%+. *[]\n' // Ne cherche que ces caractères
    });
  }

  // Capturer une région de l'écran et extraire le texte
  async readStatsFromRegion(x, y, width, height) {
    try {
      // Capture la région de l'écran
      const screenshot = robot.screen.capture(x, y, width, height);
      
      // Convertir l'image robotjs (BGRA) en format lisible (Jimp RGBA)
      const image = new Jimp({
        data: screenshot.image,
        width: screenshot.width,
        height: screenshot.height
      });

      // Intervertir les couleurs Rouge et Bleu (car robotjs inverse les deux)
      image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
        const red = this.bitmap.data[idx];
        this.bitmap.data[idx] = this.bitmap.data[idx + 2];
        this.bitmap.data[idx + 2] = red;
      });

      // --- OPTIMISATIONS SPÉCIALES POUR LA POLICE "RM NEW ALBION" ---
      image.grayscale(); // Passage en niveaux de gris pour supprimer le bruit de couleur
      image.scale(2.5);  // Agrandissement massif (Tesseract déteste les petites polices gothiques)
      image.contrast(0.5); // Boost du contraste de 50% pour détacher les lettres du fond

      const buffer = await image.getBufferAsync(Jimp.MIME_PNG);

      // Traite l'image avec Tesseract
      const { data: { text } } = await this.worker.recognize(buffer);
      
      console.log('--- TEXTE BRUT LU PAR L\'OCR ---');
      console.log(text.trim());
      console.log('--------------------------------');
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
      // 0. Supprimer les tags du jeu comme [Awmplify*2] (même mal orthographiés par l'OCR)
      // NOUVEAU: Si l'OCR lit "Fy*2]" en ratant le premier crochet, on détruit tout jusqu'au ']'
      let cleanLine = line.replace(/^.*?\]/g, ' '); 
      cleanLine = cleanLine.replace(/\[.*?\]/g, ' ');
      // Rattrape les erreurs si l'OCR a lu "mplify" mais a raté les crochets
      cleanLine = cleanLine.replace(/[a-zA-Z]*mplif(?:y|ied)[^a-zA-Z]*/gi, ' ');

      // 1. Convertir les virgules en points (erreurs fréquentes d'OCR)
      cleanLine = cleanLine.replace(/,/g, '.');
      
      // Corriger l'erreur visuelle typique de la police (Thorns lu comme Thorus)
      cleanLine = cleanLine.replace(/thorus/gi, 'thorns');

      // 2. Nettoyer la ligne pour effacer les symboles perturbateurs des polices spéciales (garde lettres, chiffres, points)
      cleanLine = cleanLine.replace(/[^a-zA-Z0-9.\s]/g, ' ').replace(/\s+/g, ' ').trim();
      
      // 3. Chercher le mod et la valeur (Tolère les chiffres lus comme des lettres, et ignore jusqu'à 2 lettres parasites à la fin)
      const match = cleanLine.match(/^([a-zA-Z\s]+?)\s+([0-9OoSsIl|zZ.]+)\s*[a-zA-Z]{0,2}$/);
      if (match) {
        let modName = match[1].trim();
        let rawValue = match[2];
        
        // 4. Supprimer le préfixe "Amplify" s'il est présent
        modName = modName.replace(/^[a-zA-Z]*mplif(?:y|ied)\s+/i, '').trim();
        
        // 4.5. Auto-correction intelligente (Déduction par lettres clés)
        const textLower = modName.toLowerCase();
        
        // On vérifie Potion en premier pour ne pas se faire piéger par le mot "Health" dans "Health Potion"
        if (textLower.includes('pot') || textLower.includes('tion')) {
          modName = 'Potion Drop Quantity';
        }
        else if (textLower.includes('heal') || textLower.includes('heai')) {
          if (textLower.includes('m') || textLower.includes('x')) modName = 'Maximum Health';
          else modName = 'Health Increased';
        }
        else if (textLower.includes('damag') || textLower.includes('danag')) {
          if (textLower.includes('crit')) modName = 'Critical Hit Damage';
          else if (textLower.includes('b')) modName = 'Bonus Damage'; // Supprime le 'u' car "Therus" contient un 'u'
          else if (textLower.includes('h') || textLower.includes('o')) modName = 'Thorns Damage'; // Thorns a un H et O. Increase n'en a pas !
          else modName = 'Damage Increased';
        }
        else if (textLower.includes('resist') || textLower.includes('esist')) {
          if (textLower.includes('m') || textLower.includes('g')) modName = 'Magic Resistance';
          else modName = 'Physical Resistance';
        }
        else if (textLower.includes('crit')) {
          if (textLower.includes('d') || textLower.includes('m') || textLower.includes('g')) modName = 'Critical Hit Damage';
          else modName = 'Critical Hit rate';
        }
        else if (textLower.includes('steal') || textLower.includes('ife')) modName = 'Life Steal';
        else if (textLower.includes('rar') || textLower.includes('ari')) modName = 'Extra Item Rarity';
        else if (textLower.includes('val') || textLower.includes('lue')) modName = 'Extra Item Value';
        else if (textLower.includes('gold') || textLower.includes('gol')) modName = 'Gold Drop Quantity';
        else if (textLower.includes('inv') || textLower.includes('siz')) modName = 'Inventory Size';

        // 5. Corriger les hallucinations classiques de Tesseract sur la police RM New Albion
        let fixedValue = rawValue
          .replace(/[Oo]/g, '0')
          .replace(/[Ss]/g, '5')
          .replace(/[Il|]/g, '1')
          .replace(/[zZ]/g, '2');

        const value = parseFloat(fixedValue);
        if (!isNaN(value)) {
          stats[modName] = value;
          console.log(`[STATS EXTRAITES] "${modName}" = ${value} (Texte brut: ${rawValue})`);
        }
      }
    }
    
    return stats;
  }

  // Comparer les stats extraites avec les critères de l'utilisateur
  matchesCriteria(stats, criteria, matchMode = 'AND') {
    if (!criteria || criteria.length === 0) return { isMatch: false, matchedMods: [] };
    const matchedMods = [];

    const checkFn = (crit) => {
      const statKey = Object.keys(stats).find(key => {
        const lowerKey = key.toLowerCase().trim();
        const lowerCrit = crit.mod.toLowerCase().trim();
        
        // CORRECTION DU BUG MAJEUR : Empêche l'OCR de valider une stat avec juste 1, 2 ou 3 lettres lues par erreur au hasard (ex: "a" = 500)
        if (lowerKey.length < 5) return false;
        
        return lowerKey.includes(lowerCrit) || lowerCrit.includes(lowerKey);
      });
      
      if (!statKey) return false;
      
      const value = stats[statKey];
      if (value >= crit.min) {
        matchedMods.push(`[${statKey}: ${value}]`);
        return true;
      }
      return false;
    };

    let isMatch = false;
    if (matchMode === 'OR') {
      isMatch = criteria.some(checkFn); // Mode OR: Au moins 1 mod suffit
    } else {
      isMatch = criteria.every(checkFn); // Mode AND: TOUS les mods doivent être présents
    }

    return { isMatch, matchedMods };
  }

  async terminate() {
    if (this.worker) {
      await this.worker.terminate();
    }
  }
}

module.exports = OCRReader;
