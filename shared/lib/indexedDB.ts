import { Dexie, type Table } from 'dexie';
import type { ProjectMeta } from '../types/projectMeta';
import type { FileItem } from '../types/fileItem';

class IndexedDB extends Dexie {
  projectMeta!: Table<ProjectMeta, string>;
  items!: Table<FileItem, string>;
  contents!: Table<{ id: string; content: string }, string>;

  constructor() {
    super('kakuba');
    this.version(1).stores({
      projectMeta: 'id',
      items: 'id, projectId, [projectId+type]',
      contents: 'id',
    });
  }
}

export const db = new IndexedDB();
