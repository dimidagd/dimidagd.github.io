import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
export async function GET(context) {
  const posts = (await getCollection("posts", (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: "Dimitrios Dagdilelis",
    description: "ML/AI engineer. Writing on tracking, sensor fusion and MLOps.",
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.summary, link: `/posts/${p.id}/` })),
  });
}
