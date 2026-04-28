# ⚡ COMMANDS QUICK COPY-PASTE

## 🎯 PRÉPARER L'APP (Une fois)

```bash
cd c:\Users\zenos\Desktop\Sniper
npm install
```
⏳ Prend 2-3 minutes


## 🎮 CALIBRER LES COORDONNÉES (Une fois)

```bash
node calibrate.js
```
👉 Suis les instructions à l'écran


## 🚀 LANCER L'APP (Chaque fois que tu veux sniper)

```bash
npm start
```
👉 Double-clic sur le bouton "Init" dans l'interface
👉 Ajoute tes critères
👉 Clique "Démarrer"


## 🎁 CRÉER LE .EXE (Optionnel - une fois)

```bash
npm run build:win
```

Ou double-clic sur: `build.bat`

(Le fichier `.exe` sera dans `dist/LootTycoonSniper.exe`)


## 🔍 TESTER QUE TOUT MARCHE

```bash
node test-simple.js
```

(Doit afficher des checkmark ✓)


---

## 📋 RÉSUMÉ WORKFLOW

```
Jour 1:
  [1] npm install           ← Une fois
  [2] node calibrate.js     ← Une fois
  
Tous les jours:
  [3] npm start             ← Chaque session
  [4] Ajoute critères       ← Dans l'interface
  [5] Clique "Démarrer"     ← Snipe!
  
Une fois:
  [6] npm run build:win     ← Optionnel (créer .exe)
```


## 🎁 OPTION: SI TU VEUX LE .EXE

```bash
npm run build:win
```

Puis tu trouves le fichier dans:
```
c:\Users\zenos\Desktop\Sniper\dist\LootTycoonSniper.exe
```

Tu peux copier ce .exe n'importe où!


---

## ⚠️ SI QUELQUE CHOSE NE MARCHE PAS

```bash
# Recommence à zéro
npm install --legacy-peer-deps

# Puis recalibres
node calibrate.js

# Puis relance
npm start
```


## 📱 POUR MOBILE/AUTRE PC

1. Va dans: `dist/LootTycoonSniper.exe`
2. Copie le fichier
3. Colle-le n'importe où
4. Double-clic et c'est lancé!

Pas de Node.js requis! 🚀


---

C'est tout ce que tu dois savoir! 🎉

Utilise les commandes ci-dessus et tutto funziona!
