import { create, type StateCreator } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppConfig } from '@/shared/types/appConfig';

interface AppConfigState {
  config: AppConfig;
  setConfig: (config: AppConfig) => void;
}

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

const createConfigStore: StateCreator<AppConfigState> = (set) => ({
  config: initialConfig,
  setConfig: (config) => set({ config }),
});

export const useAppConfigStore = create<AppConfigState>()(
  persist(
    createConfigStore,
    {
      name: 'app-config',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
