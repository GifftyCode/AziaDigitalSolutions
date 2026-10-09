/** Options for the quote form. Conditional questions appear when a service from that group is selected. */

export const businessTypes = [
  "Startup",
  "Small or medium business",
  "Large company or enterprise",
  "Non-profit or government",
  "School or training provider",
  "Individual",
];

export const budgets = [
  "Under $1,000",
  "$1,000 to $5,000",
  "$5,000 to $15,000",
  "$15,000 to $50,000",
  "Over $50,000",
  "I would rather discuss it",
];

export const timelines = [
  "As soon as possible",
  "Within one month",
  "One to three months",
  "Three to six months",
  "I am flexible",
];

export const conditionalQuestions: Record<string, { id: string; label: string; options: string[] }> = {
  "software-product-engineering": {
    id: "q_designs",
    label: "Do you already have designs or a written specification?",
    options: ["Yes, ready to share", "Partly", "No, we need help with that"],
  },
  "design-creative": {
    id: "q_design_need",
    label: "What would you like designed?",
    options: ["A new brand identity", "A website or app interface", "Marketing materials", "Not sure yet"],
  },
  "digital-marketing-growth": {
    id: "q_goal",
    label: "What is your main goal?",
    options: ["More enquiries", "More online sales", "Stronger brand awareness", "Not sure yet"],
  },
  "infrastructure-hosting": {
    id: "q_hosting",
    label: "Where is your site or app hosted today?",
    options: ["It is not live yet", "Shared hosting", "A cloud provider", "I am not sure"],
  },
  "consulting-enterprise": {
    id: "q_size",
    label: "How large is your organisation?",
    options: ["1 to 10 people", "11 to 50 people", "51 to 250 people", "More than 250 people"],
  },
  education: {
    id: "q_learner",
    label: "Who is the programme for?",
    options: ["Myself", "My team or company", "A school or institution"],
  },
};

export const consultationTopics = [
  "A new website or app",
  "Improving something that already exists",
  "Marketing and growth",
  "Hosting or cloud",
  "Consulting or automation",
  "Mentorship programme",
  "Something else",
];

export const timezones = [
  "Africa/Lagos",
  "Africa/Nairobi",
  "Africa/Johannesburg",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Singapore",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Australia/Sydney",
];
