export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

export interface Project {
  id: number;
  title: string;
  stage: 'basic' | 'intermediate' | 'advanced' | 'practice';
  description: string;
  coreKnowledge: string[];
  businessScenario: string;
  requirements: string[];
  pitfalls: string[];
  referenceCode: string;
  initialCode: string;
  datasetName: string;
  tutorial: string;
}

export interface Progress {
  projectId: number;
  completed: boolean;
  completedAt?: string;
  attempts: number;
}

export interface UserState {
  user: User | null;
  progress: Progress[];
  theme: 'dark' | 'light';
}

export interface DatasetParams {
  seed: number;
  nUsers: number;
  nOrders: number;
  nGoods: number;
}
