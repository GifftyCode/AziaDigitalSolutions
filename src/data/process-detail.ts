import type { Faq } from "@/data/faqs";

export type StageDetail = {
  id: string;
  duration: string;
  we: string[];
  you: string[];
};

/** What happens inside each stage of the process, matched to `processSteps` by id. */
export const stageDetails: StageDetail[] = [
  {
    id: "discover",
    duration: "1 week",
    we: ["Run a discovery workshop with your team", "Review your market, competitors and customers", "Write the brief and agree the scope"],
    you: ["Share goals, history and any existing material", "Introduce us to the people who know the business best"],
  },
  {
    id: "strategise",
    duration: "1 week",
    we: ["Prioritise features into releases", "Choose the technology and hosting approach", "Set the targets we will measure success against"],
    you: ["Confirm priorities and budget", "Approve the roadmap before work begins"],
  },
  {
    id: "design",
    duration: "2 to 3 weeks",
    we: ["Map user journeys and wireframes", "Design the interface and the design system", "Build a clickable prototype to test"],
    you: ["Review each round of designs", "Give feedback in one consolidated list"],
  },
  {
    id: "build",
    duration: "4 to 12 weeks",
    we: ["Develop in one or two week sprints", "Demo working software at the end of every sprint", "Keep a shared board you can check at any time"],
    you: ["Attend the short sprint demo", "Provide content and approvals when asked"],
  },
  {
    id: "test",
    duration: "1 to 2 weeks",
    we: ["Test on real phones, browsers and slow networks", "Check security, accessibility and speed", "Fix issues and retest before release"],
    you: ["Run user acceptance testing with your team", "Sign off the release"],
  },
  {
    id: "launch",
    duration: "1 week",
    we: ["Deploy with monitoring and a rollback plan", "Migrate data and switch the domain safely", "Train your team and hand over documentation"],
    you: ["Confirm the go-live date", "Announce the launch to your customers"],
  },
  {
    id: "support",
    duration: "Ongoing",
    we: ["Monitor uptime and security every day", "Apply updates and patches", "Respond to requests within the agreed SLA"],
    you: ["Report issues through the support channel", "Tell us about changes in the business"],
  },
  {
    id: "grow",
    duration: "Ongoing",
    we: ["Review analytics and customer behaviour", "Test improvements and new features", "Run campaigns that bring the right visitors"],
    you: ["Share business results and new goals", "Choose which experiments to run next"],
  },
];

export const principles = [
  { title: "Weekly visibility", text: "A short update every week, plus a working demo at the end of each sprint. No long silences." },
  { title: "One point of contact", text: "A single project lead who knows your project and answers your messages, so you never chase anyone." },
  { title: "Fixed milestones", text: "Work is agreed in clear milestones with defined outcomes, so budget and timeline stay predictable." },
  { title: "You own everything", text: "Code, designs and accounts are yours. We hand over full documentation, with no lock-in." },
];

export const engagementModels = [
  {
    title: "Fixed project",
    text: "A defined scope, timeline and price. Best for websites, launches and well-understood builds.",
    points: ["Clear milestones", "Single agreed price", "Handover and training included"],
  },
  {
    title: "Dedicated team",
    text: "Designers and engineers working as an extension of your team, month by month. Best for evolving products.",
    points: ["Flexible scope", "Monthly billing", "Scale up or down"],
  },
  {
    title: "Support retainer",
    text: "Hosting, updates, security and improvements for a product that is already live.",
    points: ["SLA-backed response", "Monitoring included", "Hours you can spend as needed"],
  },
];

export const processFaqs: Faq[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "A business website usually takes four to eight weeks. A custom web or mobile app takes three to six months. You get a firm timeline at the end of the strategy stage, once the scope is agreed.",
  },
  {
    question: "Can I change my mind during the build?",
    answer:
      "Yes. Short sprints are designed for exactly that. Small changes are absorbed in the next sprint, and bigger ones are scoped and priced openly before we start them.",
  },
  {
    question: "How do payments work?",
    answer:
      "Projects are billed against milestones, usually a deposit to start and then payments as each milestone is accepted. Support retainers are billed monthly.",
  },
  {
    question: "What do you need from us?",
    answer:
      "A decision maker who can give feedback within a few working days, access to anyone who knows the business well, and your content. If you do not have content yet, we can help to write it.",
  },
  {
    question: "Do you work with clients outside Nigeria?",
    answer:
      "Yes. We work with clients across time zones, with shared boards, recorded demos and calls that suit both sides.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You can run the product yourselves with our handover documentation, or keep us on a support retainer for hosting, security, updates and ongoing improvements.",
  },
];
