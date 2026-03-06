# Guide d'Installation - MindAll Video Editor

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** 18.0.0 ou supérieur
- **npm** ou **yarn**
- **FFmpeg** (pour le traitement vidéo)

### Installation de FFmpeg

#### Windows
```bash
# Via Chocolatey
choco install ffmpeg

# Ou téléchargez depuis https://ffmpeg.org/download.html
```

#### macOS
```bash
brew install ffmpeg
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install ffmpeg
```

## Installation du Projet

### 1. Cloner et installer les dépendances

```bash
# Installer les dépendances de tous les workspaces
npm install
```

### 2. Configuration de l'environnement

Créez un fichier `.env` dans `apps/api/` :

```env
PORT=4000
NODE_ENV=development
UPLOAD_DIR=./uploads
EXPORT_DIR=./exports
```

Créez un fichier `.env.local` dans `apps/web/` (optionnel) :

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 3. Build des packages partagés

```bash
# Build du package shared
cd packages/shared
npm run build
cd ../..
```

## Démarrage

### Mode Développement

```bash
# Démarrer tous les services en parallèle
npm run dev
```

Cela démarre :
- **Frontend** : http://localhost:3000
- **API** : http://localhost:4000

### Mode Production

```bash
# Build de tous les packages
npm run build

# Démarrer en production
npm start
```

## Structure des Dossiers

```
.
├── apps/
│   ├── web/              # Application Next.js (Frontend)
│   │   ├── src/
│   │   │   ├── app/      # Pages Next.js
│   │   │   ├── components/ # Composants React
│   │   │   └── lib/      # Utilitaires et API
│   │   └── package.json
│   └── api/              # API Express (Backend)
│       ├── src/
│       │   ├── routes/   # Routes API
│       │   ├── services/ # Services (traitement vidéo)
│       │   └── middleware/
│       └── package.json
├── packages/
│   └── shared/           # Types et utilitaires partagés
│       ├── src/
│       │   └── types/    # Types TypeScript
│       └── package.json
└── package.json          # Configuration monorepo
```

## Utilisation

1. **Créer un profil** : Allez sur `/profiles` et créez un entrepreneur/personnalité
2. **Créer une identité de marque** : Définissez les couleurs, polices, style
3. **Importer une vidéo** : Utilisez `/upload` pour importer votre contenu
4. **Créer un projet** : Créez un nouveau projet vidéo sur `/projects`
5. **Éditer** : Utilisez l'éditeur pour découper, ajouter du motion design
6. **Exporter** : Exportez pour Reels, TikTok, Shorts, ou LinkedIn

## Dépannage

### Erreur FFmpeg non trouvé
Assurez-vous que FFmpeg est installé et accessible dans votre PATH :
```bash
ffmpeg -version
```

### Erreur de port déjà utilisé
Changez le port dans `apps/api/.env` ou arrêtez le processus utilisant le port.

### Erreurs de build TypeScript
```bash
# Nettoyer et rebuilder
rm -rf node_modules packages/*/dist apps/*/.next
npm install
npm run build
```

## Support

Pour toute question, contactez l'équipe MindAll Consulting.
