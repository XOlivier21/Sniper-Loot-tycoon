# GUIDE DE TROUBLESHOOTING - Loot Tycoon Sniper

## ❌ Problèmes d'Installation

### "npm install échoue"
```
ERROR: npm ERR! code ERESOLVE
```

**Solution:**
```bash
npm install --legacy-peer-deps
```

Ou réinstalle Node.js en version LTS (v16+):
https://nodejs.org/

---

### "robotjs ne compile pas"
```
ERROR: Build failed for robotjs
```

**Solution pour Windows:**
1. Installe Visual Studio Build Tools: https://visualstudio.microsoft.com/visual-cpp-build-tools/
2. Réinstalle: `npm install`

**Alternative:** 
```bash
npm install --no-optional
```

---

## ❌ Problèmes OCR

### "OCR ne reconnaît rien / retourne vide"

**Vérifications:**
1. Les coordonnées de capture sont-elles correctes?
   - Lance `node calibrate.js` pour recalibrer
2. Le texte des stats est-il assez grand?
   - Augmente `captureWidth` et `captureHeight`
3. L'écran du jeu est-il bien éclairé?
   - L'OCR a besoin de bon contraste

**Debug:**
```javascript
// Ajoute ceci dans sniper-logic.js pour voir l'image capturée:
console.log('Image capturée:', ocrText);
```

---

### "OCR reconnaît n'importe quoi"

**Solutions:**
1. Reduis la région de capture (plus petit = mieux)
2. Assure-toi que SEULS les stats s'affichent (pas le reste de l'interface)
3. Teste avec une région plus grande: `captureWidth + 200, captureHeight + 200`

---

## ❌ Problèmes de Clics

### "Les clics ne fonctionnent pas"

**Débogage:**
1. Vérifie les coordonnées des boutons:
```bash
node calibrate.js
```

2. Teste manuellement:
```javascript
const mouse = require('./mouse-automation.js');
const m = new mouse();
await m.click(900, 500);  // Clique à ces coordonnées
```

3. La fenêtre du jeu doit être **en avant-plan**

---

### "Les clics sont à côté du bouton"

**Solutions:**
1. Recalibrer: `node calibrate.js`
2. Vérifier que le jeu n'a pas changé de résolution
3. Vérifier la position de la fenêtre (ne doit pas être décalée)

---

## ❌ Problèmes de Logique

### "Rien n'est gardé, tout est rollé"

**Causes possibles:**
1. Les critères ne sont pas satisfaits (c'est attendu!)
2. L'OCR ne reconnaît pas correctement les stats
3. Les noms de mods ne correspondent pas exactement

**Debug:**
- Diminue les valeurs minimales pour tester
- Ajoute des logs pour voir ce qui est reconnu

---

### "Des items sont gardés mais les critères ne sont pas bons"

**Cause:** Les noms des mods ne correspondent pas exactement

**Solutions:**
1. Regarde les logs pour voir les noms reconnus par OCR
2. Copie exactement ce nom dans tes critères
3. Vérifie les espaces, majuscules, accents

Exemple:
```
OCR reconnaît: "Critical chance"  (minuscule)
Ton critère:   "Critical Chance"  (majuscule)
→ NE CORRESPOND PAS
```

---

## ❌ Problèmes de Performance

### "Trop lent, prend 5 secondes par item"

**Solutions:**
1. Réduis `rollDelay` (ex: 1000 au lieu de 1500)
2. Réduis la région de capture: moins d'image = OCR plus rapide
3. Redémarre l'application (libère la mémoire)

---

### "Le PC ralentit beaucoup"

**Cause:** Tesseract.js utilise beaucoup de RAM

**Solutions:**
1. Ferme les autres applications
2. Augmente `rollDelay` pour laisser du temps
3. Redémarre l'app après chaque session

---

## ❌ Problèmes GUI

### "Interface Electron ne s'ouvre pas"

**Solutions:**
```bash
# Essaie en mode debug
npm run dev

# Ou réinstalle Electron
npm uninstall electron
npm install electron --save-dev
```

---

### "Les paramètres ne se sauvegardent pas"

**Cause:** config.json est en lecture seule ou le dossier n'a pas les permissions

**Solutions:**
```bash
# Sur Windows, clique droit sur le dossier
# Propriétés → Sécurité → Modifie les permissions
```

Ou lance la console avec Admin:
```bash
npm start
```

---

## ✅ CHECKLIST DE DEBUG

Avant de partager un problème, vérifie:

- [ ] `npm install` a réussi sans erreur
- [ ] Node.js v14+ installé (`node --version`)
- [ ] `node calibrate.js` fonctionne (affiche les coordonnées)
- [ ] config.json existe et a des valeurs sensées
- [ ] Loot Tycoon est ouvert et visible
- [ ] La fenêtre Electron s'ouvre (`npm start`)
- [ ] Les logs affichent quelque chose

---

## 🔍 LOGS UTILES

Regarde la section "📝 Logs" dans l'interface GUI:

- ✅ `[SUCCESS]` = Opération réussie
- 🔵 `[INFO]` = Information
- ❌ `[ERROR]` = Erreur (à investiguer)

---

## 😕 Problème non listé?

1. Regarde les logs (console de l'app)
2. Essaie de recalibrer
3. Réinstalle les dépendances
4. Redémarre l'app

---

**Still stuck?** Essaie:
- Réduire la région de capture
- Augmenter les délais
- Recalibrer le tout
