/**
 * 프론트(onSuccess)와 백엔드(verifyGoogleToken)가 공유하는 단일 계약.
 * 한쪽이 바뀌면 타입 에러로 다른 쪽이 즉시 드러난다.
 */
export interface GoogleUser {
  /** Google 계정 고유 id (userinfo의 `sub`) */
  id: string;
  email: string;
  emailVerified: boolean;
  name: string;
  givenName?: string;
  familyName?: string;
  picture?: string;
  locale?: string;
}

/** 로그인 성공 시 client가 넘기는 값. accessToken은 백엔드 검증용으로 전달. */
export interface GoogleSignInResult {
  user: GoogleUser;
  accessToken: string;
}
