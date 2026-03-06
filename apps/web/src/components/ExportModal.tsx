'use client';

import { useState } from 'react';
import { X, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Platform } from '@mindall/shared';

interface ExportModalProps {
  onClose: () => void;
  onExport: (platform: Platform) => void;
}

const platforms: { id: Platform; name: string; icon: any; color: string }[] = [
  { id: 'reels', name: 'Instagram Reels', icon: Instagram, color: 'bg-pink-600' },
  { id: 'tiktok', name: 'TikTok', icon: Instagram, color: 'bg-black' },
  { id: 'shorts', name: 'YouTube Shorts', icon: Youtube, color: 'bg-red-600' },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600' },
];

export default function ExportModal({ onClose, onExport }: ExportModalProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Exporter la vidéo</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const isSelected = selectedPlatform === platform.id;

            return (
              <button
                key={platform.id}
                onClick={() => setSelectedPlatform(platform.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isSelected
                    ? 'border-primary-500 bg-primary-600/20'
                    : 'border-gray-700 bg-gray-700/50 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`${platform.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">{platform.name}</div>
                    <div className="text-sm text-gray-400">
                      {platform.id === 'linkedin' ? '16:9' : '9:16'}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {selectedPlatform && (
          <div className="mb-6 p-4 bg-gray-700 rounded-lg">
            <h3 className="font-semibold mb-2">Paramètres d'export</h3>
            <div className="text-sm text-gray-400 space-y-1">
              <div>
                Résolution:{' '}
                {selectedPlatform === 'linkedin'
                  ? '1920x1080'
                  : '1080x1920'}
              </div>
              <div>
                Durée max:{' '}
                {selectedPlatform === 'reels' ? '90s' : '60s'}
              </div>
              <div>Format: MP4</div>
              <div>Qualité: Haute</div>
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
          >
            Annuler
          </button>
          <button
            onClick={() => {
              if (selectedPlatform) {
                onExport(selectedPlatform);
              }
            }}
            disabled={!selectedPlatform}
            className="flex-1 px-4 py-2 bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Exporter
          </button>
        </div>
      </div>
    </div>
  );
}
