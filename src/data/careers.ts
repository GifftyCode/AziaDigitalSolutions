import type { Faq } from "@/data/faqs";

/** SAMPLE roles and details. TODO(client): replace with real openings, locations and benefits. */
export type Role = {
  slug: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  doing: string[];
  bring: string[];
};

export const roles: Role[] = [
  {
    slug: "frontend-engineer",
    title: "Frontend Engineer",
    team: "Engineering",
    location: "Abuja or remote",
    type: "Full time",
    summary: "Build fast, accessible interfaces in React and Next.js for clients across Africa and beyond.",
    doing: [
      "Turn designs into polished, responsive products",
      "Work with designers and backend engineers in short sprints",
      "Review code and keep performance and accessibility high",
    ],
    bring: [
      "Two or more years with React and TypeScript",
      "An eye for detail and for motion that feels right",
      "A portfolio or code you are proud of",
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "Design",
    location: "Abuja or remote",
    type: "Full time",
    summary: "Shape the look and flow of web and mobile products, from first sketch to finished system.",
    doing: [
      "Lead research, wireframes and prototypes",
      "Build and maintain design systems in Figma",
      "Present ideas to clients and respond to feedback",
    ],
    bring: [
      "A strong portfolio of shipped product work",
      "Comfort with user research and usability testing",
      "Clear writing and calm communication",
    ],
  },
  {
    slug: "digital-marketing-specialist",
    title: "Digital Marketing Specialist",
    team: "Growth",
    location: "Abuja",
    type: "Full time",
    summary: "Plan and run SEO, paid and social campaigns that bring measurable results for clients.",
    doing: [
      "Run campaigns across search, social and email",
      "Report on results in plain language",
      "Test ideas and keep what works",
    ],
    bring: [
      "Hands-on experience with Google and Meta ads",
      "Working knowledge of analytics and SEO",
      "Good copywriting instincts",
    ],
  },
  {
    slug: "mentorship-instructor",
    title: "Mentorship Instructor",
    team: "Mentorship",
    location: "Remote",
    type: "Part time",
    summary: "Teach and guide a small cohort of learners through real projects in your field.",
    doing: [
      "Lead live sessions and weekly one-to-one reviews",
      "Give practical feedback on projects",
      "Help learners build portfolios and find work",
    ],
    bring: [
      "Five or more years working in your field",
      "Patience and a love of teaching",
      "Evenings or weekends available for sessions",
    ],
  },
];

export const values = [
  { title: "Craft over speed", text: "We take the extra hour to get a detail right, because clients feel the difference." },
  { title: "Say it plainly", text: "Clear words, honest timelines and early warnings. No jargon to hide behind." },
  { title: "Grow together", text: "Every person has a mentor and a learning budget. Strong teams are built, not hired." },
  { title: "Own the outcome", text: "We care whether the product works for real people, not only whether we shipped it." },
];

export const perks = [
  { title: "Flexible work", text: "Work from our Abuja office, from home, or a mix that suits you." },
  { title: "Learning budget", text: "Courses, books and conferences, paid for each year." },
  { title: "Health cover", text: "Medical cover for you from your first month." },
  { title: "Paid time off", text: "Generous leave plus public holidays, and a real break at year end." },
  { title: "Good equipment", text: "A laptop that does not slow you down, plus power backup for the office." },
  { title: "Real ownership", text: "Small teams, big projects and room to lead early." },
];

export const hiringSteps = [
  { title: "Apply", text: "Send your details and a link to your work. We reply within a week." },
  { title: "Intro call", text: "A friendly 30 minute conversation about you and the role." },
  { title: "Practical task", text: "A short, paid task that looks like real work. No marathon tests." },
  { title: "Meet the team", text: "Talk with the people you would work with, then we decide quickly." },
];

export const careersFaqs: Faq[] = [
  {
    question: "Do I need to live in Abuja?",
    answer: "Not always. Several roles are open to remote candidates in Nigeria and abroad. Each opening lists its location.",
  },
  {
    question: "Do you hire graduates and juniors?",
    answer: "Yes, where the role allows it. Our mentorship programme is also a route into the team for strong learners.",
  },
  {
    question: "What if no role fits me?",
    answer: "Choose general application in the form and tell us what you would like to do. We keep strong applications on file for future openings.",
  },
  {
    question: "Is the practical task paid?",
    answer: "Yes. We pay for the time you give us, and the task never reuses client work.",
  },
  {
    question: "How long does hiring take?",
    answer: "Most processes finish within two to three weeks from your first application.",
  },
];
