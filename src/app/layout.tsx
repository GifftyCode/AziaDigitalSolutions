import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import { siteConfig } from "@/config/site";
import { founder } from "@/data/team";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Software, Apps & Cloud in Nigeria`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "web development Nigeria",
    "mobile app development Abuja",
    "software company Nigeria",
    "UI/UX design",
    "SEO and digital marketing",
    "cloud hosting",
    "payment gateway integration Paystack Flutterwave",
    "IT consultancy",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    locale: "en_NG",
    url: "/",
  },
  twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#07080f",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icon.png`,
      description: siteConfig.description,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      sameAs: [siteConfig.social.linkedin, siteConfig.social.x],
      founder: {
        "@type": "Person",
        name: founder.name,
        jobTitle: founder.role,
        sameAs: founder.socials.map((s) => s.href),
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#localbusiness`,
      name: siteConfig.name,
      url: siteConfig.url,
      image: `${siteConfig.url}/opengraph-image`,
      parentOrganization: { "@id": `${siteConfig.url}/#organization` },
      address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
      areaServed: ["NG", "Worldwide"],
      knowsAbout: [
        "Software development",
        "Web development",
        "Mobile apps",
        "UI/UX design",
        "Digital marketing",
        "Cloud hosting",
        "IT consultancy",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { "@id": `${siteConfig.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${manrope.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
