export type ProcessStep = {
  id: string;
  title: string;
  summary: string;
  deliverable: string;
};

/** The eight stages of an Azia engagement (PRD §7.8). Shared by the home page and the Process page. */
export const processSteps: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    summary:
      "We start by listening. Workshops and research uncover your goals, your customers and the real problem behind the brief.",
    deliverable: "Project brief and scope",
  },
  {
    id: "strategise",
    title: "Strategise",
    summary:
      "What we learn becomes a clear plan: priorities, roadmap, technology choices and targets you can measure.",
    deliverable: "Roadmap and success metrics",
  },
  {
    id: "design",
    title: "Design",
    summary:
      "Wireframes grow into polished, clickable prototypes that you can test and refine before a line of code is written.",
    deliverable: "Prototype and design system",
  },
  {
    id: "build",
    title: "Build",
    summary:
      "Our engineers work in short sprints with regular demos, so you see real progress every week and not only at the end.",
    deliverable: "Working software, sprint by sprint",
  },
  {
    id: "test",
    title: "Test",
    summary:
      "Every release is checked for speed, security and accessibility on real devices, including slow networks.",
    deliverable: "QA report and security review",
  },
  {
    id: "launch",
    title: "Launch",
    summary:
      "We go live with monitoring in place and a rollback plan ready, and we stay close through the first days.",
    deliverable: "Live product and full handover",
  },
  {
    id: "support",
    title: "Support",
    summary:
      "Hosting, updates, security patches and a responsive team keep everything running while you focus on the business.",
    deliverable: "Maintenance backed by an SLA",
  },
  {
    id: "grow",
    title: "Grow",
    summary:
      "With real data in hand, we refine what works, market it and scale it, so the product keeps earning its place.",
    deliverable: "Ongoing optimisation and reporting",
  },
];
