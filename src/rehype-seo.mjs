import { readFile } from "node:fs/promises";
import { imageMetadata } from "astro/assets/utils";
import { visit } from "unist-util-visit";

// The page template already renders the title as h1, so shift headings down one
// level in documents that use their own h1. Give local images their real size
// and load them lazily.
export default function rehypeSeo() {
  return async (tree) => {
    const headings = [];
    const images = [];
    visit(tree, "element", (node) => {
      if (/^h[1-6]$/.test(node.tagName)) headings.push(node);
      if (node.tagName === "img") images.push(node);
    });
    if (headings.some((h) => h.tagName === "h1")) {
      for (const h of headings) h.tagName = `h${Math.min(6, Number(h.tagName[1]) + 1)}`;
    }
    for (const { properties } of images) {
      properties.loading ??= "lazy";
      properties.decoding ??= "async";
      const src = String(properties.src ?? "");
      if (!src.startsWith("/") || properties.width) continue;
      const { width, height } = await imageMetadata(await readFile(`./public${src}`), src);
      Object.assign(properties, { width, height });
    }
  };
}
