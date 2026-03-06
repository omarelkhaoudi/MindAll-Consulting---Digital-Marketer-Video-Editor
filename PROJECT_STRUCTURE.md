# 📁 Structure du Projet - MindAll Video Editor

## Vue d'Ensemble

```
MindAll Consulting - Digital Marketer  Video Editor/
├── apps/                          # Applications principales
│   ├── api/                      # API Backend (Node.js/Express)
│   │   ├── prisma/               # Configuration Prisma
│   │   │   ├── schema.prisma     # Schéma de base de données
│   │   │   └── migrations/        # Migrations de base de données
│   │   ├── src/                  # Code source de l'API
│   │   │   ├── index.ts          # Point d'entrée de l'API
│   │   │   ├── lib/              # Bibliothèques utilitaires
│   │   │   │   └── prisma.ts     # Client Prisma singleton
│   │   │   ├── middleware/       # Middlewares Express
│   │   │   │   └── errorHandler.ts
│   │   │   ├── routes/           # Routes API
│   │   │   │   ├── exports.ts    # Routes d'export vidéo
│   │   │   │   ├── profiles.ts   # Routes de profils
│   │   │   │   ├── projects.ts   # Routes de projets
│   │   │   │   └── upload.ts     # Routes d'upload
│   │   │   └── services/         # Services métier
│   │   │       └── videoProcessor.ts  # Traitement vidéo FFmpeg
│   │   ├── exports/              # Vidéos exportées (gitignored)
│   │   ├── uploads/              # Vidéos uploadées (gitignored)
│   │   ├── temp/                 # Fichiers temporaires (gitignored)
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── web/                      # Frontend (Next.js)
│       ├── src/
│       │   ├── app/              # Pages Next.js (App Router)
│       │   │   ├── editor/      # Page éditeur vidéo
│       │   │   ├── exports/     # Page des exports
│       │   │   ├── profiles/     # Page des profils
│       │   │   ├── projects/     # Page des projets
│       │   │   ├── upload/      # Page d'upload
│       │   │   ├── layout.tsx   # Layout principal
│       │   │   ├── page.tsx      # Page d'accueil
│       │   │   └── globals.css   # Styles globaux
│       │   ├── components/       # Composants React
│       │   │   ├── ExportModal.tsx
│       │   │   ├── MotionDesignPanel.tsx
│       │   │   ├── Navigation.tsx
│       │   │   └── Timeline.tsx
│       │   └── lib/              # Utilitaires frontend
│       │       └── api.ts        # Client API
│       ├── package.json
│       ├── next.config.js
│       ├── tailwind.config.js
│       └── tsconfig.json
│
├── packages/                     # Packages partagés
│   └── shared/                   # Types et utilitaires partagés
│       ├── src/
│       │   ├── types/            # Types TypeScript partagés
│       │   │   └── index.ts
│       │   └── index.ts
│       ├── dist/                 # Build output (gitignored)
│       ├── package.json
│       └── tsconfig.json
│
├── docs/                         # Documentation
│   ├── README.md                 # Index de la documentation
│   ├── FEATURES.md               # Liste des fonctionnalités
│   ├── INSTALLATION.md           # Guide d'installation
│   ├── QUICKSTART.md             # Guide de démarrage rapide
│   ├── PRISMA_SETUP.md          # Configuration Prisma
│   ├── MIGRATION_COMPLETE.md     # Migration vers Prisma
│   ├── VIDEO_PROCESSING_IMPROVEMENTS.md  # Traitement vidéo
│   ├── TEST_RESULTS.md           # Résultats des tests
│   └── NEXT_STEPS.md             # Prochaines étapes
│
├── scripts/                      # Scripts utilitaires
│   ├── setup.ps1                 # Script de setup Windows
│   └── setup.sh                  # Script de setup Linux/macOS
│
├── .gitignore                    # Fichiers ignorés par Git
├── .env.example                  # Exemple de configuration
├── package.json                  # Configuration monorepo
├── turbo.json                   # Configuration Turbo
├── README.md                     # README principal
└── PROJECT_STRUCTURE.md          # Ce fichier
```

## 📂 Détails des Dossiers

### `apps/api/`
**Backend API** - Serveur Express avec Prisma et FFmpeg

- **`prisma/`** : Configuration et migrations de la base de données
- **`src/routes/`** : Endpoints API REST
- **`src/services/`** : Logique métier (traitement vidéo)
- **`src/lib/`** : Utilitaires partagés (client Prisma)
- **`src/middleware/`** : Middlewares Express (gestion d'erreurs)

### `apps/web/`
**Frontend** - Application Next.js avec React et Tailwind

- **`src/app/`** : Pages Next.js (App Router)
- **`src/components/`** : Composants React réutilisables
- **`src/lib/`** : Utilitaires frontend (client API)

### `packages/shared/`
**Package partagé** - Types TypeScript partagés entre frontend et backend

- **`src/types/`** : Définitions de types (Profile, Project, etc.)
- **`dist/`** : Build output (généré automatiquement)

### `docs/`
**Documentation** - Toute la documentation du projet

- Guides d'installation et de démarrage
- Documentation technique
- Résultats de tests
- Planification

## 🗂️ Fichiers Importants

### Configuration
- **`package.json`** (racine) : Configuration monorepo avec Turbo
- **`turbo.json`** : Configuration des pipelines Turbo
- **`.gitignore`** : Fichiers à ignorer par Git
- **`.env.example`** : Template de configuration

### Base de Données
- **`apps/api/prisma/schema.prisma`** : Schéma de base de données
- **`apps/api/prisma/migrations/`** : Historique des migrations

### Documentation
- **`README.md`** : Vue d'ensemble du projet
- **`docs/README.md`** : Index de la documentation
- **`PROJECT_STRUCTURE.md`** : Ce fichier

## 🚫 Fichiers Ignorés (Git)

Les fichiers suivants sont ignorés par Git (voir `.gitignore`) :

- **`node_modules/`** : Dépendances npm
- **`.env`** : Variables d'environnement (sensible)
- **`*.db`** : Bases de données SQLite
- **`uploads/`** : Vidéos uploadées
- **`exports/`** : Vidéos exportées
- **`temp/`** : Fichiers temporaires
- **`dist/`**, **`.next/`** : Build outputs
- **`.turbo/`** : Cache Turbo

## 📝 Notes

- **Monorepo** : Utilise Turbo pour gérer les workspaces
- **TypeScript** : Tout le code est en TypeScript
- **Prisma** : ORM pour la base de données
- **FFmpeg** : Traitement vidéo côté serveur
- **Next.js** : Framework React pour le frontend

## 🔄 Workflow de Développement

1. **Modifier le code** dans `apps/` ou `packages/`
2. **Build automatique** via Turbo
3. **Tests** dans `docs/TEST_RESULTS.md`
4. **Documentation** mise à jour dans `docs/`

---

**Dernière mise à jour :** 2026-03-06

