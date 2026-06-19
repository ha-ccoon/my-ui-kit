import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 조건부 클래스 병합 + Tailwind 충돌 해소.
 * shadcn/ui 컴포넌트가 표준으로 사용하는 헬퍼.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
