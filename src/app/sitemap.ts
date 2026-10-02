import type { MetadataRoute } from "next";
import { primaryNav } from "@/config/navigation";
import { allServices, serviceGroups } from "@/data/services";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = primaryNav.map((n) => n.href);
  const servicePaths = [
    ...serviceGroups.map((g) => `/services/${g.slug}`),
    ...allServices.map((s) => `/services/${s.slug}`),
  ];

  return [...staticPaths, ...servicePaths].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
