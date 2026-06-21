import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "tsup";

// shadcn 컴포넌트의 "@/..." import를 빌드 시점에 실제 경로로 해소 → dist엔 "@/" 안 남음
const srcDir = fileURLToPath(new URL("./src", import.meta.url));

/**
 * 모듈마다 subpath entry를 하나씩 추가한다.
 * entry 키가 곧 dist 경로 → package.json "exports"와 1:1로 맞춘다.
 *
 * NOTE: "use client" 지시문 처리는 현재 보류. Next App Router 호환이 필요해지면
 * client 진입점에 banner로 주입하는 설정을 다시 도입한다.
 */
export default defineConfig({
  entry: {
    "core/index": "src/core/index.ts",
    "ui/index": "src/components/ui/index.ts",
    "google-login/client/index": "src/google-login/client/index.ts",
    "google-login/server/index": "src/google-login/server/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  treeshake: true,
  splitting: false,
  sourcemap: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  esbuildOptions(options) {
    options.alias = { "@": srcDir };
  },
  outExtension({ format }) {
    return { js: format === "esm" ? ".js" : ".cjs" };
  },
  // Tailwind-native: 토큰 CSS는 가공 없이 그대로 배포물에 복사 (소비처가 @import + @source)
  onSuccess: async () => {
    copyFileSync("src/styles.css", "dist/styles.css");
  },
});
