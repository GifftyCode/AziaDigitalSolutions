import type { Metadata } from "next";
import { Apply } from "@/components/sections/mentorship/apply";
import { Cohorts } from "@/components/sections/mentorship/cohorts";
import { MentorshipFaq } from "@/components/sections/mentorship/faq";
import { Format } from "@/components/sections/mentorship/format";
import { MentorshipHero } from "@/components/sections/mentorship/hero";
import { Intro } from "@/components/sections/mentorship/intro";
import { Mentors } from "@/components/sections/mentorship/mentors";
import { Stories } from "@/components/sections/mentorship/stories";
import { Tracks } from "@/components/sections/mentorship/tracks";
import { siteConfig } from "@/config/site";
import { cohorts, mentorshipFaqs, tracks } from "@/data/mentorship";

export const metadata: Metadata = {
  title: "Mentorship Programme",
  description:
    "Live, cohort-based mentorship in web development, mobile apps, UI/UX design and digital marketing. Small groups, real projects and a personal mentor.",
  alternates: { canonical: "/mentorship" },
  openGraph: {
    images: ["/opengraph-image"],
    url: "/mentorship",
    title: `Mentorship Programme | ${siteConfig.name}`,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...tracks.map((t) => ({
      "@type": "Course",
      name: `${t.title} Mentorship`,
      description: t.summary,
      provider: { "@id": `${siteConfig.url}/#organization` },
      hasCourseInstance: cohorts
        .filter((c) => c.track === t.title)
        .map(() => ({ "@type": "CourseInstance", courseMode: "online", courseWorkload: `P${t.weeks}W` })),
    })),
    {
      "@type": "FAQPage",
      mainEntity: mentorshipFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Mentorship", item: `${siteConfig.url}/mentorship` },
      ],
    },
  ],
};

export default function MentorshipPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <MentorshipHero />
      <Intro />
      <Tracks />
      <Format />
      <Mentors />
      <Cohorts />
      <Stories />
      <Apply />
      <MentorshipFaq />
    </>
  );
}
