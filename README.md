# MindAll Consulting - Plateforme de Montage Vidéo

Plateforme professionnelle de création de contenu vidéo court pour le branding personnel d'entrepreneurs et personnalités publiques.

## 🎯 Fonctionnalités

- **Édition vidéo avancée** : Transformation de contenu long format en vidéos courtes percutantes (30-60 secondes)
- **Motion Design** : Titres animés, sous-titres dynamiques, graphiques personnalisés
- **Multi-plateformes** : Export optimisé pour Reels, TikTok, Shorts, LinkedIn
- **Gestion multi-profils** : Support de plusieurs entrepreneurs avec identités de marque distinctes
- **Bibliothèque de contenu** : Gestion centralisée des interviews, conférences, podcasts
- **Storytelling optimisé** : Rythme, engagement et rétention maximisés

## 🏗️ Architecture

Monorepo avec :
- `apps/web` : Interface Next.js pour l'édition et la gestion
- `apps/api` : API Node.js/Express pour le traitement vidéo
- `packages/shared` : Types et utilitaires partagés

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+
- FFmpeg installé sur le système
- PostgreSQL (optionnel pour la production)

### Installation

```bash
# Installer les dépendances
npm install

# Démarrer en mode développement
npm run dev
```

L'application sera accessible sur :
- Frontend : http://localhost:3000
- API : http://localhost:4000

## 📦 Technologies

- **Frontend** : Next.js 14, React, TypeScript, Tailwind CSS
- **Backend** : Node.js, Express, TypeScript
- **Traitement vidéo** : FFmpeg, fluent-ffmpeg
- **Base de données** : PostgreSQL, Prisma ORM
- **Stockage** : Système de fichiers local (configurable pour S3)

## 📝 Structure du projet

```
.
├── apps/
│   ├── web/          # Application Next.js (Frontend)
│   └── api/          # API Express (Backend)
├── packages/
│   └── shared/       # Types et utilitaires partagés
├── docs/             # Documentation complète
├── scripts/          # Scripts de setup
└── package.json
```

Pour plus de détails, consultez **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** et **[docs/README.md](./docs/README.md)**.

## 🎨 Utilisation

1. **Créer un profil** : Ajoutez un entrepreneur ou personnalité publique
2. **Importer du contenu** : Uploadez interviews, conférences, podcasts
3. **Éditer** : Utilisez l'éditeur pour créer des vidéos courtes
4. **Personnaliser** : Ajoutez motion design, sous-titres, graphiques
5. **Exporter** : Génèrez des formats optimisés pour chaque plateforme

## 📚 Documentation

Toute la documentation est disponible dans le dossier [`docs/`](./docs/) :

- **[Guide de démarrage rapide](./docs/QUICKSTART.md)**
- **[Guide d'installation](./docs/INSTALLATION.md)**
- **[Liste des fonctionnalités](./docs/FEATURES.md)**
- **[Structure du projet](./PROJECT_STRUCTURE.md)**

## 📄 Licence

Propriétaire - MindAll Consulting
