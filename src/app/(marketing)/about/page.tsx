import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/hero";
import { CoreValues } from "@/components/sections/about/values";
import { FounderWords } from "@/components/sections/about/founder";
import { PlatformsWeBuildOn } from "@/components/sections/about/partners";
import { TeamOfExperts } from "@/components/sections/about/team";
import { VisionMission } from "@/components/sections/about/vision-mission";
import { WhatWeDo } from "@/components/sections/about/what-we-do";
import { WhyChooseUs } from "@/components/sections/about/why-choose-us";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Azia Digital Solutions: the team, values and mission behind a Nigerian technology partner building software, apps, design, marketing and cloud systems for ambitious businesses.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: `About Us | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${siteConfig.url}/about#page`,
      url: `${siteConfig.url}/about`,
      name: `About ${siteConfig.name}`,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.url}/about` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AboutHero />
      <WhyChooseUs />
      <WhatWeDo />
      <VisionMission />
      <FounderWords />
      <TeamOfExperts />
      <CoreValues />
      <PlatformsWeBuildOn />
    </>
  );
}
