import { defineConfig } from "astro/config";
import nichespur from "@nichespur/kit";

// All pages, the sitemap, robots.txt and RSS come from the kit. Edit site.config.ts and src/content/.
export default defineConfig({
  integrations: [nichespur()],
});
