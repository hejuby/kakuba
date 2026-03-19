import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppearanceConfig, AppConfig } from '@/shared/types/appConfig';

type AppConfigStore = {
  config: AppConfig;
  setConfig: (config: AppConfig) => void;
};

const initialConfig: AppConfig = {
  lastOpenedProject: null,
  recentProjects: [],
  appearance: {
    mode: 'light',
    editor: {
      fontFamily: '',
      fontSize: 16,
      lineHeight: 1.5,
      customBackground: null,
      customTextColor: null,
      customAccentColor: null,
    },
  },
  uiState: {
    isSidebarOpen: true,
    sidebarWidth: 250,
  },
};

export const useAppConfigStore = create<AppConfigStore>()(
  persist(
    (set, get) => ({
      config: initialConfig,
      setConfig: (config: AppConfig) => set({ config }),
    }),
    { name: 'app-config' },
  ),
);
