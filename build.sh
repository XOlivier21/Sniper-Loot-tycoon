#!/bin/bash
# Script de build para crear el .exe

echo "╔════════════════════════════════════════╗"
echo "║  LOOT TYCOON SNIPER - BUILD .EXE      ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Verifica que npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé!"
    echo "Télécharge Node.js depuis: https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found"
echo ""

# Instale les dépendances
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed"
    exit 1
fi

echo "✓ Dependencies installed"
echo ""

# Build el .exe
echo "🔨 Building .exe..."
npm run build:win

if [ $? -eq 0 ]; then
    echo ""
    echo "╔════════════════════════════════════════╗"
    echo "║         ✅ BUILD RÉUSSI!              ║"
    echo "╚════════════════════════════════════════╝"
    echo ""
    echo "📍 Le .exe se trouve dans: dist/"
    echo ""
    echo "Tu peux maintenant:"
    echo "  1. Copier le fichier .exe n'importe où"
    echo "  2. Le lancer directement sans Node.js"
    echo ""
else
    echo "❌ Build failed"
    exit 1
fi
