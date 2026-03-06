'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Video, Clock } from 'lucide-react';
import { projectsApi, profilesApi } from '@/lib/api';
import { VideoProject, Profile } from '@mindall/shared';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<VideoProject[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes, profilesRes] = await Promise.all([
        projectsApi.getAll(),
        profilesApi.getAll(),
      ]);
      setProjects(projectsRes.data);
      setProfiles(profilesRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      profileId: formData.get('profileId') as string,
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      sourceVideoUrl: formData.get('sourceVideoUrl') as string,
      duration: parseFloat(formData.get('duration') as string) || 0,
    };

    try {
      await projectsApi.create(data);
      setShowCreateModal(false);
      loadData();
    } catch (error) {
      console.error('Error creating project:', error);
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Projets Vidéo</h1>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Nouveau projet
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/editor/${project.id}`}
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all"
            >
              <div className="w-full h-48 bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                <Video className="w-16 h-16 text-gray-500" />
              </div>
              <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
              <p className="text-sm text-gray-400 mb-4">{project.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span
                  className={`px-3 py-1 rounded-full ${
                    project.status === 'ready'
                      ? 'bg-green-600/20 text-green-400'
                      : project.status === 'processing'
                      ? 'bg-yellow-600/20 text-yellow-400'
                      : 'bg-gray-600/20 text-gray-400'
                  }`}
                >
                  {project.status}
                </span>
                <div className="flex items-center gap-1 text-gray-400">
                  <Clock className="w-4 h-4" />
                  {Math.floor(project.duration)}s
                </div>
              </div>
            </Link>
          ))}
        </div>

        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Nouveau projet</h2>
              <form onSubmit={handleCreateProject} className="space-y-4">
                <select
                  name="profileId"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                >
                  <option value="">Sélectionner un profil</option>
                  {profiles.map((profile) => (
                    <option key={profile.id} value={profile.id}>
                      {profile.name}
                    </option>
                  ))}
                </select>
                <input
                  name="title"
                  placeholder="Titre du projet"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <textarea
                  name="description"
                  placeholder="Description"
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <input
                  name="sourceVideoUrl"
                  placeholder="URL de la vidéo source"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <input
                  name="duration"
                  type="number"
                  placeholder="Durée (secondes)"
                  step="0.1"
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-700 rounded-lg"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary-600 rounded-lg"
                  >
                    Créer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
