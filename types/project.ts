export interface ProjectMeta {
  id: string; // UUID
  name: string;
  createdAt: number;
  updatedAt: number;

  // 작업 상태 (Workspace State)
  workspace: {
    activeTabId: string | null;
    // 열린 탭 목록 (순서 포함)
    openTabs: string[];

    // [중요] 각 탭별 마지막 커서 위치 및 스크롤 정보
    // Key: FileId, Value: 상태 객체
    cursorHistory: Record<string, { scroll: number; cursor: number }>;
  };
}
