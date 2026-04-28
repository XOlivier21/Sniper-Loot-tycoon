@echo off
REM Script Windows pour builder le .exe

echo.
echo ╔════════════════════════════════════════╗
echo ║  LOOT TYCOON SNIPER - BUILD .EXE      ║
echo ╚════════════════════════════════════════╝
echo.

REM Vérifie que npm est installé
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm n'est pas installé!
    echo Télécharge Node.js depuis: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js détecté
echo.

REM Installe les dépendances
echo 📦 Installation des dépendances...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Installation échouée
    pause
    exit /b 1
)

echo ✓ Dépendances installées
echo.

REM Build le .exe
echo 🔨 Construction du .exe...
call npm run build:win

if %errorlevel% eq 0 (
    echo.
    echo ╔════════════════════════════════════════╗
    echo ║       ✅ BUILD RÉUSSI!                ║
    echo ╚════════════════════════════════════════╝
    echo.
    echo 📍 Le fichier .exe se trouve dans: dist\
    echo.
    echo Tu peux maintenant:
    echo  1. Copier le fichier .exe n'importe où
    echo  2. Le lancer directement sans Node.js
    echo.
    pause
) else (
    echo ❌ Build échoué
    pause
    exit /b 1
)
