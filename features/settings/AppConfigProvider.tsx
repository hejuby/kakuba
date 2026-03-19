'use client';

import { useEffect } from 'react';
import { useAppConfigStore } from './store';

function AppConfigProvider({ children }: { children: React.ReactNode }) {
  const config = useAppConfigStore((state) => state.config);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty(
      '--editor-text',
      config.appearance.editor.customTextColor || null,
    );
    root.style.setProperty(
      '--editor-background',
      config.appearance.editor.customBackground || null,
    );
    root.style.setProperty(
      '--editor-accent',
      config.appearance.editor.customAccentColor || null,
    );
  }, [config.appearance.editor]);

  return <>{children}</>;
}

export default AppConfigProvider;
