# 🎯 CALIBRAGE INTERACTIF - Guide Complet

## ⚡ QUOI DE NOUVEAU?

Tu peux maintenant **calibrer les coordonnées directement dans l'app** sans lancer de commande dans le terminal!

### Avant (v1.0):
```bash
node calibrate.js  # Lancer commande, pointer sur écran
```

### Maintenant (v2.0+):
1. Clique sur "📍 Pointer Keep" dans l'app
2. Clique sur le bouton Keep du jeu
3. Les coordonnées se remplissent automatiquement
4. Clique "Sauvegarder"

**C'est ça! 🚀**

---

## 🖱️ GUIDE PAS À PAS

### Étape 1: Lancer l'app
```bash
npm start
```

### Étape 2: Calibrer les BOUTONS

**Calibrer le bouton "Keep":**
1. Clique sur le bouton 📍 **Pointer Keep**
2. Un overlay transparent apparaît
3. La croix magenta **(+)** suit ta souris
4. Clique directement sur le bouton "Keep" dans le jeu
5. Les colonnettes `Keep X` et `Keep Y` se remplissent automatiquement
6. ✓ Fait!

**Calibrer le bouton "Roll":**
1. Clique sur le bouton 📍 **Pointer Roll**
2. Même process que Keep
3. Clique sur le bouton "Roll" du jeu
4. Les colonnettes `Roll X` et `Roll Y` se remplissent
5. ✓ Fait!

### Étape 3: Calibrer la RÉGION des STATS

**Calibrer la zone carrée où tu lis les stats:**

1. Clique sur le bouton 📦 **Région Stats**
2. L'overlay apparaît
3. **Premier clic:** Clique sur le coin **HAUT-GAUCHE** du texte des stats
   - Ex: Si tes stats s'affichent à droite, clique sur le "H" de "Health" à gauche
4. L'écran dit maintenant: "Clique sur le coin BAS-DROIT"
5. **Deuxième clic:** Clique sur le coin **BAS-DROIT** du texte des stats
   - Ex: Si c'est "Gold Drop Quantity +%", clique après le "%"
6. Les colonnettes `Capture X/Y/Width/Height` se remplissent automatiquement
7. ✓ Fait!

### Étape 4: SAUVEGARDER
1. Clique sur le bouton 💾 **Sauvegarder**
2. Les coordonnées sont sauvegardées dans `config.json`
3. ✓ Prêt à sniper!

---

## 👀 VISUAL GUIDE

### Mode Calibrage Actif:

```
┌─────────────────────────────────────────┐
│  ÉCRAN DU JEU                           │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  Keep    Roll                   │   │
│  │  ⊕ (Croix magenta)              │   │
│  │                                 │   │
│  │                                 │   │
│  │      Stats: ┌─────────────────┐ │   │
│  │            │ Health: 250      │ │   │
│  │            │ Damage: 45%      │ │   │
│  │            │ Armor: 75        │ │   │
│  │            └─────────────────┘ │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  📌 INFO BOX (coin haut-gauche):        │
│  ┌─────────────────────────────────┐   │
│  │ 🎯 Mode: Région Stats           │   │
│  │ X: 1250, Y: 350                 │   │
│  │                                 │   │
│  │ 🖱️ Clique pour sélectionner     │   │
│  │ 🔴 ESC pour annuler             │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

### Info Box Affichée:

```
🎯 Mode: Région Stats
X: 1250, Y: 350
📍 Clique sur le coin HAUT-GAUCHE
🖱️ Clique pour sélectionner
🔴 ESC pour annuler
```

---

## ⚙️ INTERFACE DE CONFIGURATION

### Avant Calibrage:
```
⚙️ Calibrage
├── 🖱️ Mode Calibrage Interactif:
│   ├── 📍 Pointer Keep
│   ├── 📍 Pointer Roll
│   ├── 📦 Région Stats
│   └── (Annuler - caché)\
└── Config Manuel (champs texte)
    ├── Capture X: 800
    ├── Capture Y: 300
    ├── Largeur: 600
    ├── Hauteur: 400
    ├── Keep X: 900
    ├── Keep Y: 500
    ├── Roll X: 1000
    ├── Roll Y: 500
    └── Délai: 800ms
