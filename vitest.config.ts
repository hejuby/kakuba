import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // 사용할 테스트 환경 (React 컴포넌트를 테스트하려면 나중에 'jsdom'으로 변경)
    environment: 'node',
    // 글로벌 API 사용 여부 (describe, it 등을 import 없이 사용하고 싶을 때)
    globals: true,
    // 테스트 실행 전 전역적으로 실행할 셋업 파일 경로 배열
    setupFiles: ['./test/setup.ts'],
  },
});
