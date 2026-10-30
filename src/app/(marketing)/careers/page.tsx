import type { Metadata } from "next";
import { Apply } from "@/components/sections/careers/apply";
import { CareersFaq } from "@/components/sections/careers/faq";
import { CareersHero } from "@/components/sections/careers/hero";
import { Hiring } from "@/components/sections/careers/hiring";
import { Roles } from "@/components/sections/careers/roles";
import { Values } from "@/components/sections/careers/values";
import { siteConfig } from "@/config/site";
import { careersFaqs, roles } from "@/data/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Azia Digital Solutions. See open roles in engineering, design, marketing and mentorship, and how our hiring process works.",
  alternates: { canonical: "/careers" },
  openGraph: { images: ["/opengraph-image"], url: "/careers", title: `Careers | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...roles.map((r) => ({
      "@type": "JobPosting",
      title: r.title,
      description: `${r.summary} ${r.doing.join(". ")}.`,
      employmentType: r.type === "Part time" ? "PART_TIME" : "FULL_TIME",
      hiringOrganization: { "@id": `${siteConfig.url}/#organization` },
      jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" } },
      directApply: true,
    })),
    {
      "@type": "FAQPage",
      mainEntity: careersFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Careers", item: `${siteConfig.url}/careers` },
      ],
    },
  ],
};

export default function CareersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CareersHero />
      <Values />
      <Roles />
      <Hiring />
      <Apply />
      <CareersFaq />
    </>
  );
}
