import type { Faq } from "@/data/faqs";

/** Response targets mirror the Hosting and SLA Terms (legal.ts). Keep the two in step. */
export const priorities = [
  { id: "critical", label: "Critical", target: "Within 1 hour", text: "Your site or app is down, or you suspect a security incident." },
  { id: "high", label: "High", target: "Within 4 business hours", text: "A major feature is broken or a key process is blocked." },
  { id: "normal", label: "Normal", target: "Within 1 business day", text: "Something is not working as expected, or you have a question." },
  { id: "low", label: "Low", target: "Within 2 business days", text: "A small change, an update request or a general enquiry." },
] as const;

export const supportFaqs: Faq[] = [
  {
    question: "Who can use this page?",
    answer: "Any client with a live product, a hosting plan or a support agreement with Azia. If you are not a client yet, the contact page is the best place to start.",
  },
  {
    question: "What counts as a critical issue?",
    answer: "Your website or app is unavailable, payments are failing, or you think your data or accounts have been compromised. For critical issues, call or message us on WhatsApp as well as sending the form.",
  },
  {
    question: "What are your support hours?",
    answer: "Monday to Friday, 9am to 6pm West Africa Time. Managed plans have round-the-clock monitoring and a one hour response to critical issues at any time.",
  },
  {
    question: "Is a change request part of support?",
    answer: "Small changes can be covered by your plan or your retainer hours. Larger work is scoped and quoted first, so there are no surprise bills.",
  },
  {
    question: "How will I know you received my request?",
    answer: "You get a reference number on screen and a confirmation email straight away. We reply to the same address.",
  },
];
