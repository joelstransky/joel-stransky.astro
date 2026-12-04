import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import netlify from "@astrojs/netlify";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import embeds from "astro-embed/integration";

// https://astro.build/config
export default defineConfig({
  site: "https://joelstransky.netlify.app",
  integrations: [
    react(),
    tailwind(),
    embeds(),
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/article/quiet-piggy"),
    }),
  ],
  output: "static",
  adapter: netlify({
    imageCDN: false,
  }),
  server: {
    host: true,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
