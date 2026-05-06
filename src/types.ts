export type ProjectStatus = 'draft' | 'parsing' | 'asset_setup' | 'production' | 'completed';

export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  progress: number;
  computeUsage: number;
  lastModified: string;
  thumbnail?: string;
}

export interface ScriptEntity {
  id: string;
  type: 'character' | 'scene' | 'prop';
  name: string;
  description: string;
  confidence: number;
  status: 'pending' | 'locked';
}

export interface StoryboardShot {
  id: string;
  index: number;
  thumbnail?: string;
  status: 'pending' | 'ready' | 'generating' | 'error';
  prompt: string;
  assetIds: string[];
  cameraMovement: string;
  duration: number;
  version: number;
}

export interface ResourceUsage {
  date: string;
  video: number;
  script: number;
  asset: number;
}
