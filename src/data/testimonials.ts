export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  location: string;
};

/**
 * PLACEHOLDER CONTENT. These names, companies and quotes are invented to show the layout.
 * Replace every entry with real client testimonials (with permission) before launch.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Azia rebuilt our online store in six weeks. Checkout is faster, our customers can pay the way they prefer, and the team answered every question as if it were their own business.",
    name: "Chiamaka Okafor",
    role: "Founder",
    company: "Zuri Skincare",
    location: "Lagos, Nigeria",
  },
  {
    quote:
      "They mapped our dispatch process before writing a single line of code. The system fits how we actually work, and support has been quick every time we have called.",
    name: "Tunde Adebayo",
    role: "Operations Director",
    company: "Northgate Logistics",
    location: "Abuja, Nigeria",
  },
  {
    quote:
      "From the first workshop to launch day, communication was clear and honest. Our students now enrol and pay online without a single headache.",
    name: "Ngozi Eze",
    role: "Co-founder",
    company: "LearnBridge Academy",
    location: "Port Harcourt, Nigeria",
  },
  {
    quote:
      "We needed a platform that works on slow connections and entry-level phones. Azia understood that from day one and built exactly that.",
    name: "Ibrahim Musa",
    role: "Chief Executive",
    company: "Sahel Agro Hub",
    location: "Kano, Nigeria",
  },
  {
    quote:
      "Their design team gave our app a polish we could not find anywhere else. Customers notice it, and so do investors.",
    name: "Folake Balogun",
    role: "Head of Marketing",
    company: "Kora Fintech",
    location: "Lagos, Nigeria",
  },
];
