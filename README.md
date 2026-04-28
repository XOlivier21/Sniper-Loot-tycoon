# Loot Tycoon Sniper - Guide d'Utilisation

## 🎯 Vue d'ensemble

Cette macro automatise le processus de "sniper" d'items dans Loot Tycoon en lisant les stats à l'écran (OCR) et en prenant des décisions basées sur des critères que tu définis.

## 📋 Prérequis

- **Node.js** (v14+)
- **Windows** (utilise les coordonnées écran)
- **Loot Tycoon** ouvert et visible

## 🚀 Installation

### 1. Cloner/télécharger le projet
```bash
cd c:\Users\zenos\Desktop\Sniper
```

### 2. Installer les dépendances
```bash
npm install
```

⚠️ **Note**: L'installation peut prendre quelques minutes (Tesseract.js télécharge des modèles ML)

### 3. Lancer l'application
```bash
npm start
```

Cela ouvrira la fenêtre Electron avec l'interface GUI.

## ⚙️ Configuration

### Étape 1: Calibrer les coordonnées d'écran

**IMPORTANT**: Tu dois ajuster les coordonnées pour que la macro fonctionne correctement.

#### Trouver tes coordonnées:

1. **Ouvre un outil de coordonnées** (ex: "Mouse Tracker" sur Windows ou une screenshot)
2. **Dans le jeu, prépare l'écran** avec un item visible dans l'Arena
3. **Note les coordonnées**:
   - `captureRegion`: La zone où s'affichent les stats (x, y, width, height)
   - `buttons.keep`: Position du bouton "Keep" (x, y)
   - `buttons.roll`: Position du bouton "Roll" (x, y)

#### Exemple pour une résolution 1920x1080:
Si l'item s'affiche au centre droit de l'écran:
```json
"captureRegion": {
  "x": 1100,
  "y": 250,
  "width": 700,
  "height": 500
},
"buttons": {
  "keep": { "x": 1400, "y": 700 },
  "roll": { "x": 1600, "y": 700 }
}
```

### Étape 2: Configurer tes critères

Via l'interface GUI:

1. Remplis le formulaire "Critères de Sniper"
2. **Nom du mod**: Ex: "Critical Chance", "Attack Speed"
3. **Valeur minimale**: La valeur seuil que tu cherches
4. Clique **"➕ Ajouter un critère"**

#### Exemple de critères:
| Mod | Valeur Min |
|-----|-----------|
| Critical Chance | 15 |
| Attack Speed | 1.2 |
| Life Steal | 8 |

Si tu ajoutes plusieurs critères, l'item sera gardé **SEULEMENT** si TOUS les critères sont satisfaits (ET logique).

### Étape 3: Ajuster le délai

- **rollDelay**: Temps d'attente entre deux rolls (en millisecondes)
- Recommandé: **1000-2000 ms** (change si le jeu est lent ou rapide)

## 🎮 Utilisation

### Lancer le Sniper:

1. Clique **"Initialiser"** (à faire une seule fois)
2. Prépare le jeu (ouvre l'Arena, positionne-toi)
3. Clique **"Démarrer"** (la macro commence)
4. Clique **"Arrêter"** quand tu veux arrêter

### Pendant la session:

- Les **statistiques** se mettent à jour en temps réel
- Les **logs** affichent chaque action
- Tu peux voir combien d'items ont été snipés

## 🔍 Comprendre l'OCR

### Comment ça marche:

1. **Capture**: La macro prend une screenshot de la région définie
2. **Reconnaissance**: Tesseract.js lit le texte
3. **Parsing**: Extraction des noms de mods et valeurs
4. **Décision**: Comparaison avec tes critères

### Optimiser la reconnaissance:

- **Agrandis** la région de capture si le texte est petit
- **Assure-toi** que l'écran est bien éclairé
- **Teste** sur un seul mod d'abord

## 🐛 Troubleshooting

### "Erreur: robot.js non compilé"
- Réinstalle les dépendances: `npm install`
- Sous Windows, assure-toi d'avoir Visual Studio Build Tools

### "OCR ne reconnaît rien"
- Les coordonnées sont peut-être fausses → Recalibres
- Le texte est peut-être trop petit → Augmente `captureWidth`/`captureHeight`
- Essaie avec une seule stat d'abord

### "Les clics ne fonctionnent pas"
- Vérifie que les coordonnées des boutons sont correctes
- Augmente `rollDelay` si c'est trop rapide
- Assure-toi que la fenêtre du jeu est en avant-plan

### "La macro clique mais garde rien"
- Les critères ne sont pas satisfaits
- L'OCR ne reconnaît pas correctement les stats
- Essaie avec des valeurs min plus basses pour tester

## 📊 Format de Configuration (config.json)

```json
{
  "game": {
    "name": "Loot Tycoon",
    "window": "Loot Tycoon"
  },
  "captureRegion": {
    "x": 800,
    "y": 300,
    "width": 600,
    "height": 400
  },
  "buttons": {
    "keep": { "x": 900, "y": 500 },
    "roll": { "x": 1000, "y": 500 }
  },
  "criteria": [
    { "mod": "Critical Chance", "min": 15 },
    { "mod": "Attack Speed", "min": 1.2 }
  ],
  "rollDelay": 1500
}
```

## 📈 Statistiques

- **Items rollés**: Total des items traités
- **Items gardés**: Items snipés (conservés)
- **Items snipés**: Même chose que "gardés"

## 🛡️ Sécurité & Légalité

⚠️ **Important**:
- Utilise cette macro à tes propres risques
- Lis les **ToS du jeu** pour vérifier si les macros sont autorisées
- Sois discret et ne partage pas publiquement
- N'utilise pas pour du botting commercial

## 💡 Tips & Tricks

1. **Test OCR d'abord**: Lance une seule fois avant de démarrer le sniper pour voir si l'OCR reconnaît
2. **Modes multiples**: Tu peux avoir plusieurs critères pour chercher différents types d'items
3. **Logs détaillés**: Regarde les logs pour debug les problèmes
4. **Sauvegarde ta config**: Utilise "Sauvegarder" pour garder tes réglages

## 🔄 Amélioration Future

Possibilités:
- [ ] Reconnaissance par couleurs (plus rapide que OCR)
- [ ] Priorités de mods (chercher plusieurs combos)
- [ ] Stats de performance
- [ ] API du jeu (si disponible)

---

**Questions?** Regarde les logs ou teste avec des coordonnées plus larges!
