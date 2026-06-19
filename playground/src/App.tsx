import { cn } from "my-ui-kit/core";
import { Button } from "my-ui-kit/ui";

export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground p-10">
      <h1 className="text-2xl font-bold">my-ui-kit playground</h1>
      <p className="text-muted-foreground mt-2">
        디자인 토큰 + Tailwind + <code>cn()</code> + shadcn 컴포넌트 동작 확인용.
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
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
    </div>
  );
}
