import type { WorkflowStatus } from '@/config/status';

export type ProjectStatus = Extract<WorkflowStatus, 'draft' | 'in_review' | 'approved'>;
export type ProjectSource = 'figma' | 'claude';
export type ScreenStatus = Extract<WorkflowStatus, 'draft' | 'in_review' | 'changes_requested' | 'approved'>;

export interface Project {
  id: string;
  slug: string;
  name: string;
  description: string;
  source: ProjectSource;
  status: ProjectStatus;
  starred: boolean;
  isPrivate: boolean;
  updatedAt: string;
  screenCount: number;
  readme: string;
}

export interface ProjectScreen {
  id: string;
  projectId: string;
  name: string;
  version: number;
  status: ScreenStatus;
  updatedAt: string;
}

export interface NewProjectInput {
  name: string;
  description: string;
  source: ProjectSource;
}
