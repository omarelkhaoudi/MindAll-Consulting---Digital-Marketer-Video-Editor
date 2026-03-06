'use client';

import Link from 'next/link';
import { Video, Users, Settings, Upload } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            MindAll Consulting
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            Plateforme de Montage Vidéo & Branding Personnel
          </p>
          <p className="text-gray-400">
            Créez des vidéos courtes percutantes pour maximiser votre visibilité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Link
            href="/profiles"
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <Users className="w-12 h-12 text-primary-400 mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">
              Profils
            </h2>
            <p className="text-gray-300 text-sm">
              Gérez vos entrepreneurs et personnalités publiques
            </p>
          </Link>

          <Link
            href="/projects"
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <Video className="w-12 h-12 text-primary-400 mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">
              Projets
            </h2>
            <p className="text-gray-300 text-sm">
              Créez et éditez vos projets vidéo
            </p>
          </Link>

          <Link
            href="/editor"
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <Settings className="w-12 h-12 text-primary-400 mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">
              Éditeur
            </h2>
            <p className="text-gray-300 text-sm">
              Éditeur vidéo avancé avec motion design
            </p>
          </Link>

          <Link
            href="/upload"
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <Upload className="w-12 h-12 text-primary-400 mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">
              Importer
            </h2>
            <p className="text-gray-300 text-sm">
              Importez vos interviews, conférences, podcasts
            </p>
          </Link>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">
            Transformez votre contenu long format en vidéos courtes optimisées
            pour les réseaux sociaux
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <span className="px-4 py-2 bg-primary-600/20 text-primary-300 rounded-full text-sm">
              Reels
            </span>
            <span className="px-4 py-2 bg-primary-600/20 text-primary-300 rounded-full text-sm">
              TikTok
            </span>
            <span className="px-4 py-2 bg-primary-600/20 text-primary-300 rounded-full text-sm">
              Shorts
            </span>
            <span className="px-4 py-2 bg-primary-600/20 text-primary-300 rounded-full text-sm">
              LinkedIn
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
