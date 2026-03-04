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
