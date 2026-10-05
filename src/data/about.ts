import { siCloudflare, siFigma, siFirebase, siGooglecloud, siShopify, siStripe } from "simple-icons";

/**
 * About page content. PLACEHOLDER: the founder, team names and photos are samples with Nigerian names.
 * Replace with the real people and their photos before launch.
 */

export const aboutStats = [
  { value: "19", label: "Services offered" },
  { value: "6", label: "Practice areas" },
  { value: "8", label: "Stages in every project" },
  { value: "100%", label: "Code ownership for clients" },
];

export const founder = {
  name: "Adaeze Nwosu",
  role: "Founder | CEO",
  image: { src: "/template/founder-cutout.png", alt: "Portrait of the founder, smiling, in a black top" },
  paragraphs: [
    "I started Azia because too many good businesses were being let down by technology that looked impressive in a pitch and failed in daily use. I wanted to build a company that treats every project as if it were our own, and that tells clients the truth even when it is not the easy answer.",
    "Today our team designs, builds and runs digital products for ambitious businesses in Nigeria and abroad. We stay close to every client, we explain things in plain language, and we measure our work by the results you can see in your own business.",
    "If you are planning something new, or fixing something that is not working, I would love to hear about it.",
  ],
};

export const teamMembers = [
  { name: "Tunde Bakare", role: "Lead Engineer", image: "/placeholders/about/member-1.jpg" },
  { name: "Ifeoma Okoye", role: "Head of Design", image: "/placeholders/about/member-2.jpg" },
  { name: "Chidi Obi", role: "Cloud and Security", image: "/placeholders/about/member-3.jpg" },
  { name: "Emeka Eze", role: "Growth Strategist", image: "/placeholders/about/member-4.jpg" },
];

export const coreValues = [
  { title: "Learning and development", icon: "/template/icons/value-1.png" },
  { title: "Innovation and quality first", icon: "/template/icons/value-2.png" },
  { title: "Open and inclusive culture", icon: "/template/icons/value-3.png" },
  { title: "Working with new technology", icon: "/template/icons/value-4.png" },
  { title: "Global opportunities, local insight", icon: "/template/icons/value-5.png" },
  { title: "Honest, constructive feedback", icon: "/template/icons/value-6.png" },
];

/** Platforms the team builds on. Swap for real certifications and awards once the client has them. */
export const platforms = [
  { name: "Stripe", path: siStripe.path, color: "#635BFF" },
  { name: "Google Cloud", path: siGooglecloud.path, color: "#4285F4" },
  { name: "Cloudflare", path: siCloudflare.path, color: "#F38020" },
  { name: "Shopify", path: siShopify.path, color: "#5E8E3E" },
  { name: "Figma", path: siFigma.path, color: "#F24E1E" },
  { name: "Firebase", path: siFirebase.path, color: "#DD2C00" },
];
