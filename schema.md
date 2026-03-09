# Data Schema & Types

## 1. App Config Interface

- Settings stored in localStorage (Global).

```typescript
// /shared/types/appConfig.ts

export interface RecentProject {
  id: string;
  name: string;
  path: string;
  lastAccess: number;
}

export interface AppearanceConfig {
  mode: 'light' | 'dark' | 'system';

  editor: {
    fontFamily: string;
    fontSize: number;
    lineHeight: number;

    customBackground: string | null;
    customTextColor: string | null;
    customAccentColor: string | null;
  };
}

export interface AppConfig {
  lastOpenedProject: {
    id?: string;
    path?: string;
  } | null;

  recentProjects: RecentProject[];

  appearance: AppearanceConfig;

  uiState: {
    isSidebarOpen: boolean;
    sidebarWidth: number;
  };
}
```

## 2. Project Meta Interface

- Settings stored in project.json or IndexedDB Meta Table.

```typescript
// /shared/types/projectMeta.ts

export interface TabState {
  fileId: string;
  type: 'episode' | 'note';
  label: string;
  isPinned?: boolean;
}

export interface ViewState {
  scroll: number;
  cursor: number;
  selectedLength?: number;
}

export interface ProjectMeta {
  id: string;
  name: string;
  path: string;
  createdAt: number;
  updatedAt: number;

  workspace: {
    activeTabId: string | null;
    openTabs: TabState[];
    cursorHistory: Record<string, ViewState>;
  };
}
```

## 3. Storage Adapter Interface

- The Interface that bridges UI and Data Logic.

```typescript
// /shared/types/storageAdapter.ts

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
```

## 4. File Item Interface

- The core domain entities.

```typescript
// /shared/types/fileItem.ts

export type FileType = 'root' | 'folder' | 'episode' | 'note' | 'asset';

export interface BaseFileItem {
  id: string;
  projectId: string;
  parentId: string | null;
  name: string;
  type: FileType;
  createdAt: number;
  updatedAt: number;
}

export interface EpisodeItem extends BaseFileItem {
  type: 'episode';
  wordCount: number;
}

export interface NoteItem extends BaseFileItem {
  type: 'note';
  aliases: string[];
}

export interface AssetItem extends BaseFileItem {
  type: 'asset';
  mimeType: string;
  path: string;

  metaData?: {
    width?: number;
    height?: number;
    caption?: string;
    aiDescription?: string;
  };
}

export type FileItem = EpisodeItem | NoteItem | AssetItem;

export interface LoadedEpisode extends EpisodeItem {
  content: string;
}

export interface LoadedNote extends NoteItem {
  content: string;
}
```
