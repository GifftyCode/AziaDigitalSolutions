/**
 * Mentorship programme content. PLACEHOLDER: mentors, success stories, cohort dates and seat numbers are
 * samples with Nigerian names. Replace with the real programme details before launch.
 */

export type Track = {
  id: string;
  title: string;
  level: string;
  weeks: number;
  summary: string;
  modules: { title: string; text: string }[];
  tools: string[];
  outcome: string;
};

export const tracks: Track[] = [
  {
    id: "web",
    title: "Web Development",
    level: "Beginner to intermediate",
    weeks: 16,
    summary:
      "Build and launch real websites and web apps, from the first line of HTML to a deployed project.",
    modules: [
      {
        title: "Foundations",
        text: "HTML, CSS and modern JavaScript, plus Git and working like a professional team.",
      },
      { title: "Interfaces", text: "Responsive layouts, accessibility and component-based UIs with React." },
      { title: "Full-stack basics", text: "APIs, databases and authentication with Node.js and PostgreSQL." },
      {
        title: "Launch project",
        text: "Plan, build and deploy a portfolio project with code review from your mentor.",
      },
    ],
    tools: ["JavaScript", "React", "Next.js", "Node.js", "Git"],
    outcome: "A deployed portfolio project and the skills for a junior developer role.",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    level: "Some coding experience",
    weeks: 14,
    summary: "Ship a cross-platform app to real phones using one codebase for iOS and Android.",
    modules: [
      {
        title: "Mobile thinking",
        text: "How apps differ from websites: navigation, state and platform conventions.",
      },
      {
        title: "Building with Flutter",
        text: "Widgets, layouts, animation and responsive design for any screen.",
      },
      { title: "Data and services", text: "APIs, local storage, authentication and push notifications." },
      { title: "Store-ready app", text: "Testing, polish and preparing a release for the app stores." },
    ],
    tools: ["Dart", "Flutter", "Firebase", "REST APIs", "Figma"],
    outcome: "A working app on your own phone and a release checklist you can reuse.",
  },
  {
    id: "design",
    title: "UI/UX Design",
    level: "Beginner friendly",
    weeks: 12,
    summary: "Learn to research, design and prototype products that people find easy and enjoyable.",
    modules: [
      {
        title: "Design foundations",
        text: "Layout, colour, type and the principles behind clear interfaces.",
      },
      { title: "User research", text: "Interviews, journeys and turning findings into decisions." },
      {
        title: "Prototyping in Figma",
        text: "Wireframes, components, design systems and clickable prototypes.",
      },
      {
        title: "Case study",
        text: "Design a complete product and present it the way hiring managers expect.",
      },
    ],
    tools: ["Figma", "FigJam", "Prototyping", "Usability testing", "Design systems"],
    outcome: "A polished case study and portfolio ready for applications.",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    level: "Beginner friendly",
    weeks: 10,
    summary: "Plan and run campaigns across search, social and email, and learn to measure what works.",
    modules: [
      { title: "Strategy", text: "Audiences, positioning and building a funnel that fits the business." },
      { title: "Search and content", text: "SEO fundamentals, content planning and writing that ranks." },
      { title: "Paid and social", text: "Campaigns on Google and social platforms with a sensible budget." },
      { title: "Analytics", text: "GA4, reporting and turning numbers into the next decision." },
    ],
    tools: ["Google Ads", "GA4", "Search Console", "Mailchimp", "Meta Ads"],
    outcome: "A live campaign you ran yourself and a reporting template to reuse.",
  },
];

export const formatPoints = [
  { title: "Live and virtual", text: "Taught live online in small cohorts, so you can join from anywhere." },
  {
    title: "One-to-one mentoring",
    text: "A weekly personal session with your mentor for reviews and advice.",
  },
  { title: "Real projects", text: "You build work that goes in your portfolio, not toy exercises." },
  { title: "Career support", text: "Portfolio reviews, mock interviews and introductions to employers." },
];

export const outcomes = [
  { value: "4", label: "Learning tracks" },
  { value: "12", label: "Weeks, on average" },
  { value: "8", label: "Learners per mentor, at most" },
  { value: "100%", label: "Portfolio-ready projects" },
];

export const mentors = [
  {
    name: "Tunde Bakare",
    role: "Lead Engineer",
    track: "Web and mobile",
    image: "/placeholders/about/member-1.jpg",
    bio: "Twelve years building products for fintech and logistics teams.",
  },
  {
    name: "Ifeoma Okoye",
    role: "Head of Design",
    track: "UI/UX Design",
    image: "/placeholders/about/member-2.jpg",
    bio: "Leads product design and has mentored over fifty junior designers.",
  },
  {
    name: "Chidi Obi",
    role: "Cloud and Security",
    track: "Web development",
    image: "/placeholders/about/member-3.jpg",
    bio: "Specialises in secure, scalable systems and clear code reviews.",
  },
  {
    name: "Emeka Eze",
    role: "Growth Strategist",
    track: "Digital Marketing",
    image: "/placeholders/about/member-4.jpg",
    bio: "Runs search and paid campaigns for brands across West Africa.",
  },
];

export const cohorts = [
  {
    id: "jan",
    start: "11 January 2027",
    track: "Web Development",
    seats: 20,
    taken: 17,
    status: "Filling fast",
  },
  { id: "feb", start: "1 February 2027", track: "UI/UX Design", seats: 20, taken: 9, status: "Open" },
  { id: "mar", start: "1 March 2027", track: "Mobile App Development", seats: 16, taken: 4, status: "Open" },
  {
    id: "apr",
    start: "5 April 2027",
    track: "Digital Marketing",
    seats: 20,
    taken: 0,
    status: "Opening soon",
  },
];

export const stories = [
  {
    name: "Adaora N.",
    from: "Secondary school teacher",
    to: "Junior front-end developer",
    quote: "I had never written code. By the end I had a live project and the confidence to apply for jobs.",
    track: "Web Development",
  },
  {
    name: "Seyi A.",
    from: "Graphic designer",
    to: "Product designer",
    quote: "My mentor's reviews changed how I think. My case study got me three interviews.",
    track: "UI/UX Design",
  },
  {
    name: "Musa K.",
    from: "Sales executive",
    to: "Digital marketing lead",
    quote: "I now run our campaigns and can show the numbers. The mentoring made the difference.",
    track: "Digital Marketing",
  },
];

export const mentorshipFaqs = [
  {
    question: "Do I need experience to join?",
    answer:
      "No. Each track lists its level, and the beginner-friendly tracks start from zero. We help you choose in a short call.",
  },
  {
    question: "How much time does it take each week?",
    answer:
      "Plan for about eight to ten hours: two live sessions, one mentoring slot and practice time on your project.",
  },
  {
    question: "Is it online or in person?",
    answer:
      "Online and live, so you can join from anywhere. Sessions are recorded for anyone who misses one.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Fees depend on the track and are shared when you apply. We offer instalments, and organisations can enrol teams.",
  },
  {
    question: "Will I get a job at the end?",
    answer:
      "We cannot promise a job, and no honest programme can. You will finish with real projects, a portfolio, interview practice and introductions to employers.",
  },
  {
    question: "What if I fall behind?",
    answer:
      "Your mentor checks in weekly and adjusts the plan with you. Small cohorts mean no one is left behind.",
  },
];
