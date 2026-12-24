import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSeo from "./src/rehype-seo.mjs";

// URLs the old Hugo site served, mapped to their new pages.
const logbook = {
  "": "archive", categenv: "archive", categfilt: "archive", categmodel: "archive", categsims: "archive",
  coordinate_systems: "coordinate-systems", estimation: "estimation", kf_ekf: "kf-ekf",
  motion_models: "motion-models", pf: "particle-filtering", sensors: "sensors",
  simulation_structure: "simulation-structure", state_space: "state-space", tracking: "tracking",
};
const publications = [
  "blanke-et-al-2024", "cross-view-transformers", "dagdilelis-et-al-ifac-2022",
  "dagdilelis-et-al-ocean-eng-2022", "nissov-et-al-2021",
];

// Astro marks static redirect pages noindex, which conflicts with the redirect
// for search engines. Drop the tag so old URLs pass on to their new pages.
const indexableRedirects = {
  name: "indexable-redirects",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const file of await readdir(root, { recursive: true })) {
        if (!file.endsWith(".html")) continue;
        const path = join(root, file);
        const html = await readFile(path, "utf8");
        if (!html.startsWith("<!doctype html><title>Redirecting to:")) continue;
        const fixed = html
          .replace('<meta name="robots" content="noindex">', "")
          // Point straight at the final URL, which ends in a slash.
          .replace(/(\/posts\/[\w-]+)(?=["<])/g, "$1/");
        await writeFile(path, fixed);
      }
    },
  },
};

export default defineConfig({
  site: "https://dimidagd.github.io",
  integrations: [sitemap(), indexableRedirects],
  redirects: {
    "/post": "/posts/",
    "/post/[...slug]": "/posts/[...slug]",
    "/logbook": "/posts/",
    "/cv": "/resume/",
    "/publication": "/publications/",
    ...Object.fromEntries(publications.map((p) => [`/publication/${p}`, `/publications/${p}/`])),
    ...Object.fromEntries(
      Object.entries(logbook).map(([from, to]) => [`/thesis/logbook${from && `/${from}`}`, `/posts/thesis-logbook-${to}/`]),
    ),
  },
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, rehypeSeo] },
});
