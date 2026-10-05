import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Audience } from "@/components/sections/service/audience";
import { Capabilities } from "@/components/sections/service/capabilities";
import { Engagement } from "@/components/sections/service/engagement";
import { ServiceFaq } from "@/components/sections/service/faq";
import { ServiceHero } from "@/components/sections/service/hero";
import { ServiceOverview } from "@/components/sections/service/overview";
import { ServiceProcess } from "@/components/sections/service/process";
import { RelatedAndCta } from "@/components/sections/service/related";
import { Tools } from "@/components/sections/service/tools";
import { siteConfig } from "@/config/site";
import { getServiceContent, serviceContent } from "@/data/service-content";
import { allServices, serviceGroups } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = allServices.find((s) => s.slug === slug);
  const content = getServiceContent(slug);
  if (!service || !content) return {};
  return {
    title: `${service.title} in Nigeria`,
    description: `${content.promise} ${service.summary}`.slice(0, 160),
    alternates: { canonical: `/services/${slug}` },
    openGraph: { url: `/services/${slug}`, title: `${service.title} | ${siteConfig.name}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = allServices.find((s) => s.slug === slug);
  const content = getServiceContent(slug);
  if (!service || !content) notFound();
  const group = serviceGroups.find((g) => g.services.some((s) => s.slug === slug))!;
  const url = `${siteConfig.url}/services/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: content.promise,
        url,
        serviceType: group.title,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: ["NG", "Worldwide"],
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceHero service={service} content={content} groupTitle={group.title} groupSlug={group.slug} />
      <ServiceOverview service={service} content={content} />
      <Capabilities service={service} content={content} />
      <Audience content={content} />
      <ServiceProcess />
      <Tools content={content} />
      <Engagement />
      <ServiceFaq content={content} />
      <RelatedAndCta content={content} />
    </>
  );
}
