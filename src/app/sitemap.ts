import type { MetadataRoute } from "next";
import { BRANDS } from "@/data/nexoraData";
import { BLOG_POSTS } from "@/data/blogData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;
  if (!configuredSiteUrl) return [];

  const baseUrl = new URL(configuredSiteUrl);
  const routes = [
    { path: "/", priority: 1 },
    { path: "/atelier", priority: 0.9 },
    { path: "/stock-bay", priority: 0.9 },
    { path: "/how-to-buy", priority: 0.8 },
    { path: "/blog", priority: 0.85 },
    ...BLOG_POSTS.map((post) => ({ path: `/blog/${post.slug}`, priority: 0.7 })),
    ...BRANDS.map((brand) => ({ path: `/brands/${brand.slug}`, priority: 0.7 }))
  ];

  return routes.map(({ path, priority }) => ({
    url: new URL(path, baseUrl).toString(),
    changeFrequency: "weekly",
    priority
  }));
}
