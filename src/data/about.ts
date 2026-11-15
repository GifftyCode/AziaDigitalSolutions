import { siCloudflare, siFigma, siFirebase, siGooglecloud, siShopify, siStripe } from "simple-icons";

/**
 * About page content. The founder and team live in team.ts.
 */

export const aboutStats = [
  { value: "19", label: "Services offered" },
  { value: "6", label: "Practice areas" },
  { value: "8", label: "Stages in every project" },
  { value: "100%", label: "Code ownership for clients" },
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
