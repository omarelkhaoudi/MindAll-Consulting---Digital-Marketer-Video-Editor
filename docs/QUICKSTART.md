# Guide de Démarrage Rapide

## 🚀 Démarrage en 5 minutes

### 1. Installation

```bash
# Installer les dépendances
npm install

# Build du package shared
cd packages/shared && npm run build && cd ../..
```

### 2. Vérifier FFmpeg

```bash
ffmpeg -version
```

Si FFmpeg n'est pas installé :
- **Windows** : `choco install ffmpeg`
- **macOS** : `brew install ffmpeg`
- **Linux** : `sudo apt install ffmpeg`

### 3. Démarrer l'application

```bash
npm run dev
```

L'application sera accessible sur :
- **Frontend** : http://localhost:3000
- **API** : http://localhost:4000

## 📝 Premier Projet

### Étape 1 : Créer une Identité de Marque

1. Allez sur **Profils** → Cliquez sur **Identité de marque**
2. Remplissez :
   - Nom de l'identité
   - Couleurs (primaire et secondaire)
   - Police (ex: Arial, Roboto)
   - Style (professionnel, décontracté, etc.)

### Étape 2 : Créer un Profil

1. Cliquez sur **Nouveau profil**
2. Remplissez :
   - Nom de la personnalité
   - Titre
   - Biographie
   - Sélectionnez l'identité de marque créée

### Étape 3 : Importer une Vidéo

1. Allez sur **Importer**
2. Cliquez pour sélectionner une vidéo
3. Attendez la fin de l'upload
4. Notez l'URL de la vidéo

### Étape 4 : Créer un Projet

1. Allez sur **Projets** → **Nouveau projet**
2. Remplissez :
   - Sélectionnez le profil
   - Titre du projet
   - Description
   - URL de la vidéo source (de l'étape 3)
   - Durée (en secondes)

### Étape 5 : Éditer la Vidéo

1. Cliquez sur votre projet pour ouvrir l'éditeur
2. **Découper en segments** :
   - Naviguez dans la vidéo
   - Cliquez sur "Ajouter segment" pour marquer les moments clés
3. **Ajouter du Motion Design** :
   - Cliquez sur un segment dans la timeline
   - Ouvrez le panneau "Motion Design"
   - Ajoutez des titres, sous-titres, graphiques
   - Personnalisez les styles selon l'identité de marque

### Étape 6 : Exporter

1. Cliquez sur **Exporter**
2. Sélectionnez la plateforme (Reels, TikTok, Shorts, LinkedIn)
3. Cliquez sur **Exporter**
4. Allez sur **Exports** pour suivre le statut
5. Téléchargez la vidéo une fois terminée

## 🎯 Conseils

- **Segments courts** : Créez des segments de 10-30 secondes pour maximiser l'engagement
- **Motion Design** : Utilisez les couleurs de l'identité de marque pour la cohérence
- **Timing** : Les titres doivent apparaître au bon moment pour capter l'attention
- **Export** : Chaque plateforme a ses spécificités (durée, format) - choisissez selon votre objectif

## 🆘 Problèmes Courants

**L'éditeur ne charge pas la vidéo ?**
- Vérifiez que l'URL de la vidéo est correcte
- Assurez-vous que le serveur API est démarré

**L'export échoue ?**
- Vérifiez que FFmpeg est installé
- Vérifiez les logs du serveur API

**Les fichiers ne s'uploadent pas ?**
- Vérifiez la taille (max 500MB)
- Vérifiez le format (MP4, MOV, AVI, WebM)

## 📚 Documentation Complète

- [Installation détaillée](INSTALLATION.md)
- [Liste des fonctionnalités](FEATURES.md)
- [README principal](README.md)
