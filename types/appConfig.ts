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

  recentProjects: {
    id: string;
    name: string;
    path: string;
    lastAccess: number;
  }[];

  appearance: {
    fontFamily: string;
    fontSize: number;
    lineHeight: number;
  };

  uiState: {
    isSidebarOpen: boolean;
    sidebarWidth: number;
  };

  apperance: AppearanceConfig;
}
