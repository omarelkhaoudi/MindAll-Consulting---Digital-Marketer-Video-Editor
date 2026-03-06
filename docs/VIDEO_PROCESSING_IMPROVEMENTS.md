# 🎬 Améliorations du Traitement Vidéo - FFmpeg

## 📊 Résumé des Améliorations

Le service `videoProcessor.ts` a été complètement réécrit pour implémenter un traitement vidéo professionnel avec FFmpeg.

## ✨ Nouvelles Fonctionnalités

### 1. **Récupération des Données depuis Prisma**
- ✅ Récupération complète du projet avec segments et motion elements
- ✅ Validation de l'existence du projet et de la vidéo source
- ✅ Gestion des relations Prisma automatiques

### 2. **Traitement des Segments Vidéo**
- ✅ Découpage précis des segments avec `seekInput` et `duration`
- ✅ Support de plusieurs segments avec concaténation automatique
- ✅ Export de la vidéo complète si aucun segment n'est défini
- ✅ Validation de la durée maximale par plateforme

### 3. **Motion Design avec FFmpeg**
- ✅ Ajout de titres et sous-titres avec `drawtext`
- ✅ Positionnement précis (X, Y en pourcentage)
- ✅ Personnalisation complète (couleur, taille, police, opacité)
- ✅ Timing précis (début et durée)
- ✅ Support multi-plateformes (Windows, macOS, Linux) pour les polices

### 4. **Export Multi-Plateformes**
- ✅ Résolutions optimisées par plateforme :
  - **Reels/TikTok/Shorts** : 1080x1920 (9:16)
  - **LinkedIn** : 1920x1080 (16:9)
- ✅ Respect des durées maximales :
  - **Reels** : 90 secondes max
  - **TikTok/Shorts/LinkedIn** : 60 secondes max
- ✅ Codec H.264 avec AAC pour compatibilité maximale
- ✅ Qualité optimisée (CRF 23, preset medium)

### 5. **Gestion d'Erreurs Robuste**
- ✅ Validation des fichiers d'entrée
- ✅ Messages d'erreur détaillés et informatifs
- ✅ Nettoyage automatique des fichiers temporaires en cas d'erreur
- ✅ Logging complet pour le débogage

## 🔧 Fonctions Implémentées

### `getVideoMetadata(videoPath: string)`
Récupère les métadonnées vidéo (largeur, hauteur, durée, FPS) via ffprobe.

### `getFontPath(fontFamily: string)`
Trouve le chemin de la police selon l'OS :
- **Windows** : `C:/Windows/Fonts/`
- **macOS** : `/System/Library/Fonts/` ou `/Library/Fonts/`
- **Linux** : `/usr/share/fonts/` ou `~/.fonts/`

### `buildMotionDesignFilter(...)`
Construit les filtres FFmpeg `drawtext` pour les éléments de motion design :
- Échappement des caractères spéciaux
- Conversion des couleurs hex en format BGR pour FFmpeg
- Calcul des positions absolues
- Gestion de l'opacité et du timing

### `processSegment(...)`
Traite un segment vidéo avec :
- Découpage précis
- Redimensionnement selon la plateforme
- Application des motion design elements
- Encodage optimisé

### `concatenateSegments(...)`
Concatène plusieurs segments en une seule vidéo :
- Utilise un fichier concat pour FFmpeg
- Codec copy pour éviter la ré-encodage
- Nettoyage automatique des fichiers temporaires

### `exportVideo(jobId, projectId, platform)`
Fonction principale qui :
1. Récupère le projet depuis Prisma
2. Vérifie l'existence de la vidéo source
3. Traite chaque segment avec motion design
4. Concatène les segments si nécessaire
5. Exporte avec les bonnes spécifications
6. Nettoie les fichiers temporaires

## 📝 Exemple d'Utilisation

```typescript
// Dans routes/exports.ts
exportVideo(jobId, projectId, 'reels')
  .then((outputUrl) => {
    // Mise à jour du job dans Prisma
    await prisma.exportJob.update({
      where: { id: jobId },
      data: {
        status: 'completed',
        outputUrl,
        completedAt: new Date(),
      },
    });
  })
  .catch((error) => {
    // Gestion d'erreur
    await prisma.exportJob.update({
      where: { id: jobId },
      data: {
        status: 'failed',
        error: error.message,
        completedAt: new Date(),
      },
    });
  });
```

## 🎯 Spécifications Techniques

### Codec et Qualité
- **Codec vidéo** : H.264 (libx264)
- **Codec audio** : AAC
- **Preset** : medium (équilibre vitesse/qualité)
- **CRF** : 23 (qualité haute)
- **Pixel format** : yuv420p (compatibilité maximale)

### Résolutions par Plateforme
| Plateforme | Résolution | Ratio | Durée Max |
|------------|------------|-------|-----------|
| Reels | 1080x1920 | 9:16 | 90s |
| TikTok | 1080x1920 | 9:16 | 60s |
| Shorts | 1080x1920 | 9:16 | 60s |
| LinkedIn | 1920x1080 | 16:9 | 60s |

## 🔍 Logging et Monitoring

Le service inclut un logging détaillé :
- Début de l'export avec job ID et plateforme
- Métadonnées vidéo détectées
- Progression de chaque segment
- Commandes FFmpeg exécutées
- Erreurs détaillées avec contexte

## ⚠️ Prérequis

1. **FFmpeg installé** sur le système
   - Windows : `choco install ffmpeg`
   - macOS : `brew install ffmpeg`
   - Linux : `sudo apt install ffmpeg`

2. **Polices système** disponibles pour les motion design

3. **Espace disque** suffisant pour les fichiers temporaires

## 🚀 Prochaines Améliorations Possibles

- [ ] Support des animations de motion design (fade in/out, slide, etc.)
- [ ] Support des graphiques et overlays (images, logos)
- [ ] Transcription automatique et sous-titres générés
- [ ] Filtres vidéo (brightness, contrast, saturation)
- [ ] Support de plusieurs pistes audio
- [ ] Watermarking automatique
- [ ] Compression optimisée par plateforme
- [ ] Traitement asynchrone avec queue (Bull, BullMQ)

## 📚 Ressources

- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)
- [FFmpeg Filters](https://ffmpeg.org/ffmpeg-filters.html)
- [Drawtext Filter](https://ffmpeg.org/ffmpeg-filters.html#drawtext)
- [Fluent FFmpeg](https://github.com/fluent-ffmpeg/node-fluent-ffmpeg)

