import { GoogleOAuthProvider, googleLogout, useGoogleLogin } from "@react-oauth/google";
import { type ReactNode, useCallback, useMemo, useRef, useState } from "react";
import { fetchGoogleUserInfo } from "../shared/fetch-user-info";
import type { GoogleUser } from "../shared/types";
import { GoogleAuthContext, type SignInOptions } from "./context";

export interface GoogleAuthProviderProps {
  /** Google OAuth Client ID. 소비처가 자기 env에서 주입 (예: import.meta.env.VITE_GOOGLE_CLIENT_ID) */
  clientId: string;
  children: ReactNode;
}

/** GoogleOAuthProvider 내부에서 로그인 상태와 signIn/signOut을 context로 제공 */
function AuthState({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<GoogleUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  // 버튼별 onSuccess/onError를 signIn 호출 시점에 라우팅하기 위한 ref
  const pending = useRef<SignInOptions>({});

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const nextUser = await fetchGoogleUserInfo(tokenResponse.access_token);
        setUser(nextUser);
        pending.current.onSuccess?.({
          user: nextUser,
          accessToken: tokenResponse.access_token,
        });
      } catch (error) {
        pending.current.onError?.(error);
      } finally {
        setIsLoading(false);
      }
    },
    onError: (error) => {
      setIsLoading(false);
      pending.current.onError?.(error);
    },
  });

  const signIn = useCallback(
    (options?: SignInOptions) => {
      pending.current = options ?? {};
      setIsLoading(true);
      login();
    },
    [login],
  );

  const signOut = useCallback(() => {
    googleLogout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, signIn, signOut }),
    [user, isLoading, signIn, signOut],
  );

  return <GoogleAuthContext.Provider value={value}>{children}</GoogleAuthContext.Provider>;
}

export function GoogleAuthProvider({ clientId, children }: GoogleAuthProviderProps) {
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <AuthState>{children}</AuthState>
    </GoogleOAuthProvider>
  );
}
