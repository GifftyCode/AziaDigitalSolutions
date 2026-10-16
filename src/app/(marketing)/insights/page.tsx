import type { Metadata } from "next";
import { Browse } from "@/components/sections/insights/browse";
import { InsightsHero } from "@/components/sections/insights/hero";
import { Resources } from "@/components/sections/insights/resources";
import { Subscribe } from "@/components/sections/insights/subscribe";
import { siteConfig } from "@/config/site";
import { readingTime } from "@/data/articles";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Insights: Articles and Guides",
  description:
    "Practical articles and free guides on websites, apps, payments, SEO and cloud hosting from the team at Azia Digital Solutions.",
  alternates: { canonical: "/insights" },
  openGraph: { images: ["/opengraph-image"], url: "/insights", title: `Insights | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      name: `${siteConfig.name} Insights`,
      url: `${siteConfig.url}/insights`,
      publisher: { "@id": `${siteConfig.url}/#organization` },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `${siteConfig.url}/insights/${p.slug}`,
        datePublished: p.date,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.url}/insights` },
      ],
    },
  ],
};

export default function InsightsPage() {
  const minutes = Object.fromEntries(posts.map((p) => [p.slug, readingTime(p.slug)]));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InsightsHero />
      <Browse minutes={minutes} />
      <Resources />
      <Subscribe />
    </>
  );
}
