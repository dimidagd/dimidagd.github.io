# dimidagd.github.io

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Writing a post

Add `src/content/posts/my-post.md`:

```md
---
title: "My post"
summary: "One line shown in lists."
date: 2026-04-01
tags: ["Tracking"]
draft: false
---
```

Use `series: "Thesis logbook"` to list a post under the logbook. Math works with `$...$` and `$$...$$` (KaTeX). Papers live in `src/content/publications/`.
