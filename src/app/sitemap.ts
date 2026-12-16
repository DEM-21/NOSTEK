import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

const routes = ["", "/services", "/realisations", "/a-propos", "/blog", "/faq", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routes.map((route) => ({ url: `${siteConfig.url}${route}` }));
  const posts = getAllPosts()
    .filter((post) => post.published)
    .map((post) => ({ url: `${siteConfig.url}/blog/${post.slug}` }));

  return [...pages, ...posts];
}
