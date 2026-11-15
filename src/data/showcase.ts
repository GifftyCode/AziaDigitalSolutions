export type ShowcaseItem = {
  src: string;
  alt: string;
  /** Phone screens crop from the top; desktop screens from the top left. */ fit: "phone" | "desktop";
};

const p = (slug: string, file: string) => `/portfolio/${slug}/${file}.webp`;

/** Real project screens for the home page work strip. */
export const showcaseRows: ShowcaseItem[][] = [
  [
    {
      src: p("urban-claris-housing-website", "home-mobile"),
      alt: "Urban Claris Housing on a phone",
      fit: "phone",
    },
    { src: p("azia-lenders-cooperative-app", "app-home"), alt: "The Azia Lenders member app", fit: "phone" },
    {
      src: p("anchorline-foundation-website", "home-mobile"),
      alt: "Anchorline Foundation on a phone",
      fit: "phone",
    },
    {
      src: p("ivory-hall-school-platform", "portal-dashboard-mobile"),
      alt: "The Ivory Hall school portal on a phone",
      fit: "phone",
    },
    {
      src: p("moba-alumni-community", "home-mobile"),
      alt: "The MOBA alumni community on a phone",
      fit: "phone",
    },
    {
      src: p("nidians-business-platform", "overview-mobile"),
      alt: "The Nidians business platform on a phone",
      fit: "phone",
    },
    {
      src: p("lisam-invoice-system", "dashboard-mobile"),
      alt: "The Lisam invoicing dashboard on a phone",
      fit: "phone",
    },
  ],
  [
    {
      src: p("anchorline-foundation-website", "home"),
      alt: "The Anchorline Foundation website",
      fit: "desktop",
    },
    {
      src: p("ivory-hall-school-platform", "portal-dashboard"),
      alt: "The Ivory Hall school portal dashboard",
      fit: "desktop",
    },
    {
      src: p("urban-claris-housing-website", "home"),
      alt: "The Urban Claris Housing website",
      fit: "desktop",
    },
    {
      src: p("nidians-business-platform", "overview"),
      alt: "The Nidians overview dashboard",
      fit: "desktop",
    },
    { src: p("moba-alumni-community", "home"), alt: "The MOBA alumni community home page", fit: "desktop" },
    {
      src: p("azia-lenders-cooperative-app", "admin-dashboard"),
      alt: "The Azia Lenders staff console",
      fit: "desktop",
    },
    { src: p("lisam-invoice-system", "dashboard"), alt: "The Lisam invoicing dashboard", fit: "desktop" },
  ],
];
