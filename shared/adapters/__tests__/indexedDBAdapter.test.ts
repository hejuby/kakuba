import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach } from 'vitest';
import { IndexedDBAdapter } from '../indexedDBAdapter';
import type { ProjectMeta } from '../../types/projectMeta';
import type { EpisodeItem } from '../../types/fileItem';
import { db } from '../../lib/indexedDB';

describe('IndexedDBAdapter', () => {
  let adapter: IndexedDBAdapter;

  beforeEach(async () => {
    adapter = new IndexedDBAdapter();
    await adapter.init();

    // Clear db state before each test
    await db.projectMeta.clear();
    await db.items.clear();
    await db.contents.clear();
  });

  it('1. CRUD 기본: createProject -> getAllProjects 확인', async () => {
    const mockProject: ProjectMeta = {
      id: 'proj-1',
      name: 'Test Project',
      path: '/test/proj',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      workspace: {
        activeTabId: null,
        openTabs: [],
        cursorHistory: {},
      },
    };

    await adapter.createProject(mockProject);
    const projects = await adapter.getAllProjects();

    expect(projects).toHaveLength(1);
    expect(projects[0]).toEqual(mockProject);
  });

  it('2. 데이터 무결성(Cascade): deleteProject를 수행했을 때, 연결된 items와 contents도 DB에서 완전히 사라졌는지 확인', async () => {
    const projectId = 'proj-cascade-test';
    const itemId = 'item-cascade-test';

    // 1. Create a project
    await adapter.createProject({
      id: projectId,
      name: 'Cascade Project',
      path: '/cascade',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      workspace: { activeTabId: null, openTabs: [], cursorHistory: {} },
    });

    // 2. Create an item linked to the project
    const mockItem: EpisodeItem = {
      id: itemId,
      projectId: projectId,
      parentId: null,
      name: 'Chapter 1',
      type: 'episode',
      wordCount: 100,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await adapter.createItem(mockItem);

    // 3. Write content for the item
    await adapter.writeContent(itemId, 'Hello cascade test');

    // Verification before deletion
    expect(await adapter.getAllProjects()).toHaveLength(1);
    expect(await adapter.getAllItems(projectId)).toHaveLength(1);
    expect(await adapter.readContent(itemId)).toBe('Hello cascade test');

    // 4. Act: Delete the project
    await adapter.deleteProject(projectId);

    // 5. Assert: Check cascade deletion
    expect(await adapter.getAllProjects()).toHaveLength(0);
    expect(await adapter.getAllItems(projectId)).toHaveLength(0); // Items gone
    expect(await adapter.readContent(itemId)).toBeNull(); // Contents gone
  });

  it('3. 메타데이터-콘텐츠 분리: createItem만 했을 때 readContent가 null인지 확인', async () => {
    const mockItem: EpisodeItem = {
      id: 'item-no-content',
      projectId: 'proj-2',
      parentId: null,
      name: 'Empty File',
      type: 'episode',
      wordCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    // Act: Create item meta only
    await adapter.createItem(mockItem);

    // Assert: Content should be null
    const content = await adapter.readContent('item-no-content');
    expect(content).toBeNull();
  });

  it('4. 검색 쿼리: getAllItems가 projectId 필터링을 제대로 수행하는지', async () => {
    // Setup items for Project A
    await adapter.createItem({
      id: 'item-A1',
      projectId: 'proj-A',
      parentId: null,
      name: 'A-1',
      type: 'note',
      aliases: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    await adapter.createItem({
      id: 'item-A2',
      projectId: 'proj-A',
      parentId: null,
      name: 'A-2',
      type: 'episode',
      wordCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Setup items for Project B
    await adapter.createItem({
      id: 'item-B1',
      projectId: 'proj-B',
      parentId: null,
      name: 'B-1',
      type: 'episode',
      wordCount: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Act
    const projectAItems = await adapter.getAllItems('proj-A');
    const projectBItems = await adapter.getAllItems('proj-B');

    // Assert
    expect(projectAItems).toHaveLength(2);
    expect(projectAItems.map((i) => i.id).sort()).toEqual([
      'item-A1',
      'item-A2',
    ]);

    expect(projectBItems).toHaveLength(1);
    expect(projectBItems[0].id).toBe('item-B1');
  });
});
