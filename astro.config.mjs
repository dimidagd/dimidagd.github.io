import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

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

export default defineConfig({
  site: "https://dimidagd.github.io",
  integrations: [sitemap()],
  redirects: {
    "/post": "/posts/",
    "/post/[...slug]": "/posts/[...slug]",
    "/logbook": "/posts/",
    "/cv": "/resume/",
    "/publication": "/publications/",
    ...Object.fromEntries(publications.map((p) => [`/publication/${p}`, "/publications/"])),
    ...Object.fromEntries(
      Object.entries(logbook).map(([from, to]) => [`/thesis/logbook${from && `/${from}`}`, `/posts/thesis-logbook-${to}/`]),
    ),
  },
  markdown: { remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] },
});
