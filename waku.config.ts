import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "waku/config";

const root = path.dirname(fileURLToPath(import.meta.url));
const pagesBase = process.env.GITHUB_PAGES === "true" ? "/portfolio/" : "/";

export default defineConfig({
  vite: {
    base: pagesBase,
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(root, "src"),
      },
    },
  },
});