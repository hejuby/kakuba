'use client';

import { useEffect } from 'react';
import { useAppConfigStore } from '../model/store';

export default function AppConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const appearance = useAppConfigStore((state) => state.config.appearance);

  useEffect(() => {
    const root = document.documentElement;
    const { mode, editor } = appearance;

    // 1. 모드에 따른 클래스 제어
    if (mode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('custom');
    } else if (mode === 'light') {
      root.classList.remove('dark', 'custom');
    } else if (mode === 'custom') {
      root.classList.add('custom');
      root.classList.remove('dark');
    }

    // 2. 커스텀 모드일 경우 에디터 커스텀 색상 주입
    // 값이 없으면 빈 문자열을 넣어 기본값(CSS 변수에 정의된 값 등)으로 폴백되게 처리
    if (mode === 'custom') {
      root.style.setProperty('--editor-background', editor.customBackground || '');
      root.style.setProperty('--editor-text', editor.customTextColor || '');
      root.style.setProperty('--editor-accent', editor.customAccentColor || '');
    } else {
      // 커스텀 모드가 아닐 때도 스타일 초기화를 위해 속성 값을 빈 문자열로 처리
      root.style.setProperty('--editor-background', '');
      root.style.setProperty('--editor-text', '');
      root.style.setProperty('--editor-accent', '');
    }

    // 3. 폰트 관련 설정은 mode와 상관없이 항상 주입
    root.style.setProperty('--font-family', editor.fontFamily || '');
    root.style.setProperty('--font-size', editor.fontSize ? `${editor.fontSize}px` : '');
    root.style.setProperty('--line-height', editor.lineHeight ? String(editor.lineHeight) : '');
  }, [appearance]);

  return <>{children}</>;
}
