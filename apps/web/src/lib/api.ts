import axios from 'axios';
import {
  Profile,
  BrandIdentity,
  VideoProject,
  VideoSegment,
  MotionElement,
  ExportJob,
  Platform,
} from '@mindall/shared';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Profiles API
export const profilesApi = {
  getAll: () => api.get<Profile[]>('/api/profiles'),
  getById: (id: string) => api.get<Profile>(`/api/profiles/${id}`),
  create: (data: Partial<Profile>) => api.post<Profile>('/api/profiles', data),
  update: (id: string, data: Partial<Profile>) =>
    api.put<Profile>(`/api/profiles/${id}`, data),
  delete: (id: string) => api.delete(`/api/profiles/${id}`),
  getBrandIdentities: () => api.get<BrandIdentity[]>('/api/profiles/brand-identities/all'),
  createBrandIdentity: (data: Partial<BrandIdentity>) =>
    api.post<BrandIdentity>('/api/profiles/brand-identities', data),
};

// Projects API
export const projectsApi = {
  getAll: (profileId?: string) =>
    api.get<VideoProject[]>('/api/projects', {
      params: profileId ? { profileId } : {},
    }),
  getById: (id: string) => api.get<VideoProject>(`/api/projects/${id}`),
  create: (data: Partial<VideoProject>) =>
    api.post<VideoProject>('/api/projects', data),
  update: (id: string, data: Partial<VideoProject>) =>
    api.put<VideoProject>(`/api/projects/${id}`, data),
  addSegment: (projectId: string, data: Partial<VideoSegment>) =>
    api.post<VideoSegment>(`/api/projects/${projectId}/segments`, data),
  getSegments: (projectId: string) =>
    api.get<VideoSegment[]>(`/api/projects/${projectId}/segments`),
  addMotionElement: (segmentId: string, data: Partial<MotionElement>) =>
    api.post<MotionElement>(
      `/api/projects/segments/${segmentId}/elements`,
      data
    ),
  getMotionElements: (segmentId: string) =>
    api.get<MotionElement[]>(`/api/projects/segments/${segmentId}/elements`),
};

// Upload API
export const uploadApi = {
  uploadVideo: (file: File, onProgress?: (progress: number) => void) => {
    const formData = new FormData();
    formData.append('video', file);
    return api.post('/api/upload/video', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(progress);
        }
      },
    });
  },
  getVideoInfo: (filename: string) =>
    api.get(`/api/upload/video/${filename}/info`),
};

// Exports API
export const exportsApi = {
  getAll: (projectId?: string) =>
    api.get<ExportJob[]>('/api/exports', {
      params: projectId ? { projectId } : {},
    }),
  getById: (id: string) => api.get<ExportJob>(`/api/exports/${id}`),
  create: (projectId: string, platform: Platform) =>
    api.post<ExportJob>('/api/exports', { projectId, platform }),
  getPlatformSpecs: () => api.get('/api/exports/platforms/specs'),
};
