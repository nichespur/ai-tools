import { defineSiteConfig } from "@nichespur/kit/config";

// Field reference: node_modules/@nichespur/kit/docs/content-guide.md
export default defineSiteConfig({
  name: "__SITE_NAME__",
  url: "__SITE_URL__",
  theme: "__SITE_THEME__",
  variant: "__SITE_VARIANT__",
  description: "Free AI tools that turn a few details into a ready-to-use result.",
  // AI settings. NicheSpur keeps any provider credential outside this file.
  ai: { provider: "workers-ai", model: "@cf/google/gemma-4-26b-a4b-it", dailyCap: 500 },
});
