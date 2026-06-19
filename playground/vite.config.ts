import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// 개발 중에는 dist 빌드 없이 라이브러리 소스를 직접 import (HMR).
// subpath(my-ui-kit/<module>)를 src 경로로 매핑한다.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: 'my-ui-kit/core', replacement: root('../src/core/index.ts') },
      {
        find: 'my-ui-kit/ui',
        replacement: root('../src/components/ui/index.ts'),
      },
      // 기능 모듈: my-ui-kit/<module> → src/<module>/client (자기완결 모듈 규칙)
      {
        find: /^my-ui-kit\/(.*)$/,
        replacement: root('../src/$1/client/index.ts'),
      },
      { find: '@', replacement: root('../src') },
    ],
  },
});
