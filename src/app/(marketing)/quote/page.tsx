import type { Metadata } from "next";
import { QuoteHero } from "@/components/sections/quote/hero";
import { FormsSection } from "@/components/sections/quote/forms-section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a clear, itemised quote for your website, app, software, design, marketing or hosting project from Azia Digital Solutions. It takes about three minutes.",
  alternates: { canonical: "/quote" },
  openGraph: { images: ["/opengraph-image"], url: "/quote", title: `Request a Quote | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Request a Quote",
      url: `${siteConfig.url}/quote`,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Request a Quote", item: `${siteConfig.url}/quote` },
      ],
    },
  ],
};

export default function QuotePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <QuoteHero />
      <FormsSection />
    </>
  );
}
