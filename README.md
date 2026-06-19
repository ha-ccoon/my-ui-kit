# my-ui-kit

여러 개인 프로젝트에서 가져다 쓰는 재사용 UI/기능 모듈 모음. (React + Tailwind v4 + shadcn/ui 기반)

> 설계·규칙은 [CLAUDE.md](./CLAUDE.md) 참고.

## 소비 프로젝트에서 쓰기

전제: 소비 프로젝트는 **Tailwind v4** 사용.

### 1. 설치

```bash
npm i github:ha-ccoon/my-ui-kit
```

### 2. CSS 설정 (한 번만)

전역 CSS에 토큰 import + 우리 패키지를 Tailwind 스캔 대상에 추가:

```css
@import "tailwindcss";
@import "my-ui-kit/styles.css";
@source "../node_modules/my-ui-kit/dist"; /* 경로는 CSS 파일 기준으로 조정 */
```

### 3. 사용

```tsx
import { Button } from "my-ui-kit/ui";
import { cn } from "my-ui-kit/core";

export function Example() {
  return <Button variant="outline">버튼</Button>;
}
```

이게 전부다 — Tailwind `@source` 1줄 외엔 추가 설정 없음.

## 개발

```bash
pnpm install        # 루트 + playground 워크스페이스
pnpm build          # 라이브러리 빌드(tsup) → dist/
pnpm typecheck

pnpm --filter playground dev   # 컴포넌트 미리보기(Vite, 소스 직접 HMR)
```

### 새 컴포넌트/모듈 추가

- shadcn primitive: `playground`에서 `npx shadcn@latest add <name>` → `src/components/ui/`에 생성됨.
- 새 entry는 `tsup.config.ts` `entry`와 `package.json` `exports`에 1:1로 등록.
- 기능 모듈은 `src/<module>/{client,server,shared}` 자기완결 구조로 (규칙은 CLAUDE.md).

## 내보내는 진입점

| 진입점 | 내용 |
|--------|------|
| `my-ui-kit/core` | `cn()` 등 공용 유틸 |
| `my-ui-kit/ui` | shadcn 기반 primitive (`Button` 등) |
| `my-ui-kit/styles.css` | 디자인 토큰 (Tailwind v4) |
