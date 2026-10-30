import type { Metadata } from "next";
import { ProcessFaq } from "@/components/sections/process/faq";
import { ProcessHero } from "@/components/sections/process/hero";
import { Models } from "@/components/sections/process/models";
import { Principles } from "@/components/sections/process/principles";
import { Stages } from "@/components/sections/process/stages";
import { siteConfig } from "@/config/site";
import { processSteps } from "@/data/process";
import { processFaqs } from "@/data/process-detail";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Eight clear stages from discovery to growth, with a deliverable at each one. See how Azia plans, designs, builds, launches and supports your project.",
  alternates: { canonical: "/process" },
  openGraph: { images: ["/opengraph-image"], url: "/process", title: `Our Process | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HowTo",
      name: "How Azia delivers a digital project",
      step: processSteps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.summary })),
    },
    {
      "@type": "FAQPage",
      mainEntity: processFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Our Process", item: `${siteConfig.url}/process` },
      ],
    },
  ],
};

export default function ProcessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProcessHero />
      <Stages />
      <Principles />
      <Models />
      <ProcessFaq />
    </>
  );
}
