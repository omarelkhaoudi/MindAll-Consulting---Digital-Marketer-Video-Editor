# PowerShell setup script for Windows

Write-Host "🚀 Configuration de MindAll Video Editor..." -ForegroundColor Cyan

# Vérifier Node.js
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js n'est pas installé. Veuillez installer Node.js 18+" -ForegroundColor Red
    exit 1
}

# Vérifier FFmpeg
try {
    $ffmpegVersion = ffmpeg -version 2>&1 | Select-Object -First 1
    Write-Host "✅ FFmpeg installé" -ForegroundColor Green
} catch {
    Write-Host "⚠️  FFmpeg n'est pas installé. Veuillez installer FFmpeg pour le traitement vidéo" -ForegroundColor Yellow
    Write-Host "   Installez via: choco install ffmpeg" -ForegroundColor Yellow
}

# Installer les dépendances
Write-Host "📦 Installation des dépendances..." -ForegroundColor Cyan
npm install

# Build du package shared
Write-Host "🔨 Build du package shared..." -ForegroundColor Cyan
Set-Location packages/shared
npm run build
Set-Location ../..

# Créer les dossiers nécessaires
Write-Host "📁 Création des dossiers..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "apps/api/uploads" | Out-Null
New-Item -ItemType Directory -Force -Path "apps/api/exports" | Out-Null

Write-Host "✅ Configuration terminée !" -ForegroundColor Green
Write-Host ""
Write-Host "Pour démarrer le projet :" -ForegroundColor Cyan
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host "API: http://localhost:4000" -ForegroundColor Yellow
