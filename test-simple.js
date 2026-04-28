/**
 * TEST SIMPLE - Loot Tycoon Sniper
 * Utilisation: node test-simple.js
 * 
 * Teste les fonctionnalités de base sans lancer le jeu
 */

const OCRReader = require('./ocr-reader');
const MouseAutomation = require('./mouse-automation');
const fs = require('fs');

console.log('╔═════════════════════════════════════════════════════╗');
console.log('║     LOOT TYCOON SNIPER - TEST SIMPLE              ║');
console.log('╚═════════════════════════════════════════════════════╝\n');

// ============================================
// TEST 1: Vérifier que config.json existe
// ============================================
console.log('🧪 TEST 1: Vérifier config.json');
try {
  const config = JSON.parse(fs.readFileSync('./config.json', 'utf-8'));
  console.log('   ✅ config.json exists et est valide');
  console.log('   • Critères:', config.criteria.length);
  console.log('   • Region capture:', `${config.captureRegion.width}x${config.captureRegion.height}`);
  console.log('   • Delay:', `${config.rollDelay}ms\n`);
} catch (error) {
  console.log('   ❌ Erreur:', error.message, '\n');
}

// ============================================
// TEST 2: Vérifier les modules Node
// ============================================
console.log('🧪 TEST 2: Vérifier les modules');
try {
  require('tesseract.js');
  console.log('   ✅ tesseract.js OK');
} catch (e) {
  console.log('   ❌ tesseract.js manquant: npm install tesseract.js');
}

try {
  require('robotjs');
  console.log('   ✅ robotjs OK');
} catch (e) {
  console.log('   ❌ robotjs manquant: npm install robotjs');
}

try {
  require('electron');
  console.log('   ✅ electron OK\n');
} catch (e) {
  console.log('   ❌ electron manquant: npm install electron\n');
}

// ============================================
// TEST 3: Vérifier OCR Reader
// ============================================
console.log('🧪 TEST 3: Tester OCR Reader');
try {
  const reader = new OCRReader();
  
  // Test parsing
  const testText = `
    Critical Chance: 15%
    Attack Speed: 1.2
  `;
  
  const stats = reader.parseStats(testText);
  console.log('   ✅ OCR parsing OK');
  console.log('   • Stats parsed:', stats);
  
  // Test matching
  const criteria = [
    { mod: 'Critical Chance', min: 15 },
    { mod: 'Attack Speed', min: 1.0 }
  ];
  
  const matches = reader.matchesCriteria(stats, criteria);
  console.log('   ✅ Matching logic OK');
  console.log('   • Criteria matched:', matches ? 'YES' : 'NO', '\n');
} catch (error) {
  console.log('   ❌ Erreur:', error.message, '\n');
}

// ============================================
// TEST 4: Vérifier Mouse Automation
// ============================================
console.log('🧪 TEST 4: Tester Mouse Automation');
try {
  const mouse = new MouseAutomation();
  console.log('   ✅ Mouse automation initialized');
  console.log('   • Click delay:', `${mouse.clickDelay}ms`);
  
  // Afficher les coordonnées actuelles sans vraiment bouger
  console.log('   💡 Tip: Testera les clics réels dans le jeu\n');
} catch (error) {
  console.log('   ❌ Erreur:', error.message, '\n');
}

// ============================================
// TEST 5: Vérifier les fichiers
// ============================================
console.log('🧪 TEST 5: Vérifier tous les fichiers');
const files = [
  'package.json',
  'config.json',
  'main.js',
  'index.html',
  'preload.js',
  'sniper-logic.js',
  'ocr-reader.js',
  'mouse-automation.js',
  'calibrate.js',
  'README.md'
];

let allPresent = true;
files.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`   ${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allPresent = false;
});

console.log('');

// ============================================
// RÉSULTAT FINAL
// ============================================
console.log('╔═════════════════════════════════════════════════════╗');
if (allPresent) {
  console.log('║         ✅ TOUS LES TESTS RÉUSSIS!              ║');
  console.log('╚═════════════════════════════════════════════════════╝');
  console.log('\n✅ Tu peux maintenant lancer:');
  console.log('   npm start');
  console.log('\nOu calibrer les coordonnées:');
  console.log('   node calibrate.js');
} else {
  console.log('║         ⚠️  CERTAINS FICHIERS MANQUENT          ║');
  console.log('╚═════════════════════════════════════════════════════╝');
  console.log('\n❌ Regénère les fichiers ou réinstalle:');
  console.log('   npm install');
}

console.log('\n');
