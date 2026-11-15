import type { Metadata } from "next";
import { PortfolioCta } from "@/components/sections/portfolio/cta";
import { ProjectGrid } from "@/components/sections/portfolio/grid";
import { PortfolioHero } from "@/components/sections/portfolio/hero";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio and Case Studies",
  description:
    "See the websites, apps and platforms Azia Digital Solutions has built for schools, foundations, communities and businesses in Nigeria.",
  alternates: { canonical: "/portfolio" },
  openGraph: { images: ["/opengraph-image"], url: "/portfolio", title: `Portfolio | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Portfolio",
      url: `${siteConfig.url}/portfolio`,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.title,
        url: `${siteConfig.url}/portfolio/${p.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: `${siteConfig.url}/portfolio` },
      ],
    },
  ],
};

export default function PortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PortfolioHero />
      <ProjectGrid />
      <PortfolioCta />
    </>
  );
}
