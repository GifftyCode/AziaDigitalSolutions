export type ModelStep = {
  id: string;
  /** Coloured first line of the card. */
  label: string;
  /** Second line of the card. */
  sub: string;
  /** Short plain-language summary, shown on small screens and read by screen readers. */
  summary: string;
  image: { src: string; alt: string };
};

/** The six stages shown on the home page "How we work" flow. The full eight-stage process lives in process.ts. */
export const modelSteps: ModelStep[] = [
  {
    id: "discovery",
    label: "Discovery",
    sub: "Workshops",
    summary:
      "We study your business, your customers and your market, so the idea is the right one before we build.",
    image: { src: "/placeholders/svc/it-consultancy.jpg", alt: "A team planning on a whiteboard" },
  },
  {
    id: "design",
    label: "Product",
    sub: "Design",
    summary:
      "Designers shape intuitive interfaces and clickable prototypes you can test before development begins.",
    image: { src: "/placeholders/svc/ui-ux-design.jpg", alt: "A designer sketching an interface" },
  },
  {
    id: "build",
    label: "Software",
    sub: "Build",
    summary: "Engineers build with modern, scalable technology and ship in short sprints with regular demos.",
    image: { src: "/placeholders/svc/software-development.jpg", alt: "A developer writing code" },
  },
  {
    id: "testing",
    label: "Quality",
    sub: "Testing",
    summary:
      "Every release is checked for speed, security and accessibility on real phones and slow networks.",
    image: { src: "/placeholders/svc/mobile-app-development.jpg", alt: "An app being tested on a phone" },
  },
  {
    id: "launch",
    label: "Cloud",
    sub: "Launch",
    summary:
      "We go live with monitoring in place and a rollback plan ready, and stay close through the first days.",
    image: { src: "/placeholders/svc/cloud-hosting-solutions.jpg", alt: "Cloud hosting and security" },
  },
  {
    id: "growth",
    label: "Growth",
    sub: "Marketing",
    summary:
      "We track the numbers that matter, refine what works and keep improving, so results keep coming.",
    image: { src: "/placeholders/svc/web-app-development.jpg", alt: "An analytics dashboard" },
  },
];
