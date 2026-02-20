import { ProjectMeta } from './project';

export type FileType = 'root' | 'folder' | 'episode' | 'note';

// Common interface for filesystem items
export interface FileItem {
  id: string; // UUID
  parentId: string | null;
  name: string; // Filename
  type: FileType;
  createdAt: number;
  updatedAt: number;
}

export interface StorageAdapter {
  init(): Promise<void>;

  // Project Scope
  loadProjectConfig(): Promise<ProjectMeta>;
  saveProjectConfig(config: ProjectMeta): Promise<void>;

  // File Operations (CRUD)
  getItems(parentId?: string | null): Promise<FileItem[]>;
  getItem(id: string): Promise<FileItem | null>;
  createItem(item: FileItem): Promise<void>;
  updateItem(id: string, updates: Partial<FileItem>): Promise<void>;
  deleteItem(id: string): Promise<void>;

  // Content Operations (Actual text)
  readContent(id: string): Promise<string | null>; // Tiptap JSON string
  writeContent(id: string, content: string): Promise<void>;
}
