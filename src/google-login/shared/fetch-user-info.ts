import type { GoogleUser } from "./types";

/** Google userinfo 원본 응답 (oauth2/v3/userinfo) */
interface GoogleUserInfoResponse {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  given_name?: string;
  family_name?: string;
  picture?: string;
  locale?: string;
}

const USERINFO_ENDPOINT = "https://www.googleapis.com/oauth2/v3/userinfo";

/**
 * access token으로 Google 프로필을 조회해 GoogleUser로 정규화.
 * 전역 fetch만 사용 — 브라우저(client 표시용)·Node18+(server 검증용) 양쪽에서 동작.
 * 토큰이 유효하지 않으면 Google이 401을 주므로 throw 된다.
 */
export async function fetchGoogleUserInfo(accessToken: string): Promise<GoogleUser> {
  const res = await fetch(USERINFO_ENDPOINT, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error(`Google userinfo 요청 실패: ${res.status}`);
  }
  const data = (await res.json()) as GoogleUserInfoResponse;
  return {
    id: data.sub,
    email: data.email,
    emailVerified: data.email_verified,
    name: data.name,
    givenName: data.given_name,
    familyName: data.family_name,
    picture: data.picture,
    locale: data.locale,
  };
}
