// SEO checks on the built site. Run `npm run build` first, then `npm test`.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const DIST = "dist";
const SITE = "https://dimidagd.github.io";
const MAX_SHARE_IMAGE = 600 * 1024;

assert.ok(existsSync(join(DIST, "index.html")), "No build found. Run `npm run build` first.");

const decode = (s) =>
  s?.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const attr = (tag, name) => decode(tag?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]);
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "g")) ?? [];
const meta = (html, key) =>
  attr(tags(html, "meta").find((t) => attr(t, "name") === key || attr(t, "property") === key), "content");
const canonical = (html) => attr(tags(html, "link").find((t) => attr(t, "rel") === "canonical"), "href");
const title = (html) => decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]);
const withoutCode = (html) => html.replace(/<(script|pre|code)\b[\s\S]*?<\/\1>/g, "");

// True if a site path resolves to a built file or page.
function resolves(path) {
  const file = join(DIST, decodeURI(path));
  return existsSync(join(file, "index.html")) || (existsSync(file) && statSync(file).isFile());
}

const all = readdirSync(DIST, { recursive: true })
  .filter((f) => f.endsWith(".html") && !f.startsWith("plots"))
  .map((file) => ({ file, url: `/${file.replace(/index\.html$/, "")}`, html: readFileSync(join(DIST, file), "utf8") }));
const redirects = all.filter((p) => p.html.includes('http-equiv="refresh"'));
const notFound = all.find((p) => p.file === "404.html");
const pages = all.filter((p) => !redirects.includes(p) && p !== notFound);

test("the build has pages and redirects to check", () => {
  assert.ok(pages.length > 0);
  assert.ok(redirects.length > 0);
});

for (const { url, html } of pages) {
  test(`page ${url}`, async (t) => {
    await t.test("can be indexed, and its canonical is its own URL", () => {
      assert.doesNotMatch(meta(html, "robots") ?? "", /noindex/);
      assert.equal(canonical(html), SITE + url);
    });
    await t.test("has a title and a description of 50 to 160 characters", () => {
      assert.ok(title(html)?.trim());
      const { length } = meta(html, "description") ?? "";
      assert.ok(length >= 50 && length <= 160, `description has ${length} characters`);
    });
    await t.test("has exactly one h1", () => {
      const levels = [...withoutCode(html).matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
      assert.equal(levels.filter((l) => l === 1).length, 1);
    });
    await t.test("has share tags and a share image under 600 KB", () => {
      for (const key of ["og:title", "og:description", "og:url", "og:image", "twitter:card"]) assert.ok(meta(html, key), `missing ${key}`);
      const image = join(DIST, new URL(meta(html, "og:image")).pathname);
      assert.ok(existsSync(image), `${image} does not exist`);
      assert.ok(statSync(image).size <= MAX_SHARE_IMAGE, `${image} is ${Math.round(statSync(image).size / 1024)} KB`);
    });
    await t.test("has alt text on every image", () => {
      for (const img of tags(html, "img")) assert.ok(attr(img, "alt")?.trim(), `no alt text: ${img}`);
    });
    await t.test("has working internal links and images", () => {
      const paths = [...withoutCode(html).matchAll(/\s(?:href|src)="(\/(?!\/)[^"#?]*)/g)].map((m) => decode(m[1]));
      assert.deepEqual([...new Set(paths)].filter((p) => !resolves(p)), []);
    });
    await t.test("has valid structured data where expected", () => {
      const data = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      const types = data.flatMap((d) => (d["@graph"] ?? [d]).map((x) => x["@type"]));
      const expected = url === "/" ? "ProfilePage" : /^\/posts\/./.test(url) ? "BlogPosting" : /^\/publications\/./.test(url) ? "ScholarlyArticle" : null;
      if (expected) assert.ok(types.includes(expected), `expected ${expected}, found ${types}`);
    });
  });
}

test("titles and descriptions are unique", () => {
  for (const read of [title, (h) => meta(h, "description")]) {
    const values = pages.map((p) => read(p.html));
    assert.deepEqual(values.filter((v, i) => values.indexOf(v) !== i), []);
  }
});

test("redirects are not noindex and point at a real page", () => {
  for (const { url, html } of redirects) {
    const target = html.match(/content="0;url=([^"]+)"/)?.[1];
    assert.doesNotMatch(html, /noindex/, `${url} is noindex`);
    assert.ok(pages.some((p) => p.url === target), `${url} points at ${target}`);
    assert.equal(canonical(html), SITE + target);
  }
});

test("the 404 page is noindex", () => {
  assert.match(meta(notFound.html, "robots") ?? "", /noindex/);
});

test("the sitemap lists every page and nothing else, and robots.txt links to it", () => {
  const index = readFileSync(join(DIST, "sitemap-index.xml"), "utf8");
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const listed = locs(index).flatMap((u) => locs(readFileSync(join(DIST, new URL(u).pathname), "utf8")));
  assert.deepEqual(listed.sort(), pages.map((p) => SITE + p.url).sort());
  const robots = readFileSync(join(DIST, "robots.txt"), "utf8");
  assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`));
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/m);
});

test("formulas render, with subscripts instead of literal underscores", () => {
  for (const { url, html } of pages) {
    assert.doesNotMatch(html, /katex-error/, `${url} has a formula that fails to render`);
    for (const [, tex] of html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)) {
      assert.doesNotMatch(tex, /\\_/, `${url} has an escaped underscore in: ${decode(tex)}`);
    }
  }
});
