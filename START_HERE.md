# 🎮 GUIDE COMPLET V2.0 - Loot Tycoon Sniper

## 🌟 QUOI DE NOUVEAU?

### 1. **OCR ULTRA-RAPIDE** (10x plus rapide!)
| Avant | Après |
|-------|-------|
| Tesseract.js ML | FastPixelOCR pixel-based |
| 1.5-2s par item | 100-200ms par item |
| 300-400 MB RAM | 50-100 MB RAM |

### 2. **.EXE STANDALONE**
- Pas besoin de Node.js
- Peut être copié n'importe où
- Double-clic et c'est lancé

### 3. **INTERFACE NOUVELLE**
- Dark theme moderne
- Mods en dropdown (facile à sélectionner)
- Statistiques en temps réel
- Ratio de snipe + chronométrage

### 4. **TOUS LES MODS INTÉGRÉS**
```
Health Increased, Magic Resistance, Physical Resistance,
Thorns Damage, Damage Increased, Critical Hit Damage,
Bonus Damage, Maximum Health, Life Steal,
Critical Hit rate, Extra Item Rarity, Extra Item Value,
Gold Drop Quantity
```

---

## ⚡ DÉMARRAGE RAPIDE (5 MIN)

### ÉTAPE 1: Installation
```bash
cd c:\Users\zenos\Desktop\Sniper
npm install
```
(Prend 2-3 minutes la première fois)

### ÉTAPE 2: Calibrage
```bash
node calibrate.js
```
Suis les instructions à l'écran pour pointer:
- Position bouton "Keep"
- Position bouton "Roll"  
- Région capture OCR

### ÉTAPE 3: Lancer
```bash
npm start
```

### ÉTAPE 4: Ajouter critères
1. Sélectionne un mod du dropdown
2. Entre la valeur minimum
3. Clique "➕ Ajouter"
4. Clique "Init" puis "Démarrer"

### ÉTAPE 5: Lancer le sniper
- L'app capture les stats
- Compare avec tes critères
- Clique auto sur Keep/Roll
- Tu vois les stats en temps réel

---

## 🎁 CRÉER LE .EXE

### Méthode 1: Script automatic (Facile)
```bash
cd c:\Users\zenos\Desktop\Sniper
build.bat
```
(Double-clic sur le fichier `build.bat`)

### Méthode 2: Commande npm
```bash
npm run build:win
```

### Résultat:
- Fichier créé: `dist/LootTycoonSniper.exe`
- Poids: ~150 MB
- Utilisation: Double-clic n'importe où

---

## 📊 CONFIGURATION EXEMPLE

### Build High-Damage
```
🎯 Critères:
  • Critical Hit rate ≥ 15
  • Critical Hit Damage ≥ 150
  • Damage Increased ≥ 20
```

### Build Tanky
```
🎯 Critères:
  • Maximum Health ≥ 300
  • Physical Resistance ≥ 25
  • Magic Resistance ≥ 20
```

### Build Luck
```
🎯 Critères:
  • Extra Item Rarity ≥ 25
  • Gold Drop Quantity ≥ 30
  • Extra Item Value ≥ 20
```

---

## ⚙️ CALIBRAGE DES COORDONNÉES

### Pourquoi c'est important?
- L'OCR doit capter la zone exacte où sont les stats
- Les clics doivent frapper les bons boutons
- Chaque résolution/laptop est différent

### Comment calibrer?
```bash
node calibrate.js
```

**Étapes:**
1. **Prépare le jeu** avec un item visible
2. **Désigne le bouton Keep** en bougeant la souris
3. **Appuie sur ENTRÉE**
4. **Désigne le bouton Roll**
5. **Appuie sur ENTRÉE**
6. **Désigne le coin haut-gauche** des stats
7. **Appuie sur ENTRÉE**
8. **Désigne le coin bas-droit** des stats
9. **Appuie sur ENTRÉE**

`config.json` est automiquement mis à jour!

---

## 🔧 OPTIONS CLÉS

