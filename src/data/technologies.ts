import {
  siDocker,
  siFigma,
  siFirebase,
  siFlutter,
  siGooglecloud,
  siKotlin,
  siLaravel,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siShopify,
  siStripe,
  siSwift,
  siTypescript,
  siWordpress,
  siCloudflare,
} from "simple-icons";

export type Technology = {
  name: string;
  /** SVG path (24x24 viewBox). Omit to render the name with a generic icon instead. */
  path?: string;
};

/** Technologies shown in the home page marquee. Order is interleaved so categories mix visually. */
export const technologies: Technology[] = [
  { name: "Next.js", path: siNextdotjs.path },
  { name: "Flutter", path: siFlutter.path },
  { name: "Stripe", path: siStripe.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "Paystack" },
  { name: "React", path: siReact.path },
  { name: "Google Cloud", path: siGooglecloud.path },
  { name: "Swift", path: siSwift.path },
  { name: "Flutterwave" },
  { name: "Node.js", path: siNodedotjs.path },
  { name: "Figma", path: siFigma.path },
  { name: "Kotlin", path: siKotlin.path },
  { name: "Cloudflare", path: siCloudflare.path },
  { name: "Laravel", path: siLaravel.path },
  { name: "PostgreSQL", path: siPostgresql.path },
  { name: "Shopify", path: siShopify.path },
  { name: "WordPress", path: siWordpress.path },
  { name: "Firebase", path: siFirebase.path },
  { name: "Docker", path: siDocker.path },
];
