import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";

export default defineConfig({
  css: { transformer: "lightningcss" },
  plugins: [tailwindcss(), sveltekit(), devtoolsJson()],
  // The dev redirect URI in src/lib/oidc.ts is registered for this exact port
  server: { port: 5173, strictPort: true },
});
