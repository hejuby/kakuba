export interface AppConfig {
  lastOpenedProjectId: string | null;
  recentProjects: {
    id: string;
    name: string;
    path: string;
    lastAccess: number;
  }[];

  appearance: {
    themeMode: 'light' | 'dark' | 'system';
    fontFamily: string;
    fontSize: number;
    lineHeight: number;

    customColors: {
      '--editor-bg': string;
      '--text-primary': string;
      '--accent-color': string;
    };
  };

  uiState: {
    isSidebarOpen: boolean;
    sidebarWidth: number;
  };

  aiApiKey?: string;
  enableSpellCheck?: boolean;
}
