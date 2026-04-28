# DÉMARRAGE RAPIDE - Loot Tycoon Sniper

## 🚀 Première utilisation

### 1. Installation (une seule fois)
```bash
npm install
```

### 2. Calibrage des coordonnées ⚠️ IMPORTANT
```bash
node calibrate.js
```
Suis les étapes pour trouver:
- Position des boutons Keep/Roll
- Région de capture OCR

## 🎮 Utilisation

### Lancer l'interface GUI
```bash
npm start
```

### Configurer tes critères
1. Ouvre l'interface
2. Ajoute tes mods (ex: Critical Chance >= 15)
3. Configure les délais si besoin
4. Clique "Initialiser" puis "Démarrer"

## 📋 Checklist avant de lancer

- [ ] Node.js installé
- [ ] Calibrage fait avec `node calibrate.js`
- [ ] config.json mis à jour avec tes coordonnées
- [ ] Loot Tycoon ouvert et l'Arena visible
- [ ] Au moins un critère ajouté

## 🔧 Fichiers importants

- `config.json` - Configuration des coordonnées et critères
- `sniper-logic.js` - Logique principale
- `ocr-reader.js` - Module OCR (Tesseract)
- `mouse-automation.js` - Simulation de clics

## 💡 Tips

- Commence par tester avec une région large de capture
- Utilise des critères simples d'abord
- Augmente `rollDelay` si trop rapide
- Regarde les logs pour debug

## 🐛 Problèmes?

Voir README.md section "Troubleshooting"

---

**Questions sur les coordonnées?**
- Lance `node calibrate.js` pour recalibrer
- Augmente la région de capture si OCR ne reconnaît rien
