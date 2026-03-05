import { ProjectMeta } from './projectMeta';
import { FileItem } from './fileItem';

export interface StorageAdapter {
  init(): Promise<void>;

  getProject(id: string): Promise<ProjectMeta | null>;
  getAllProjects(): Promise<ProjectMeta[]>;
  createProject(meta: ProjectMeta): Promise<void>;
  updateProject(id: string, updates: Partial<ProjectMeta>): Promise<void>;
  deleteProject(id: string): Promise<void>;

  getItem(id: string): Promise<FileItem | null>;
  getAllItems(projectId: string): Promise<FileItem[]>;
  getAllNotes(projectId: string): Promise<FileItem[]>;
  createItem(item: FileItem): Promise<void>;
  updateItem(id: string, updates: Partial<FileItem>): Promise<void>;
  deleteItem(id: string): Promise<void>;

  readContent(id: string): Promise<string | null>;
  writeContent(id: string, content: string): Promise<void>;

  saveAsset(file: File): Promise<string>;
  getAssetSrc(assetId: string): Promise<string>;

  getSystemFonts(): Promise<string[]>;
}
