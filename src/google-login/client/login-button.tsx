import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import type { GoogleSignInResult } from "../shared/types";
import { useGoogleAuth } from "./context";

export interface GoogleLoginButtonProps extends Omit<ComponentProps<typeof Button>, "onClick"> {
  onSuccess?: (result: GoogleSignInResult) => void;
  onError?: (error: unknown) => void;
}

/**
 * shadcn Button 기반 구글 로그인 버튼.
 * <GoogleAuthProvider> 안에 두기만 하면 추가 설정 없이 동작한다.
 */
export function GoogleLoginButton({
  onSuccess,
  onError,
  children,
  disabled,
  ...props
}: GoogleLoginButtonProps) {
  const { signIn, isLoading } = useGoogleAuth();
  return (
    <Button
      type="button"
      onClick={() => signIn({ onSuccess, onError })}
      disabled={disabled ?? isLoading}
      {...props}
    >
      {children ?? "Google로 로그인"}
    </Button>
  );
}
