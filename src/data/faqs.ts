export type Faq = { question: string; answer: string };

/** Home page FAQs. Edit freely: the accordion and the Google FAQ markup both read from here. */
export const homeFaqs: Faq[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on scope. A business website usually takes four to eight weeks, while a custom app or platform takes three to six months. After discovery we give you a clear timeline with milestones and keep you updated every week.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "Every project is different, so we quote after a short discovery call. You receive a fixed, itemised proposal with no surprise charges, and we can phase the work to fit your budget.",
  },
  {
    question: "Do you work with clients outside Nigeria?",
    answer:
      "Yes. We work with businesses in Nigeria and abroad. We schedule calls around your time zone, share progress openly and can invoice in major currencies.",
  },
  {
    question: "Can you connect my website or app to payment gateways?",
    answer:
      "Yes. We integrate local and international gateways such as Paystack, Flutterwave, Stripe and PayPal, with card, bank transfer and wallet options. Payments are handled securely, and card details never touch your own servers.",
  },
  {
    question: "What happens after my website or app goes live?",
    answer:
      "We stay with you. Our hosting and maintenance plans cover monitoring, security updates, backups and fast support, so your product stays quick, safe and up to date.",
  },
  {
    question: "Will I own the code and the designs?",
    answer:
      "Yes. Once the project is paid for, you own the code, designs and content created for you. We hand everything over with full documentation and access.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free consultation. We listen to your goals, ask the right questions and tell you honestly whether we can help and how we would go about it.",
  },
];
