import type { MetadataRoute } from "next";
import { primaryNav } from "@/config/navigation";
import { legalDocs } from "@/data/legal";
import { allServices, serviceGroups } from "@/data/services";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [...primaryNav.map((n) => n.href), "/quote"];
  const servicePaths = [
    ...serviceGroups.map((g) => `/services/${g.slug}`),
    ...allServices.map((s) => `/services/${s.slug}`),
  ];

  const legalPaths = legalDocs.map((d) => `/legal/${d.slug}`);
  return [...staticPaths, ...servicePaths, ...legalPaths].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
