'use client';

import { useEffect, useState } from 'react';
import { Download, CheckCircle, XCircle, Clock } from 'lucide-react';
import { exportsApi } from '@/lib/api';
import { ExportJob } from '@mindall/shared';

export default function ExportsPage() {
  const [exports, setExports] = useState<ExportJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExports();
    const interval = setInterval(loadExports, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const loadExports = async () => {
    try {
      const res = await exportsApi.getAll();
      setExports(res.data.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    } catch (error) {
      console.error('Error loading exports:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-400 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold mb-8">Exports</h1>

        <div className="space-y-4">
          {exports.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              Aucun export pour le moment
            </div>
          ) : (
            exports.map((exportJob) => (
              <div
                key={exportJob.id}
                className="bg-gray-800 rounded-xl p-6 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  {getStatusIcon(exportJob.status)}
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg">
                        {exportJob.platform.toUpperCase()}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          exportJob.status === 'completed'
                            ? 'bg-green-600/20 text-green-400'
                            : exportJob.status === 'failed'
                            ? 'bg-red-600/20 text-red-400'
                            : exportJob.status === 'processing'
                            ? 'bg-yellow-600/20 text-yellow-400'
                            : 'bg-gray-600/20 text-gray-400'
                        }`}
                      >
                        {exportJob.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      Créé le{' '}
                      {new Date(exportJob.createdAt).toLocaleString('fr-FR')}
                    </p>
                    {exportJob.error && (
                      <p className="text-sm text-red-400 mt-1">
                        Erreur: {exportJob.error}
                      </p>
                    )}
                  </div>
                </div>

                {exportJob.status === 'completed' && exportJob.outputUrl && (
                  <a
                    href={exportJob.outputUrl}
                    download
                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Télécharger
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
