/**
 * EXEMPLE DE CONFIGURATIONS
 * Copie ces critères dans config.json selon ce que tu cherches
 */

// ============================================
// 1. BUILD OFFENSIVE (High Damage)
// ============================================
const offensiveBuild = {
  criteria: [
    { mod: "Critical Chance", min: 20 },
    { mod: "Critical Damage", min: 150 },
    { mod: "Attack Speed", min: 1.5 }
  ]
};

// ============================================
// 2. BUILD DÉFENSIF (Tank)
// ============================================
const defensiveBuild = {
  criteria: [
    { mod: "Armor", min: 100 },
    { mod: "Life", min: 500 },
    { mod: "Dodge", min: 15 }
  ]
};

// ============================================
// 3. BUILD ÉQUILIBRÉ
// ============================================
const balancedBuild = {
  criteria: [
    { mod: "Life", min: 200 },
    { mod: "Armor", min: 50 },
    { mod: "Attack Speed", min: 1.2 },
    { mod: "Critical Chance", min: 10 }
  ]
};

// ============================================
// 4. BUILD SPÉCIALISÉ (Life Steal)
// ============================================
const lifeStealBuild = {
  criteria: [
    { mod: "Life Steal", min: 15 },
    { mod: "Critical Damage", min: 100 },
    { mod: "Attack Speed", min: 1.3 }
  ]
};

// ============================================
// 5. BUILD MANA/SPELL (Caster)
// ============================================
const spellBuild = {
  criteria: [
    { mod: "Mana", min: 300 },
    { mod: "Spell Power", min: 50 },
    { mod: "Mana Regen", min: 5 }
  ]
};

// ============================================
// 6. BUILD HIGH-ROLLER (Luck)
// ============================================
const luckBuild = {
  criteria: [
    { mod: "Luck", min: 25 },
    { mod: "Gold Drop", min: 30 },
    { mod: "Item Find", min: 20 }
  ]
};

// ============================================
// COMMENT UTILISER CES EXEMPLES?
// ============================================

/*
1. Copie les objets "criteria" depuis ci-dessus
2. Ouvre config.json
3. Remplace le tableau "criteria" par celui que tu veux
4. Sauvegarde

Exemple complet de config.json:

{
  "game": { ... },
  "captureRegion": { ... },
  "buttons": { ... },
  "criteria": [
    { "mod": "Critical Chance", "min": 20 },
    { "mod": "Critical Damage", "min": 150 },
    { "mod": "Attack Speed", "min": 1.5 }
  ],
  "rollDelay": 1500
}
*/

module.exports = {
  offensiveBuild,
  defensiveBuild,
  balancedBuild,
  lifeStealBuild,
  spellBuild,
  luckBuild
};
