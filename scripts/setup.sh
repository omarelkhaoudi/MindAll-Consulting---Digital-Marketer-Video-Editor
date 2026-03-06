#!/bin/bash

echo "🚀 Configuration de MindAll Video Editor..."

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js 18+"
    exit 1
fi

echo "✅ Node.js $(node -v)"

# Vérifier FFmpeg
if ! command -v ffmpeg &> /dev/null; then
    echo "⚠️  FFmpeg n'est pas installé. Veuillez installer FFmpeg pour le traitement vidéo"
    echo "   Windows: choco install ffmpeg"
    echo "   macOS: brew install ffmpeg"
    echo "   Linux: sudo apt install ffmpeg"
else
    echo "✅ FFmpeg $(ffmpeg -version | head -n 1)"
fi

# Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

# Build du package shared
echo "🔨 Build du package shared..."
cd packages/shared
npm run build
cd ../..

# Créer les dossiers nécessaires
echo "📁 Création des dossiers..."
mkdir -p apps/api/uploads
mkdir -p apps/api/exports

echo "✅ Configuration terminée !"
echo ""
echo "Pour démarrer le projet :"
echo "  npm run dev"
echo ""
echo "Frontend: http://localhost:3000"
echo "API: http://localhost:4000"
