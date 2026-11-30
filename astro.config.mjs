import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  site: "https://dimidagd.github.io",
  integrations: [sitemap()],
  redirects: { "/post": "/posts/", "/post/[...slug]": "/posts/[...slug]", "/publication": "/publications/", "/logbook": "/posts/" },
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
});
