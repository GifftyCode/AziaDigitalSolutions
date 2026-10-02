export type JourneyStep = {
  id: "analysis" | "design" | "development" | "results";
  title: string;
  text: string;
  /** Optional path to a downloaded render in /public. When set it replaces the built-in visual. */
  image?: { src: string; alt: string; width: number; height: number };
};

/** The four phases shown on the home page. The full eight-step process lives in process.ts. */
export const journeySteps: JourneyStep[] = [
  {
    id: "analysis",
    title: "Discovery and analysis",
    text: "Before you invest in a new app or website, we study your business, your customers and your market. We make sure the idea is the right one, so every project we take on starts with a clear path to success.",
  },
  {
    id: "design",
    title: "UX/UI design and prototype",
    text: "A great product starts with a great blueprint. Our designers shape intuitive interfaces and clickable prototypes, so you can see and test the experience long before development begins.",
  },
  {
    id: "development",
    title: "Development and support",
    text: "Our engineers build with modern, scalable technology and ship in short sprints with regular demos. After launch we stay with you through hosting, updates and support, so you are never left on your own.",
  },
  {
    id: "results",
    title: "Growth and results",
    text: "Launch is the start of the story. We track the numbers that matter, refine what works and keep improving, so your product keeps delivering real results and happy customers.",
  },
];
