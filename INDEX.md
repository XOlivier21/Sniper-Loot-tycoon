# 📋 INDEX - Loot Tycoon Sniper

## 🎯 Par Objectif

### ⚡ "Je veux juste lancer la macro"
1. Lire → [`QUICKSTART.md`](QUICKSTART.md)
2. Exécuter → `npm install`
3. Calibrer → `node calibrate.js`
4. Lancer → `npm start`

### 🔧 "Je veux comprendre comment ça marche"
→ Lire [`ARCHITECTURE.md`](ARCHITECTURE.md)

### 📖 "J'ai besoin de plus de détails"
→ Lire [`README.md`](README.md)

### 🐛 "Ça ne marche pas!"
→ Lire [`TROUBLESHOOTING.md`](TROUBLESHOOTING.md)

### 💡 "J'ai besoin d'idées de critères"
→ Lire [`examples-config.js`](examples-config.js)

---

## 📁 Par Catégorie

### 🔴 Configuration
| Fichier | Rôle | Action |
|---------|------|--------|
| `config.json` | **IMPORTANT**: Tes coordonnées et critères | Édite après calibrage |
| `package.json` | Dépendances npm | Généralement pas besoin de toucher |
| `.gitignore` | Fichiers à ignorer | Généralement pas besoin de toucher |

### 🟦 Logique Sniper
| Fichier | Rôle | Modifie si... |
|---------|------|--|
| `sniper-logic.js` | Cœur du sniper (OCR loop) | Tu veux changer la logique |
| `ocr-reader.js` | Module OCR Tesseract | Tu veux optimiser l'OCR |
| `mouse-automation.js` | Simulation de clics | Tu veux ajouter de nouvelles actions |
| `calibrate.js` | Utilitaire de calibrage | Tu veux améliorer la calibration |

### 🟩 Interface GUI (Electron)
| Fichier | Rôle | Modifie si... |
|---------|------|--|
| `main.js` | Entry point Electron + IPC handlers | Tu veux ajouter de nouveaux boutons |
| `index.html` | Interface utilisateur | Tu veux changer le design |
| `preload.js` | IPC bridge sécurisé | Presque jamais |

### 📚 Documentation
| Fichier | Pour... | Lis si... |
|---------|---------|----------|
| [`README.md`](README.md) | Guide complet détaillé | Tu veux tout savoir |
| [`QUICKSTART.md`](QUICKSTART.md) | Démarrage rapide | Tu es impatient |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Schéma et flux | Tu veux comprendre |
| [`TROUBLESHOOTING.md`](TROUBLESHOOTING.md) | Guide de debug | Quelque chose ne va pas |
| [`examples-config.js`](examples-config.js) | Exemples de critères | Tu cherches l'inspiration |

---

## 🔑 Fichiers Critiques

### ⭐⭐⭐ PLUS IMPORTANT
**`config.json`**
- C'est TON fichier de configuration
- À calibrer avec `node calibrate.js`
- À personnaliser avec tes critères
- Sauvegardé par l'interface GUI

### ⭐⭐ TRÈS IMPORTANT
1. **`sniper-logic.js`** - Cœur du système
2. **`QUICKSTART.md`** - Instructions claires
3. **`calibrate.js`** - Pour calibrer

### ⭐ IMPORTANT
1. **`index.html`** - Interface GUI
2. **`README.md`** - Documentation complète
3. **`TROUBLESHOOTING.md`** - Pour les problèmes

---

## 🚀 Workflow Typique

```
1. INSTALLATION
   npm install
   
2. CALIBRAGE
   node calibrate.js
   ↓
   config.json (mis à jour avec tes coordonnées)
   
3. LANCEMENT
   npm start
   ↓
   Interface Electron s'ouvre
   
4. CONFIGURATION
   Ajoute tes critères dans l'interface
   Clique "Sauvegarder"
   
5. EXÉCUTION
   Clique "Initialiser"
   Clique "Démarrer"
   
6. MONITORING
   Regarde les stats en temps réel
   Voir les logs
   
7. ARRÊT
   Clique "Arrêter"
```

---

## 📞 Aide Rapide

### Q: Par où je commence?
**R:** + [`QUICKSTART.md`](QUICKSTART.md)

### Q: Comment calibrer?  
**R:** `node calibrate.js` puis regarde [`README.md`](README.md#step-1-calibrer-les-coordonnées)

### Q: Ça ne marche pas!
**R:** Regarde [`TROUBLESHOOTING.md`](TROUBLESHOOTING.md)

### Q: Comment ajouter des mods?
**R:** Interface GUI → "Critères de Sniper" → Ajouter

### Q: Comment changer la vitesse?
**R:** Interface GUI → "Délai entre rolls"

### Q: Où sauvegarder ma config?
**R:** Automatiquement dans `config.json`

---

## 💾 Fichiers À Éditer

### Souvent
- ✏️ **`config.json`** - Coordonnées et critères (via GUI)

### Parfois
- ✏️ **`examples-config.js`** - Si tu crées des builds

### Rarement
- ⚠️ **`sniper-logic.js`** - Pour optimiser la logique
- ⚠️ **`ocr-reader.js`** - Pour améliorer l'OCR
- ⚠️ **`index.html`** - Pour personnaliser l'interface

### Jamais
- 🔒 **`main.js`** - Architecture Electron complexe
- 🔒 **`preload.js`** - Sécurité d'Electron
- 🔒 **`package.json`** - Dépendances

---

## 📊 Taille et Complexité

| Fichier | Lignes | Complexité | Priorité |
|---------|--------|-----------|----------|
| `sniper-logic.js` | ~130 | ⭐⭐⭐ Haute | 1️⃣ CRITIQUE |
| `index.html` | ~450 | ⭐⭐ Moyenne | 2️⃣ Important |
| `ocr-reader.js` | ~60 | ⭐ Basse | 3️⃣ Utile |
| `mouse-automation.js` | ~50 | ⭐ Basse | 4️⃣ Support |
| `main.js` | ~100 | ⭐⭐⭐ Haute | 5️⃣ Framework |
| `calibrate.js` | ~120 | ⭐⭐ Moyenne | 6️⃣ Setup |

---

## 🎓 Chemin d'Apprentissage

```
Étape 1: Démarrage Rapide
         ↓ [QUICKSTART.md]
         
Étape 2: Installation
         ↓ npm install
         
Étape 3: Calibrage
         ↓ node calibrate.js
         
Étape 4: Première Utilisation
         ↓ npm start → Ajouter critères
         
Étape 5: Optimisation
         ↓ [TROUBLESHOOTING.md]
         
Étape 6: Compréhension
         ↓ [ARCHITECTURE.md] + [README.md]
         
Étape 7: Customization
         ↓ Modifier config.json / index.html
```

---

**Tu es perdu?** Commence par [`QUICKSTART.md`](QUICKSTART.md) 📖
