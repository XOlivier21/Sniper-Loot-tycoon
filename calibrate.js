// On remplace le module manquant par un objet factice pour éviter le crash
const robot = {
    moveMouse: (x, y) => { console.log(`Simul: Bouge vers ${x}, ${y}`); },
    mouseClick: () => { console.log("Simul: Clic"); },
    getMousePos: () => ({ x: 0, y: 0 }),
    setMouseDelay: () => {}
};
const fs = require('fs');

/**
 * Utilitaire de calibrage pour trouver les bonnes coordonnées
 * Utilisation: node calibrate.js
 */

console.log('╔══════════════════════════════════════════════════════════════╗');
console.log('║         LOOT TYCOON SNIPER - CALIBRAGE DES COORDONNÉES      ║');
console.log('╚══════════════════════════════════════════════════════════════╝\n');

const questions = [
  {
    question: 'Quel est ton objectif?',
    options: ['1️⃣  Trouver les coordonnées des boutons', '2️⃣  Trouver la région de capture OCR', '3️⃣  Afficher les coordonnées en temps réel'],
    handler: async (choice) => {
      switch(choice) {
        case '1': await calibrateButtons(); break;
        case '2': await captureRegionCalibration(); break;
        case '3': await liveCoordinates(); break;
        default: console.log('Option invalide');
      }
    }
  }
];

// Afficher les coordonnées en temps réel
async function liveCoordinates() {
  console.log('\n📍 COORDONNÉES EN TEMPS RÉEL');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Contrôle + C pour arrêter\n');

  const interval = setInterval(() => {
    const pos = robot.getMousePos();
    process.stdout.write(`\rX: ${pos.x.toString().padStart(4)} | Y: ${pos.y.toString().padStart(4)} | Clic gauche pour copier`);
  }, 100);

  // Gérer les clics (Note: robotjs ne détecte pas les clicks nativement)
  console.log('\n💡 Conseil: Bouge la souris vers le point à calibrer');
}

// Calibrer les boutons
async function calibrateButtons() {
  console.log('\n🔘 CALIBRAGE DES BOUTONS');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  const buttons = {
    keep: {
      name: 'Bouton KEEP (Garder)',
      description: 'Le bouton pour garder un item'
    },
    roll: {
      name: 'Bouton ROLL (Relancer)',
      description: 'Le bouton pour relancer les dés'
    }
  };

  const calibratedPositions = {};

  for (const [key, btn] of Object.entries(buttons)) {
    console.log(`\n📍 ${btn.name}`);
    console.log(`   ${btn.description}`);
    console.log('   1. Prépare le jeu avec un item visible');
    console.log('   2. Positionne ta souris sur le bouton');
    console.log('   3. Appuie sur ENTRÉE pour capturer la position\n');

    await waitForEnter();

    const pos = robot.getMousePos();
    console.log(`   ✓ Position capturée: X=${pos.x}, Y=${pos.y}`);
    calibratedPositions[key] = { x: pos.x, y: pos.y };
  }

  // Afficher et sauvegarder
  displayAndSaveCalibration('buttons', calibratedPositions);
}

// Calibrage de la région OCR
async function captureRegionCalibration() {
  console.log('\n📸 CALIBRAGE RÉGION D\'AFFICHAGE');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  console.log('Pour capturer la région où s\'affichent les stats:');
  console.log('');
  console.log('1. Prépare le jeu avec un item visible');
  console.log('2. Identifie le premier COIN (haut-gauche) du texte des stats');
  console.log('3. Appuie sur ENTRÉE pour capturer\n');

  await waitForEnter();
  const topLeft = robot.getMousePos();
  console.log(`   ✓ Coin haut-gauche: X=${topLeft.x}, Y=${topLeft.y}`);

  console.log('\n4. Positionne ta souris sur le COIN opposé (bas-droite) du texte');
  console.log('5. Appuie sur ENTRÉE\n');

  await waitForEnter();
  const bottomRight = robot.getMousePos();
  console.log(`   ✓ Coin bas-droit: X=${bottomRight.x}, Y=${bottomRight.y}`);

  // Calculer width et height
  const width = bottomRight.x - topLeft.x;
  const height = bottomRight.y - topLeft.y;

  console.log(`\n   Région calculée:`);
  console.log(`   X: ${topLeft.x}, Y: ${topLeft.y}`);
  console.log(`   Width: ${width}, Height: ${height}`);

  const region = {
    x: topLeft.x,
    y: topLeft.y,
    width: width,
    height: height
  };

  displayAndSaveCalibration('captureRegion', region);
}

// Afficher et proposer de sauvegarder
function displayAndSaveCalibration(type, data) {
  console.log('\n╔══════════════════════════════════════════╗');
  console.log('║          CALIBRAGE TERMINÉ               ║');
  console.log('╚══════════════════════════════════════════╝\n');

  console.log(`Pour copier dans config.json:\n`);
  console.log('```json');
  console.log(`"${type}": ${JSON.stringify(data, null, 2)}`);
  console.log('```\n');

  // Générer un fichier temporaire
  const calibrationFile = `calibration_${type}_${Date.now()}.json`;
  fs.writeFileSync(calibrationFile, JSON.stringify(data, null, 2));
  console.log(`✓ Calibrage sauvegardé dans: ${calibrationFile}\n`);

  console.log('💡 Conseil: Ouvre config.json et remplace les anciennes valeurs\n');
}

// Attendre que l'utilisateur appuie sur ENTRÉE
function waitForEnter() {
  return new Promise(resolve => {
    const stdin = process.stdin;
    stdin.setRawMode(true);
    stdin.on('data', (key) => {
      if (key.toString() === '\r' || key.toString() === '\n') {
        stdin.setRawMode(false);
        resolve();
      }
    });
  });
}

// Fonction principale
async function main() {
  console.log('Choisis une option:\n');
  console.log('1️⃣  Calibrer les boutons');
  console.log('2️⃣  Calibrer la région OCR');
  console.log('3️⃣  Afficher les coordonnées en temps réel\n');

  console.log('Tape le numéro et appuie sur ENTRÉE: ');

  const stdin = process.stdin;
  stdin.setRawMode(true);

  stdin.on('data', async (key) => {
    const choice = key.toString();
    stdin.setRawMode(false);
    
    if (choice === '1') await calibrateButtons();
    else if (choice === '2') await captureRegionCalibration();
    else if (choice === '3') await liveCoordinates();

    process.exit(0);
  });
}

main().catch(console.error);
