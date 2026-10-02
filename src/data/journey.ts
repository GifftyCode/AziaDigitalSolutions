export type JourneyStep = {
  id: "analysis" | "design" | "development" | "results";
  title: string;
  text: string;
  /** Visual for the step. These are Unsplash placeholders in /public/placeholders: swap the file or the path. */
  image: { src: string; alt: string };
};

/** The four phases shown on the home page. The full eight-step process lives in process.ts. */
export const journeySteps: JourneyStep[] = [
  {
    id: "analysis",
    title: "Discovery and analysis",
    text: "Before you invest in a new app or website, we study your business, your customers and your market. We make sure the idea is the right one, so every project we take on starts with a clear path to success.",
    image: {
      src: "/placeholders/journey-analysis.jpg",
      alt: "A dark 3D sphere wrapped in a copper wire frame with floating metallic spheres",
    },
  },
  {
    id: "design",
    title: "UX/UI design and prototype",
    text: "A great product starts with a great blueprint. Our designers shape intuitive interfaces and clickable prototypes, so you can see and test the experience long before development begins.",
    image: {
      src: "/placeholders/journey-design.jpg",
      alt: "A laptop opening in a dark room, glowing orange and blue",
    },
  },
  {
    id: "development",
    title: "Development and support",
    text: "Our engineers build with modern, scalable technology and ship in short sprints with regular demos. After launch we stay with you through hosting, updates and support, so you are never left on your own.",
    image: {
      src: "/placeholders/journey-development.jpg",
      alt: "Dark 3D cubes floating beside glowing spheres",
    },
  },
  {
    id: "results",
    title: "Growth and results",
    text: "Launch is the start of the story. We track the numbers that matter, refine what works and keep improving, so your product keeps delivering real results and happy customers.",
    image: {
      src: "/placeholders/journey-results.jpg",
      alt: "A 3D rocket lifting off on a cloud of smoke against a blue backdrop",
    },
  },
];
