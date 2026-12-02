import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const src = (p: string) => new URL(p, import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Work against package sources so edits show up instantly.
    alias: [
      { find: /^output-ui$/, replacement: src("../../packages/output-ui/src/index.ts") },
      { find: /^output-ui\/react$/, replacement: src("../../packages/output-ui/src/react/index.tsx") },
      { find: /^output-ui\/linebreak$/, replacement: src("../../packages/output-ui/src/linebreak/index.ts") },
      { find: /^output-ui\/shiki$/, replacement: src("../../packages/output-ui/src/shiki.ts") },
      { find: /^output-ui\/diffs$/, replacement: src("../../packages/output-ui/src/diffs.ts") },
    ],
  },
});
