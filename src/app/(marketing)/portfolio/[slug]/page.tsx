import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseHero } from "@/components/sections/case-study/hero";
import { NextAndCta } from "@/components/sections/case-study/next";
import { Story } from "@/components/sections/case-study/story";
import { siteConfig } from "@/config/site";
import { getProject, projects } from "@/data/projects";
import { trimDescription } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.client} Case Study`,
    description: trimDescription(`${p.summary} ${p.challenge}`),
    alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: {
      images: [p.image.src],
      url: `/portfolio/${p.slug}`,
      title: `${p.client} | ${siteConfig.name}`,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const url = `${siteConfig.url}/portfolio/${p.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: p.title,
        description: p.summary,
        image: `${siteConfig.url}${p.image.src}`,
        datePublished: `${p.year}-01-01`,
        author: { "@id": `${siteConfig.url}/#organization` },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: `${siteConfig.url}/portfolio` },
          { "@type": "ListItem", position: 3, name: p.client, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CaseHero p={p} />
      <Story p={p} />
      <NextAndCta p={p} />
    </>
  );
}
