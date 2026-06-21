# my-ui-kit

여러 개인 프로젝트에서 가져다 쓰는 **재사용 UI/기능 모듈 모음**. 단독 유지보수.

> 현재 상태: 뼈대 + 첫 기능 모듈 완료. pnpm + tsup 빌드, Tailwind v4 토큰, 진입점 `core`/`ui`/`google-login`(client)/`google-login/server`, Vite playground(shadcn `add` 경로 검증). `google-login`은 플로우 B(useGoogleLogin access token + 커스텀 shadcn 버튼), 서버는 tokeninfo+userinfo 검증으로 의존성 0. client/server 번들 분리·타입 계약·tarball 소비 검증 통과.

---

## 최우선 목표

1. **갖다 쓸 때 무설정에 가깝게.** 소비 프로젝트는 최소한의 값만 넘기고 바로 사용. 로그인 기준 목표: _"Client ID 하나만 env로, 나머지는 `<GoogleLoginButton />` 한 줄"_.
2. **단독 유지보수 용이성.** 관리 포인트(버전·빌드·CI)를 최대한 적게. 범용성·확장성을 위한 선제적 추상화는 하지 않는다 — **필요해지면 그때 추가**.

## 협업 규칙

- **코드를 바로 생성하지 말 것.** 기능을 논의할 땐 설계·방향·트레이드오프를 먼저 제시하고, 명시적으로 "만들어/진행해"라고 할 때만 파일을 작성한다.

## 도구 (확정)

| 용도            | 선택                | 비고                                                                 |
| --------------- | ------------------- | -------------------------------------------------------------------- |
| 패키지 매니저   | **pnpm**            | 빠름·엄격, 나중 모노레포(`pnpm workspace`) 승격 경로 그대로 연결     |
| 라이브러리 빌드 | **tsup**            | ESM+CJS+타입 한 번에, 설정 최소. 배포물은 이걸로 만듦                |
| UI 키트         | **shadcn/ui**       | Tailwind + Radix 기반. primitive는 `shadcn add`로 끌어와 `src/`에 둠 |
| 스타일링        | **Tailwind v4**     | JS config 없이 CSS `@source`로 포함. 아래 "스타일링" 참고            |
| 로컬 미리보기   | **Vite playground** | **개발 필수**(Tailwind·shadcn 설정이 사는 곳). 배포물엔 미포함       |

> Next는 이 레포의 도구가 아니다 — 소비 _앱_ 쪽 프레임워크일 뿐. 우리는 Next에서 잘 도는 패키지를 만들 뿐(`"use client"`·SSR 가드).

## 스타일링: Tailwind-native (A안)

소비 프로젝트는 **전부 Tailwind 사용 전제**. 컴포넌트는 Tailwind 클래스를 _소스 그대로_ 내보낸다(CSS 사전 컴파일 안 함).

- **소비처의 유일한 설정:** 자기 Tailwind에 우리 패키지를 스캔 대상으로 1줄 추가(`@source`). 이것 외엔 무설정 유지 — Tailwind 클래스는 소비처 빌드가 스캔해야 실제 CSS가 됨.
- shadcn 컴포넌트의 `@/components/ui/*`·`@/lib/utils` import는 라이브러리에선 **상대경로로 정리**한다(소비처의 `@` alias에 의존 금지).
- `cn` 헬퍼(`clsx` + `tailwind-merge`)는 실제 dependency.
- 테마/다크모드 토큰은 Tailwind v4 방식으로 노출 → 소비처 테마와 통합되게.

---

## 레포 구조: 단일 패키지 + subpath exports (모노레포 아님)

package.json **하나**, 버전 **하나**, 설치 단위 **하나**(`npm i my-ui-kit`). 모듈은 폴더로 나누고 `exports` 필드로 기능별 진입점을 노출한다.

```
src/
├─ core/ (또는 shared/)   # 여러 모듈이 공유하는 것만 (얇게 유지)
└─ <module>/              # 기능 모듈 1개 = 폴더 1개, 자기완결
   ├─ client/   → "my-ui-kit/<module>"          ("use client", React UI/hook/provider)
   ├─ server/   → "my-ui-kit/<module>/server"   (Node 전용 순수 로직)
   └─ shared/   → 양쪽 공용 타입
```

이 구조는 "모노레포처럼 _생긴_ 단일 패키지"다. 외형(폴더·import 단위)만 모노레포처럼 쪼개고, 기계장치(다중 package.json·workspace·독립 버전)는 들이지 않는다. 모듈이 많아지고 의존성·버전 격리가 실제로 아파질 때 모노레포로 승격한다.

