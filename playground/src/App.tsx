import { cn } from "my-ui-kit/core";
import { GoogleAuthProvider, GoogleLoginButton, useGoogleAuth } from "my-ui-kit/google-login";
import { Button } from "my-ui-kit/ui";

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string;

function LoginDemo() {
  const { user, signOut, isLoading } = useGoogleAuth();
  return (
    <div className="mt-8 rounded-lg border border-border bg-card p-6 text-card-foreground">
      <h2 className="text-lg font-semibold">google-login 모듈</h2>
      {user ? (
        <div className="mt-3 flex items-center gap-3">
          {user.picture && (
            <img src={user.picture} alt="" className="size-9 rounded-full" />
          )}
          <div className="flex-1">
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-muted-foreground">{user.email}</div>
          </div>
          <Button variant="outline" size="sm" onClick={signOut}>
            로그아웃
          </Button>
        </div>
      ) : (
        <div className="mt-3">
          <GoogleLoginButton
            variant="outline"
            disabled={isLoading}
            onSuccess={(res) => console.log("로그인 성공:", res.user, res.accessToken)}
            onError={(e) => console.error("로그인 실패:", e)}
          />
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <GoogleAuthProvider clientId={CLIENT_ID}>
      <div className="min-h-screen bg-background text-foreground p-10">
        <h1 className="text-2xl font-bold">my-ui-kit playground</h1>
        <p className="text-muted-foreground mt-2">
          디자인 토큰 + Tailwind + <code>cn()</code> + shadcn 컴포넌트 + google-login 모듈.
        </p>

        <div
          className={cn(
            "mt-6 inline-flex rounded-lg border border-border bg-card px-4 py-2",
            "text-card-foreground shadow-sm",
          )}
        >
          cn() + 토큰 클래스 렌더 OK
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
        </div>

        <LoginDemo />
      </div>
    </GoogleAuthProvider>
  );
}
