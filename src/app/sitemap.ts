import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/content";

const routes = [
  "",
  "/features",
  "/features/applicant-tracking-system",
  "/features/recruiting-crm",
  "/features/recruitment-automation",
  "/ai",
  "/solutions/executive-search",
  "/solutions/recruitment-agencies",
  "/solutions/direct-employers",
  "/pricing",
  "/blog",
  "/integrations",
  "/about",
  "/demo"
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((path) => ({
    changeFrequency: "weekly",
    lastModified,
    priority: path === "" ? 1 : 0.8,
    url: `${siteConfig.url}${path}`
  }));
}
