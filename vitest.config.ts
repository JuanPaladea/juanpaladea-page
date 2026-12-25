import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    env: {
      VITE_APP_SERVICE_ID: "service",
      VITE_APP_TEMPLATE_ID: "template",
      VITE_APP_PUBLIC_KEY: "key",
    },
  },
});
