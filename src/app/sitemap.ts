import type { MetadataRoute } from "next";
import { primaryNav } from "@/config/navigation";
import { legalDocs } from "@/data/legal";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { allServices, serviceGroups } from "@/data/services";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  // Pages that are built. Add a path here when its page ships so search engines never see a 404.
  const live = new Set([
    "/",
    "/about",
    "/services",
    "/portfolio",
    "/mentorship",
  "/process",
  "/careers",
  "/support",
    "/insights",
    "/contact",
    "/quote",
  ]);
  const staticPaths = [...primaryNav.map((n) => n.href), "/quote"].filter((p) => live.has(p));
  const servicePaths = [
    ...serviceGroups.map((g) => `/services/${g.slug}`),
    ...allServices.map((s) => `/services/${s.slug}`),
  ];

  const legalPaths = legalDocs.map((d) => `/legal/${d.slug}`);
  const projectPaths = projects.map((p) => `/portfolio/${p.slug}`);
  const postPaths = posts.map((p) => `/insights/${p.slug}`);
  return [...staticPaths, ...servicePaths, ...legalPaths, ...projectPaths, ...postPaths].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
