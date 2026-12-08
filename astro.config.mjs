import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://profesorfalken.github.io",
  output: "static",
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !["/aboutme/", "/webjhardware/", "/webjprocesses/", "/projects/"].includes(path);
      },
    }),
  ],
});
