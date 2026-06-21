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
| `my-ui-kit/google-login` | 구글 로그인 client (Provider · Button · hook) |
| `my-ui-kit/google-login/server` | 구글 로그인 server (`verifyGoogleToken`) |
| `my-ui-kit/styles.css` | 디자인 토큰 (Tailwind v4) |

## 모듈: google-login

프론트 전용 + 서버는 순수 검증 함수. **Client ID 하나만 env로, 버튼은 한 줄.**
추가 설치(로그인 쓰는 프로젝트만): `npm i @react-oauth/google`

### Client

```tsx
import { GoogleAuthProvider, GoogleLoginButton, useGoogleAuth } from "my-ui-kit/google-login";

// 앱 최상단에서 한 번 (clientId는 소비처 env에서 주입)
<GoogleAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
  <App />
</GoogleAuthProvider>;

// 어디서든 한 줄
<GoogleLoginButton onSuccess={(res) => sendToBackend(res.accessToken)} />;

// 커스텀 UI가 필요하면 hook
const { user, signIn, signOut, isLoading } = useGoogleAuth();
```

`onSuccess`는 `{ user, accessToken }`을 준다. `user`는 즉시 표시용, `accessToken`은 백엔드 검증용.

### Server (프레임워크 비종속, 의존성 0)

```ts
import { verifyGoogleToken } from "my-ui-kit/google-login/server";

// 내 API 라우트 안에서
const user = await verifyGoogleToken(accessToken, { clientId: process.env.GOOGLE_CLIENT_ID });
// user(GoogleUser)를 DB에 저장 / 세션·쿠키 생성은 프로젝트가 직접
```

> 주의: Google Cloud OAuth 클라이언트의 "승인된 JavaScript 원본"에 사용하는 도메인(개발 시 `http://localhost:5173` 등)을 등록해야 실제 로그인 흐름이 동작한다.