| Option | Défaut | Recommandé | Description |
|--------|--------|-----------|-------------|
| rollDelay | 800 | 700-1000 | Délai entre les rolls (ms) |
| rollDelay | 800 | 600 si OCR rapide | Plus rapide = plus de rolls/min |
| captureWidth | 600 | Ajuste à ta zone | Largeur du texte stats |
| captureHeight | 400 | Ajuste à ta zone | Hauteur du texte stats |

**Tip:** Plus la région est petite, plus l'OCR est rapide!

---

## 📈 STATS EN TEMPS RÉEL

<img>
```
📊 Statistiques:
   Rollés: 45        ← Total items processés
   Snipés: 5         ← Items gardés (Match all criteria)
   Ratio: 11%        ← Pourcentage de match
   Temps: 03:45      ← Temps écoulé
```
</img>

---

## 🚀 PERFORMANCE TIPS

### 1. Réduis la région capture
- Plus petite = OCR plus vite
- Chaque pixel compte
- Ajuste en utilisant `capture Width/Height`

### 2. Augmente rollDelay si CPU élevé
```json
"rollDelay": 1000  // Laisse plus de temps
```

### 3. Criterias à haute valeur
- Critères trop bas = beaucoup de false positives
- Critères trop haut = jamais de match
- Cherche l'équilibre 🎯

### 4. Utilise le dropdown, pas du texte
- Dropdown = plus rapide
- Pas de typo
- Garanti de matcher

---

## 🐛 TROUBLESHOOTING RAPIDE

| Problème | Solution |
|----------|----------|
| Rien n'est gardé | Ajoute un critère, ou réduis les valeurs min |
| OCR lent | Réduis `captureWidth`/`captureHeight` |
| Clics ne matchent pas | Recalibrer avec `node calibrate.js` |
| .EXE introuvable | Vérifie dossier `dist/` après `npm run build:win` |
| App crash | Relance `npm start`, puis Init, puis Démarrer |

---

## 📁 STRUCTURE FICHIERS

```
Sniper/
├── 🚀 npm start                 ← Lance l'app GUI
├── 🔨 npm run build:win         ← Crée le .exe
├── 🔍 node calibrate.js         ← Calibre les coordonnées
│
├── 📋 config.json               ← TES SETTINGS (modifié par l'interface)
├── index.html                   ← Interface GUI
├── main.js                      ← Entry Electron
├── sniper-logic.js             ← Cœur du sniper
├── ocr-reader-pixel.js         ← OCR RAPIDE
│
├── 📚 VERSION_2.0.md           ← Nouveautés v2
├── README.md                    ← Doc complète
├── QUICKSTART.md               ← Démarrage rapide
├── INDEX.md                     ← Index fichiers
└── TROUBLESHOOTING.md          ← Guide debug
```

---

## ✅ CHECKLIST DE DÉMARRAGE

- [ ] Télécharge/Clone le projet
- [ ] Installe Node.js si pas installé
- [ ] `npm install`
- [ ] `node calibrate.js`
- [ ] `npm start`
- [ ] Ajoute tes critères
- [ ] Clique "Init"
- [ ] Clique "Démarrer"
- [ ] Regarde les stats monter 🚀

---

## 🎯 RÉSUMÉ FINAL

✅ **OCR 10x plus rapide** - 100-200ms au lieu de 1.5-2s  
✅ **.EXE portable** - Copie-passe, aucune dépendance  
✅ **Interface moderne** - Dark theme, dropdown, stats live  
✅ **Tous les mods** - Prêts à utiliser  
✅ **Performance** - Moins de RAM, plus de responsive  

💡 **Pro Tip:** Sauvegarde différents configs pour différents builds
- fighter_config.json
- tank_config.json
- luck_config.json

---

## 🤝 Besoin d'aide?

1. Regarde `VERSION_2.0.md` pour les détails
2. Regarde `README.md` pour la doc complète
3. Regarde `TROUBLESHOOTING.md` si ça marche pas
4. Recalibres avec `node calibrate.js`

---

**🎮 Prêt à sniper les items parfaits?** 
Lance `npm start` et vise haut! 🎯
