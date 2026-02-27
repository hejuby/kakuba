import { ProjectMeta } from './projectMeta';
import { FileItem } from './fileItem';

export interface StorageAdapter {
  init(): Promise<void>;

  loadProjectMeta(): Promise<ProjectMeta>;
  saveProjectMeta(meta: ProjectMeta): Promise<void>;

  getItem(id: string): Promise<FileItem | null>;
  getAllItems(): Promise<FileItem[]>;
  createItem(item: FileItem): Promise<void>;
  updateItem(id: string, updates: Partial<FileItem>): Promise<void>;
  deleteItem(id: string): Promise<void>;

  readContent(id: string): Promise<string | null>;
  writeContent(id: string, content: string): Promise<void>;

  saveAsset(file: File): Promise<string>;
  getAssetSrc(assetId: string): Promise<string>;

  getSystemFonts(): Promise<string[]>;
}
