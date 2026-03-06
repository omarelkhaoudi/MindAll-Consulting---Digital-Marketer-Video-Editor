'use client';

import { useState } from 'react';
import { Upload as UploadIcon, FileVideo, Check } from 'lucide-react';
import { uploadApi } from '@/lib/api';

export default function UploadPage() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError(null);
    setUploadedFile(null);

    try {
      const res = await uploadApi.uploadVideo(file, (prog) => {
        setProgress(prog);
      });
      setUploadedFile(res.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erreur lors de l\'upload');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Importer une vidéo</h1>

        <div className="bg-gray-800 rounded-xl p-8">
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-12 text-center">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
              id="video-upload"
              disabled={uploading}
            />
            <label
              htmlFor="video-upload"
              className={`cursor-pointer flex flex-col items-center gap-4 ${
                uploading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <UploadIcon className="w-16 h-16 text-gray-400" />
              <div>
                <p className="text-xl font-semibold mb-2">
                  Cliquez pour sélectionner une vidéo
                </p>
                <p className="text-gray-400 text-sm">
                  Formats supportés: MP4, MOV, AVI, WebM (max 500MB)
                </p>
              </div>
            </label>
          </div>

          {uploading && (
            <div className="mt-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Upload en cours...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-600/20 border border-red-600 rounded-lg text-red-400">
              {error}
            </div>
          )}

          {uploadedFile && (
            <div className="mt-6 p-4 bg-green-600/20 border border-green-600 rounded-lg">
              <div className="flex items-center gap-3">
                <Check className="w-6 h-6 text-green-400" />
                <div>
                  <p className="font-semibold text-green-400">
                    Upload réussi !
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    {uploadedFile.originalName}
                  </p>
                  <p className="text-sm text-gray-400">
                    Taille: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    URL: {uploadedFile.url}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Conseils d'import</h2>
          <ul className="space-y-2 text-gray-300">
            <li>• Utilisez des vidéos de haute qualité pour de meilleurs résultats</li>
            <li>• Les interviews, conférences et podcasts fonctionnent mieux</li>
            <li>• Assurez-vous que l'audio est clair et audible</li>
            <li>• Les vidéos plus longues peuvent être découpées en segments</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