## 절대 규칙 (어기면 나중 유지보수·이전이 망가짐)

1. **모듈은 자기완결.** 기능 모듈끼리 서로의 내부를 직접 import 금지. 공유가 필요하면 오직 `core/`(`shared/`)를 통해서만. → 폴더를 그대로 들어내 미래의 패키지로 만들 수 있게 한다. _모노레포 이전을 어렵게 만드는 유일한 원인이 "모듈 간 얽힘"이다._
2. **client ↔ server 코드 상호 import 금지 (보안).** 진입점을 물리적으로 분리한다. client에 server 코드가 섞이면 secret·Node API가 브라우저 번들로 샌다. server 진입점엔 React·`"use client"` 없음, client 진입점엔 Node 의존성 없음.
3. **subpath 이름을 미래 패키지 이름과 1:1로.** `my-ui-kit/auth` → 나중에 `@myui/auth`. 이전 시 소비처에서 단순 치환만으로 끝나게.

---

## 프레임워크 호환: "React면 어디서나"

Vite+React / Next / Remix / CRA 모두 동작 (Vue·Svelte·순수 JS는 대상 아님 — React 컴포넌트이므로). 이를 위해 패키징 시 반드시:

- **`"use client"` 지시문 — 현재 보류(고려하지 않음).** Next App Router 호환이 필요해지면 도입한다. 주의: esbuild가 번들 시 소스의 `"use client"`를 떨구므로, 그때는 tsup client 진입점에 banner로 주입하는 방식으로 처리한다.
- **React는 `peerDependency`** — 번들에 포함 금지. 포함 시 "Invalid hook call".
- **ESM 빌드 (+ 필요시 CJS dual) + 타입(.d.ts)** — 빌드 도구는 **tsup** (설정 최소).
- **브라우저 전용 코드는 SSR 가드** — SDK 로드 등은 `useEffect` 안 + `typeof window` 가드. Next의 서버 렌더 단계에서 안 터지게.

## 의존성 정책

- **무거운 기능 의존성은 optional `peerDependency`.** 예: 로그인의 `@react-oauth/google`. → 레이아웃만 쓰는 프로젝트가 불필요한 의존성을 안 끌고 오게.
- **검증된 라이브러리를 얇게 래핑.** 직접 구현보다 upstream에 보안·정책 대응을 위임 → 유지보수 코드 최소화.
- **API 표면은 작게.** props·export를 미리 늘리지 말 것.

## 배포

- **GitHub 직접 install**: `npm i github:minhasohn/my-ui-kit`. publish 과정 없음. 고치면 push → 소비처에서 `npm update`로 전파. 단일 소스 = 한 번 고치면 전체 반영.
- 정식 버전 관리가 필요해지면 npm public publish로 승격(이 패키지엔 secret 없음 — clientId는 소비처 env에 있음).

---

## 모듈 책임 경계 (로그인 예시)

**프론트 전용 + 서버는 순수 검증 함수까지만.** DB·세션·라우트 같은 프로젝트 고유 백엔드는 모듈 밖.

| 레이어 | 모듈이 제공                                                                                             | 소비 프로젝트가 함                                        |
| ------ | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| client | `<GoogleAuthProvider clientId>`(1회), `<GoogleLoginButton onSuccess?>`(무설정), `useGoogleAuth()`(선택) | Provider로 env 1회 주입, 버튼 배치                        |
| server | `verifyGoogleToken(idToken) → User` (서명·audience 검증, 검증용 `google-auth-library`)                  | 반환된 user를 자기 DB에 저장, 세션/쿠키 생성, 라우트 배선 |
| shared | `User`, `TokenPayload` 등 타입 (프론트·백엔드 계약의 단일 소스)                                         | —                                                         |

- env는 라이브러리가 직접 읽지 않는다. 번들러마다 주입 방식이 다르므로(`VITE_*` vs `NEXT_PUBLIC_*`) **Provider에 clientId를 넘겨 소비처가 흡수**하게 한다.
- 서버는 **특정 프레임워크 비종속**(검증 함수만). Next route handler 같은 프레임워크 전용 헬퍼는 제공하지 않는다(범용성 우선).
- client의 `onSuccess(user)`와 server `verifyGoogleToken`의 반환 타입은 `shared`의 동일 타입을 쓴다 → 한쪽 변경 시 타입 에러로 다른 쪽이 즉시 드러남.
