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
