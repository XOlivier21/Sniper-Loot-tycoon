# Architecture - Loot Tycoon Sniper

## 📊 Schéma du flux

```
┌─────────────────────────────────────────────────────────────┐
│              LOOT TYCOON SNIPER - ARCHITECTURE              │
└─────────────────────────────────────────────────────────────┘

                    ┌──────────────┐
                    │ Électron App │
                    │  (GUI)       │
                    └──────────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
    ┌────▼────┐    ┌──────▼──────┐    ┌───▼───────┐
    │ main.js │    │  index.html  │    │ preload.js│
    │         │    │  (Interface) │    │ (IPC)     │
    └────┬────┘    └──────┬───────┘    └───┬───────┘
         │                │                 │
         └────────────────┼─────────────────┘
                          │
         ┌────────────────▼────────────────┐
         │   SNIPER LOGIC                  │
         │  (sniper-logic.js)              │
         │                                 │
         │  • Charge config.json           │
         │  • Lance la boucle OCR          │
         │  • Prend les décisions          │
         │  • Contrôle les clics           │
         └────────────────┬────────────────┘
         
         ┌─────────────┬──────────────┐
         │             │              │
    ┌────▼────────┐  ┌─▼──────────┐  ┌─▼──────────────┐
    │ OCR Reader  │  │   Mouse    │  │  Config        │
    │ (OCR.js)    │  │  Automation│  │  (config.json) │
    │             │  │  (mouse.js)│  │                │
    │ • Capture   │  │            │  │ • Critères     │
    │ • Recognize │  │ • Click    │  │ • Coordonnées  │
    │ • Parse     │  │ • Type     │  │ • Délais       │
    │ • Compare   │  │ • Sequence │  │                │
    └─────────────┘  └────────────┘  └────────────────┘

                           │
                           ▼
                    ┌─────────────┐
                    │ Loot Tycoon │
                    │     Game    │
                    └─────────────┘
```

## 🔄 Cycle de Sniper

```
START
  │
  ├─► INITIALIZE
  │    • Load config
  │    • Init Tesseract OCR
  │    • Init mouse automation
  │
  └─► MAIN LOOP
       │
       ├─► 1️⃣ CAPTURE SCREEN
       │    • Take screenshot of captureRegion
       │
       ├─► 2️⃣ OCR RECOGNITION
       │    • Extract text using Tesseract.js
       │    • Recognize stats and values
       │
       ├─► 3️⃣ PARSE STATS
       │    • Extract mod names
       │    • Extract values
       │    • Create stats object
       │
       ├─► 4️⃣ COMPARE WITH CRITERIA
       │    • Check if stats >= min values
       │    • All criteria must match (AND logic)
       │
       ├─► 5️⃣ DECISION
       │    ├─ YES: Click "KEEP" ✓
       │    │       Log: "SNIPED!"
       │    │       Increment stats
       │    │
       │    └─ NO: Click "ROLL" ✗
       │           Log: "Stats insufficient"
       │           Increment stats
       │
       ├─► 6️⃣ WAIT
       │    • Sleep rollDelay milliseconds
       │
       └─► REPEAT or STOP
```

## 📁 Hiérarchie des fichiers

```
sniper/
├── package.json              # Dépendances et scripts
├── config.json              # Configuration (coordonnées, critères)
├── README.md                # Documentation complète
├── QUICKSTART.md            # Démarrage rapide
├── TROUBLESHOOTING.md       # Guide de troubleshooting
├── examples-config.js       # Exemples de critères
│
├── CORE (Logique)
│   ├── main.js              # Point d'entrée Electron
│   ├── sniper-logic.js      # Logique principale du sniper
│   ├── ocr-reader.js        # Module OCR Tesseract
│   ├── mouse-automation.js  # Simulation de clics/touches
│   └── calibrate.js         # Utilitaire de calibrage
│
├── GUI (Interface Electron)
│   ├── index.html           # Interface utilisateur
│   └── preload.js           # IPC bridge sécurisé
│
└── .gitignore              # Fichiers à ignorer
```

## 🔌 Modules Externes

```
┌────────────────────────────────────────┐
│       Dépendances du Projet            │
└────────────────────────────────────────┘

tesseract.js
  • OCR (reconnaissance de texte)
  • Reconnaît le texte à l'écran
  • ML-powered, très précis

robotjs
  • Automation de souris/clavier
  • Simulation de clics
  • Compatible Windows

electron
  • Framework GUI multi-plateforme
  • Créer l'interface utilisateur
  • IPC communication

express (optionnel)
  • API REST
  • Pour futurs développements
```

## 🎛️ Flow IPC (Electron)

```
┌─────────────────┐
│  Renderer       │
│  (index.html)   │
└────────┬────────┘
         │ window.sniperAPI.startSniper()
         │
         ├─────────────────────────────┐
         │                             │
    ┌────▼────┐               ┌────────▼─────┐
    │ IPC Send │              │ IPC Receive  │
    │(async)  │               │(main.js)     │
    └────┬────┘               └────────┬─────┘
         │                             │
         │◄─────────────│ invoke ──────┤
         │              │              │
    ┌────▼────┐    ┌────▼─────┐   ┌───────────┐
    │ Await    │    │ Handler  │   │Start Loop │
    │ Promise  │    │ Function │   │           │
    └──────────┘    └──────────┘   └───────────┘
         │
         │ { success: true }
         │
    ┌────▼─────────┐
    │ Update GUI   │
    │ Show result  │
    └──────────────┘
```

## 🔐 Security Considerations

```
Preload.js (Sécurité)
  │
  ├─ contextIsolation: true
  │  │ Main (Electron) et Renderer (HTML) isolés
  │  └─ Communication seulement par IPC
  │
  ├─ nodeIntegration: false
  │  │ Pas accès direct à Node.js depuis HTML
  │  └─ Prévient l'injection de code
  │
  └─ Exposed APIs
     └─ Seules les fonctions sniperAPI sont accessibles
```

## 🚀 Performance

```
OCR Recognition Issues:
  • Grande région = OCR lent
  • Solution: Réduire region capture

CPU Usage:
  • Tesseract utilise 1-2 CPU cores
  • mouse clicks sont rapides (< 100ms)
  • Solution: Augmenter rollDelay si besoin

Memory:
  • Tesseract ~200-300 MB
  • Electron app ~300-400 MB
  • Total: ~600-700 MB
```

## 📈 Exemple complet d'une itération

```
[14:25:30] ✓ Application démarrée
[14:25:31] ✓ Sniper initialisé
[14:25:32] ✓ Sniper démarré

[14:25:32] 📸 Capture de screenshot...
[14:25:33] 🔍 OCR en cours...
[14:25:34] ✓ Stats détectées:
           Critical Chance: 18
           Attack Speed: 1.3
           
[14:25:34] ✓ SNIPER! Item valide!
           Clic sur Keep à (900, 500)
           
[14:25:35] 📊 Stats: 1 rolled, 1 sniped

[14:25:36] 📸 Capture de screenshot...
[14:25:37] 🔍 OCR en cours...
[14:25:38] ✓ Stats détectées:
           Critical Chance: 8    ← MOINS QUE 15 (min)
           Attack Speed: 0.9
           
[14:25:38] ✗ Stats insuffisantes, roll suivant...
           Clic sur Roll à (1000, 500)
           
[14:25:39] 📊 Stats: 2 rolled, 1 sniped
```

---

**Besoin d'clarifications sur l'architecture?** Consulte README.md
