import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // Fully static output: the whole sign-in flow runs in the browser.
    adapter: adapter({ assets: "dist", pages: "dist" }),
  },
  preprocess: vitePreprocess(),
};

export default config;
