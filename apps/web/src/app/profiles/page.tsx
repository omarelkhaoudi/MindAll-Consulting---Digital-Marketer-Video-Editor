'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Palette } from 'lucide-react';
import { profilesApi } from '@/lib/api';
import { Profile, BrandIdentity } from '@mindall/shared';

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [brandIdentities, setBrandIdentities] = useState<BrandIdentity[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [profilesRes, brandsRes] = await Promise.all([
        profilesApi.getAll(),
        profilesApi.getBrandIdentities(),
      ]);
      setProfiles(profilesRes.data);
      setBrandIdentities(brandsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      title: formData.get('title') as string,
      bio: formData.get('bio') as string,
      brandIdentityId: formData.get('brandIdentityId') as string,
    };

    try {
      await profilesApi.create(data);
      setShowCreateModal(false);
      loadData();
    } catch (error) {
      console.error('Error creating profile:', error);
    }
  };

  const handleCreateBrand = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      primaryColor: formData.get('primaryColor') as string,
      secondaryColor: formData.get('secondaryColor') as string,
      fontFamily: formData.get('fontFamily') as string,
      style: formData.get('style') as string,
    };

    try {
      await profilesApi.createBrandIdentity(data);
      setShowBrandModal(false);
      loadData();
    } catch (error) {
      console.error('Error creating brand:', error);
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
          <h1 className="text-4xl font-bold">Profils</h1>
          <div className="flex gap-4">
            <button
              onClick={() => setShowBrandModal(true)}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg flex items-center gap-2"
            >
              <Palette className="w-5 h-5" />
              Identité de marque
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Nouveau profil
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all"
            >
              <div
                className="w-full h-32 rounded-lg mb-4"
                style={{ backgroundColor: profile.brandIdentity.primaryColor }}
              />
              <h2 className="text-2xl font-semibold mb-2">{profile.name}</h2>
              <p className="text-gray-400 mb-2">{profile.title}</p>
              <p className="text-sm text-gray-500 mb-4">{profile.bio}</p>
              <div className="flex gap-2">
                <Link
                  href={`/profiles/${profile.id}`}
                  className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded-lg text-center"
                >
                  Voir
                </Link>
                <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Nouveau profil</h2>
              <form onSubmit={handleCreateProfile} className="space-y-4">
                <input
                  name="name"
                  placeholder="Nom"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <input
                  name="title"
                  placeholder="Titre"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <textarea
                  name="bio"
                  placeholder="Biographie"
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <select
                  name="brandIdentityId"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                >
                  <option value="">Sélectionner une identité</option>
                  {brandIdentities.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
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

        {showBrandModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md">
              <h2 className="text-2xl font-bold mb-4">Nouvelle identité</h2>
              <form onSubmit={handleCreateBrand} className="space-y-4">
                <input
                  name="name"
                  placeholder="Nom de l'identité"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <div className="flex gap-2">
                  <input
                    name="primaryColor"
                    type="color"
                    required
                    className="w-full h-12 bg-gray-700 rounded-lg"
                  />
                  <input
                    name="secondaryColor"
                    type="color"
                    className="w-full h-12 bg-gray-700 rounded-lg"
                  />
                </div>
                <input
                  name="fontFamily"
                  placeholder="Police (ex: Arial, Roboto)"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                />
                <select
                  name="style"
                  required
                  className="w-full px-4 py-2 bg-gray-700 rounded-lg"
                >
                  <option value="professional">Professionnel</option>
                  <option value="casual">Décontracté</option>
                  <option value="bold">Audacieux</option>
                  <option value="elegant">Élégant</option>
                </select>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBrandModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-700 rounded-lg"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-purple-600 rounded-lg"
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
