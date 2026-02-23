export interface TabState {
  id: string;
  type: 'episode' | 'note';
  label: string;
  isPinned?: boolean;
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
    cursorHistory: Record<
      string,
      {
        scroll: number;
        cursor: number;
        selectedLength?: number;
      }
    >;
  };
}
