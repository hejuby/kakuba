import { StorageAdapter } from '../types/storageAdapter';
import { db } from '../lib/indexedDB';
import type { ProjectMeta } from '../types/projectMeta';
import type { FileItem } from '../types/fileItem';

export class IndexedDBAdapter implements StorageAdapter {
  async init(): Promise<void> {
    if (typeof window === 'undefined') return;
    if (!db.isOpen()) await db.open();
  }

  async getProject(id: string): Promise<ProjectMeta | null> {
    const meta = await db.projectMeta.get(id);
    return meta ?? null;
  }

  async getAllProjects(): Promise<ProjectMeta[]> {
    return await db.projectMeta.toArray();
  }

  async createProject(meta: ProjectMeta): Promise<void> {
    await db.projectMeta.add(meta);
  }

  async updateProject(
    id: string,
    updates: Partial<ProjectMeta>,
  ): Promise<void> {
    await db.projectMeta.update(id, updates);
  }

  async deleteProject(id: string): Promise<void> {
    await db.transaction(
      'rw',
      db.projectMeta,
      db.items,
      db.contents,
      async () => {
        const keys = await db.items.where('projectId').equals(id).primaryKeys();
        await db.items.bulkDelete(keys);
        await db.contents.bulkDelete(keys);
        await db.projectMeta.delete(id);
      },
    );
  }

  async getItem(id: string): Promise<FileItem | null> {
    return (await db.items.get(id)) ?? null;
  }

  async getAllItems(projectId: string): Promise<FileItem[]> {
    return await db.items.where('projectId').equals(projectId).toArray();
  }

  async getAllNotes(projectId: string): Promise<FileItem[]> {
    return await db.items
      .where('[projectId+type]')
      .equals([projectId, 'note'])
      .toArray();
  }

  async createItem(item: FileItem): Promise<void> {
    await db.items.add(item);
  }

  async updateItem(id: string, updates: Partial<FileItem>): Promise<void> {
    await db.items.update(id, updates);
  }

  async deleteItem(id: string): Promise<void> {
    await db.transaction('rw', db.items, db.contents, async () => {
      await db.items.delete(id);
      await db.contents.delete(id);
    });
  }

  async readContent(id: string): Promise<string | null> {
    const contentItem = await db.contents.get(id);
    if (!contentItem) {
      return null;
    }
    return contentItem.content;
  }

  async writeContent(id: string, content: string): Promise<void> {
    await db.contents.put({ id, content });
  }

  async saveAsset(file: File): Promise<string> {
    console.warn('[WebAdapter] saveAsset stub called with', file);
    return '';
  }

  async getAssetSrc(assetId: string): Promise<string> {
    console.warn('[WebAdapter] getAssetSrc stub called with', assetId);
    return '';
  }

  async getSystemFonts(): Promise<string[]> {
    return [];
  }
}
