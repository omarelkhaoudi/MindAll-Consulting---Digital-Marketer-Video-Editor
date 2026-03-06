export type Platform = 'reels' | 'tiktok' | 'shorts' | 'linkedin';

export interface BrandIdentity {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  logo?: string;
  fontFamily: string;
  style: 'professional' | 'casual' | 'bold' | 'elegant';
  createdAt: Date;
  updatedAt: Date;
}

export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar?: string;
  brandIdentityId: string;
  brandIdentity: BrandIdentity;
  createdAt: Date;
  updatedAt: Date;
}

export interface VideoProject {
  id: string;
  profileId: string;
  profile: Profile;
  title: string;
  description?: string;
  sourceVideoUrl: string;
  duration: number; // in seconds
  status: 'draft' | 'processing' | 'ready' | 'exported';
  createdAt: Date;
  updatedAt: Date;
}

export interface VideoSegment {
  id: string;
  projectId: string;
  startTime: number; // in seconds
  endTime: number; // in seconds
  order: number;
}

export interface MotionElement {
  id: string;
  segmentId: string;
  type: 'title' | 'subtitle' | 'graphic' | 'overlay';
  content: string;
  position: { x: number; y: number };
  style: {
    fontSize?: number;
    color?: string;
    fontFamily?: string;
    animation?: string;
    opacity?: number;
  };
  startTime: number; // relative to segment
  duration: number;
}

export interface ExportSettings {
  platform: Platform;
  resolution: { width: number; height: number };
  aspectRatio: string;
  maxDuration: number; // in seconds
  format: 'mp4' | 'mov';
  quality: 'low' | 'medium' | 'high';
}

export interface ExportJob {
  id: string;
  projectId: string;
  platform: Platform;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  outputUrl?: string;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export const PLATFORM_SPECS: Record<Platform, ExportSettings> = {
  reels: {
    platform: 'reels',
    resolution: { width: 1080, height: 1920 },
    aspectRatio: '9:16',
    maxDuration: 90,
    format: 'mp4',
    quality: 'high',
  },
  tiktok: {
    platform: 'tiktok',
    resolution: { width: 1080, height: 1920 },
    aspectRatio: '9:16',
    maxDuration: 60,
    format: 'mp4',
    quality: 'high',
  },
  shorts: {
    platform: 'shorts',
    resolution: { width: 1080, height: 1920 },
    aspectRatio: '9:16',
    maxDuration: 60,
    format: 'mp4',
    quality: 'high',
  },
  linkedin: {
    platform: 'linkedin',
    resolution: { width: 1920, height: 1080 },
    aspectRatio: '16:9',
    maxDuration: 60,
    format: 'mp4',
    quality: 'high',
  },
};
