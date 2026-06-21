import { createContext, useContext } from "react";
import type { GoogleSignInResult, GoogleUser } from "../shared/types";

export interface SignInOptions {
  onSuccess?: (result: GoogleSignInResult) => void;
  onError?: (error: unknown) => void;
}

export interface GoogleAuthContextValue {
  /** 로그인된 유저 (메모리 보관, 새로고침 시 초기화) */
  user: GoogleUser | null;
  /** 로그인 진행 중 여부 */
  isLoading: boolean;
  signIn: (options?: SignInOptions) => void;
  signOut: () => void;
}

export const GoogleAuthContext = createContext<GoogleAuthContextValue | null>(null);

export function useGoogleAuth(): GoogleAuthContextValue {
  const ctx = useContext(GoogleAuthContext);
  if (!ctx) {
    throw new Error("useGoogleAuth()는 <GoogleAuthProvider> 안에서만 사용할 수 있습니다.");
  }
  return ctx;
}
