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
import { GroupFaq } from "@/components/sections/service-group/faq";
import { GroupHero } from "@/components/sections/service-group/hero";
import { OtherAreasAndCta } from "@/components/sections/service-group/other-areas";
import { ServicesInArea } from "@/components/sections/service-group/services-list";
import { siteConfig } from "@/config/site";
import { trimDescription } from "@/lib/utils";
import { groupContent } from "@/data/group-content";
import { getServiceContent, serviceContent } from "@/data/service-content";
import { allServices, serviceGroups } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...serviceContent.map((s) => ({ slug: s.slug })), ...serviceGroups.map((g) => ({ slug: g.slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = serviceGroups.find((x) => x.slug === slug);
  if (g) {
    return {
      title: g.title,
      description: trimDescription(`${g.summary} ${g.services.map((s) => s.title).join(", ")}.`),
      alternates: { canonical: `/services/${slug}` },
      openGraph: {
        images: ["/opengraph-image"],
        url: `/services/${slug}`,
        title: `${g.title} | ${siteConfig.name}`,
      },
    };
  }
  const service = allServices.find((s) => s.slug === slug);
  const content = getServiceContent(slug);
  if (!service || !content) return {};
  return {
    title: `${service.title} in Nigeria`,
    description: trimDescription(`${content.promise} ${service.summary}`),
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      images: ["/opengraph-image"],
      url: `/services/${slug}`,
      title: `${service.title} | ${siteConfig.name}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const groupPage = serviceGroups.find((x) => x.slug === slug);
  if (groupPage) return <GroupPage group={groupPage} />;
  const service = allServices.find((s) => s.slug === slug);
  const content = getServiceContent(slug);
  if (!service || !content) notFound();
  const group = serviceGroups.find((g) => g.services.some((s) => s.slug === slug))!;
  // Mix the three layouts across the 19 services so neighbouring pages do not look alike.
  const i = serviceContent.findIndex((s) => s.slug === slug);
  const tier = Math.floor(i / 3);
  const layout = {
    hero: (i % 3) as 0 | 1 | 2,
    overview: (tier % 3) as 0 | 1 | 2,
    caps: ((i + tier) % 3) as 0 | 1 | 2,
  };
  const image = { src: `/placeholders/svc/${slug}.jpg`, alt: `${service.title}: a professional at work` };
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
      <ServiceHero
        service={service}
        content={content}
        groupTitle={group.title}
        groupSlug={group.slug}
        variant={layout.hero}
        image={image}
      />
      <ServiceOverview service={service} content={content} variant={layout.overview} image={image} />
      <Capabilities service={service} content={content} variant={layout.caps} />
      <Audience content={content} />
      <ServiceProcess />
      <Tools content={content} />
      <Engagement />
      <ServiceFaq content={content} />
      <RelatedAndCta content={content} />
    </>
  );
}

function GroupPage({ group }: { group: (typeof serviceGroups)[number] }) {
  const gc = groupContent[group.slug];
  const url = `${siteConfig.url}/services/${group.slug}`;
  // One or two of the most useful questions from each service in this area.
  const faqs = group.services
    .flatMap((s) => (getServiceContent(s.slug)?.faqs ?? []).slice(0, 1))
    .slice(0, 5)
    .map((x) => ({ question: x.q, answer: x.a }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: group.title,
        url,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
      {
        "@type": "ItemList",
        itemListElement: group.services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.title,
          url: `${siteConfig.url}/services/${s.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
          { "@type": "ListItem", position: 3, name: group.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GroupHero group={group} icon={gc.icon} headline={gc.headline} intro={gc.intro} />
      <ServicesInArea group={group} />
      <ServiceProcess />
      <GroupFaq items={faqs} />
      <OtherAreasAndCta currentSlug={group.slug} />
    </>
  );
}
