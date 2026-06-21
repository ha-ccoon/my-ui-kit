import { fetchGoogleUserInfo } from "../shared/fetch-user-info";
import type { GoogleUser } from "../shared/types";

const TOKENINFO_ENDPOINT = "https://oauth2.googleapis.com/tokeninfo";

export interface VerifyGoogleTokenOptions {
  /**
   * 토큰이 우리 앱(clientId)용으로 발급됐는지 검증한다 (토큰 치환 공격 방지).
   * 강력 권장 — 생략하면 audience 검사를 건너뛴다.
   */
  clientId?: string;
}

/**
 * client가 보낸 Google access token을 백엔드에서 검증하고 유저로 정규화한다.
 * 1) tokeninfo로 토큰 유효성 + audience(clientId) 확인
 * 2) userinfo로 프로필 조회 (shared 헬퍼 재사용)
 *
 * 프레임워크 비종속 순수 함수 — react/Node 전용 SDK 없음, 전역 fetch만 사용.
 * 반환값을 DB 저장·세션 생성에 쓰는 건 소비 프로젝트의 몫.
 */
export async function verifyGoogleToken(
  accessToken: string,
  options: VerifyGoogleTokenOptions = {},
): Promise<GoogleUser> {
  const res = await fetch(
    `${TOKENINFO_ENDPOINT}?access_token=${encodeURIComponent(accessToken)}`,
  );
  if (!res.ok) {
    throw new Error(`유효하지 않은 Google access token: ${res.status}`);
  }
  const info = (await res.json()) as { aud?: string; azp?: string };

  if (options.clientId && info.aud !== options.clientId && info.azp !== options.clientId) {
    throw new Error("Google access token의 audience가 기대한 clientId와 일치하지 않습니다.");
  }

  return fetchGoogleUserInfo(accessToken);
}