```

### Après Calibrage (auto-rempli):
```
Config Manuel (champs texte)
├── Capture X: 1100      ← Auto-rempli!
├── Capture Y: 250       ← Auto-rempli!
├── Largeur: 650         ← Auto-rempli!
├── Hauteur: 480         ← Auto-rempli!
├── Keep X: 950          ← Auto-rempli!
├── Keep Y: 650          ← Auto-rempli!
├── Roll X: 1150         ← Auto-rempli!
├── Roll Y: 650          ← Auto-rempli!
└── Délai: 800ms
```

---

## 🎮 KEYBOARD SHORTCUTS

| Touche | Action |
|--------|--------|
| **ESC** | Annuler le calibrage courant |
| **Clic gauche** | Valider la position |
| **Clic droit** | (Aucune action - continue de tracker) |

---

## 📋 CHECKLIST CALIBRAGE COMPLET

- [ ] Lance `npm start`
- [ ] Prépare un item dans le jeu
- [ ] Clique "📍 Pointer Keep"
- [ ] Clique sur le bouton Keep → auto-rempli ✓
- [ ] Clique "📍 Pointer Roll"
- [ ] Clique sur le bouton Roll → auto-rempli ✓
- [ ] Clique "📦 Région Stats"
- [ ] Clique coin haut-gauche des stats
- [ ] Clique coin bas-droit des stats → auto-rempli ✓
- [ ] Clique "💾 Sauvegarder"
- [ ] ✅ CALIBRAGE COMPLETE!

---

## 🐛 TROUBLESHOOTING

### "L'overlay ne s'affiche pas"
- L'overlay doit couvrir tout l'écran
- Assure-toi que le jeu est visible
- L'app Electron doit être en arrière-plan

### "La croix n'apparaît pas"
- La croix magenta **(+)** doit être visible au centre
- Bouge ta souris - elle doit la suivre
- Regarde le coin haut-gauche pour les coordonnées

### "Les coordonnées changent en bougeant"
- C'est NORMAL!
- Les coordonnées changent au fur et à mesure que tu bouges
- Clique quand tu es au bon endroit

### "J'ai cliqué au mauvais endroit"
- Appuie sur **ESC** pour annuler
- Ré-clique sur "📍 Pointer Keep" (ou Roll)
- Réessaye

### "Les champs ne se remplissent pas"
- Assure-toi que tu as cliqué dans la fenêtre du jeu
- Les coordonnées de l'overlay doivent être correctes
- Réessaye le calibrage

---

## 💡 TIPS & TRICKS

### 1. **Calibre en jour, pas la nuit**
- L'overlay est mieux visible avec du contraste
- Bonne lumière = plus facile de pointer

### 2. **Utilise une région raisonnablement grande**
- Région trop petite = OCR lent
- Région trop grande = OCR peut rater les stats
- Ideal: 600x400 pixels environ

### 3. **Les boutons peuvent être calibrés plusieurs fois**
- Si tu as cliqué au mauvais endroit, recommence
- L'ancienne valeur est écrasée

### 4. **Teste après chaque calibrage**
```
1. Calibre
2. Clique "Sauvegarder"
3. Clique "Init"
4. Ajoute un critère
5. Clique "Démarrer"
6. Regarde si ça marche
```

---

## 📸 CAPTURE DE RÉGION VISUELLE

Quand tu cliques sur "📦 Région Stats":

**1. Avant le clic:**
```
Info: 📍 Clique sur le coin HAUT-GAUCHE
```

**2. Après premier clic (coin haut-gauche):**
```
Info: 📍 Clique sur le coin BAS-DROIT
Zone: Petit carré jaune apparaît
```

**3. Après deuxième clic (coin bas-droit):**
```
✅ Région calibrée!
Zone: Elle disparaît
Champs: Auto-remplis
Notification: "Région calibrée! N'oublie pas de sauvegarder."
```

---

## ✅ RÉSUMÉ RAPIDE

1. Lance `npm start`
2. Prépare un item
3. Clique **"📍 Pointer Keep"** → Clique Keep → ✓
4. Clique **"📍 Pointer Roll"** → Clique Roll → ✓
5. Clique **"📦 Région Stats"** → Clique haut-gauche → Clique bas-droit → ✓
6. Clique **"💾 Sauvegarder"**
7. 🎉 DONE! Prêt à sniper!

---

**Questions?** Regarde les LOGS en bas de l'app pour voir ce qui se passe!
