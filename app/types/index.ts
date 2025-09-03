export interface User {
  userId: string;
  username: string;
  email: string;
  subscriptionTier: 'free' | 'pro' | 'studio';
  createdAt: string;
}

export interface Sample {
  sampleId: string;
  title: string;
  artist: string;
  genre: string;
  licenseType: 'royalty-free' | 'clearance-required' | 'pre-cleared';
  clearanceStatus: 'cleared' | 'pending' | 'denied' | 'unknown';
  clearingCost: number | null;
  clearingInstructions: string;
  storageLink: string;
  bpm?: number;
  duration?: number;
  tags?: string[];
}

export interface Project {
  projectId: string;
  userId: string;
  projectName: string;
  description: string;
  samplesUsed: string[];
  clearanceStatus: 'all-cleared' | 'pending' | 'partial' | 'unknown';
  releaseDate?: string;
  storageLink?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClearanceRequest {
  requestId: string;
  projectId: string;
  sampleId: string;
  requestStatus: 'pending' | 'in-progress' | 'completed' | 'failed';
  assignedAgent?: string;
  costEstimate: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface FilterOptions {
  genre?: string;
  licenseType?: string;
  bpm?: { min: number; max: number };
  clearanceStatus?: string;
  searchQuery?: string;
}
