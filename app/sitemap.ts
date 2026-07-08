import type { MetadataRoute } from "next";
import { posts } from "@/lib/data";
import { SITE } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "", "/services", "/pricing", "/portfolio", "/about", "/process",
    "/blog", "/faq", "/contact",
    "/privacy-policy", "/terms-and-conditions", "/refund-policy",
    "/cookie-policy", "/disclaimer",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/blog" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : path.startsWith("/privacy") || path.includes("policy") || path === "/disclaimer" || path === "/terms-and-conditions" ? 0.3 : 0.8,
  }));

  const blogPages = posts.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
