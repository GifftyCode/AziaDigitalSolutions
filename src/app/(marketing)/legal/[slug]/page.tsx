import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalArticle } from "@/components/sections/legal/article";
import { LegalHero } from "@/components/sections/legal/hero";
import { siteConfig } from "@/config/site";
import { getLegalDoc, legalDocs } from "@/data/legal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/legal/${slug}` },
    openGraph: {
      images: ["/opengraph-image"],
      url: `/legal/${slug}`,
      title: `${doc.title} | ${siteConfig.name}`,
    },
  };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();
  const url = `${siteConfig.url}/legal/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: doc.title,
        url,
        description: doc.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: doc.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LegalHero doc={doc} />
      <LegalArticle doc={doc} />
    </>
  );
}
