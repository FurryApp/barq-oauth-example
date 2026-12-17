/**
 * @see https://prettier.io/docs/configuration
 * @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions}
 */
const config = {
  experimentalTernaries: true,
  trailingComma: "all",
  plugins: ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
  tailwindStylesheet: "./src/routes/layout.css",
  overrides: [{ files: "*.svelte", options: { parser: "svelte" } }],
};

export default config;
