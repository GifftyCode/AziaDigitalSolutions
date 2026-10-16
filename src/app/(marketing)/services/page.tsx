import type { Metadata } from "next";
import { FinderSection } from "@/components/sections/services/finder-section";
import { ServicesFaq } from "@/components/sections/services/faq";
import { ServicesHero } from "@/components/sections/services/hero";
import { PracticeAreas } from "@/components/sections/services/practice-areas";
import { HubValues } from "@/components/sections/services/values";
import { allServices } from "@/data/services";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software and app development, UI/UX design, SEO and marketing, cloud hosting, payments and IT consulting: 19 services from one accountable team in Nigeria.",
  alternates: { canonical: "/services" },
  openGraph: { images: ["/opengraph-image"], url: "/services", title: `Services | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: `${siteConfig.url}/services`,
      name: `Services | ${siteConfig.name}`,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "ItemList",
      itemListElement: allServices.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.title,
        url: `${siteConfig.url}/services/${s.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicesHero />
      <PracticeAreas />
      <FinderSection />
      <HubValues />
      <ServicesFaq />
    </>
  );
}
