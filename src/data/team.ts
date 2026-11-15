export type PersonSocial = { label: "LinkedIn" | "X" | "Instagram"; href: string };

export const founder = {
  name: "Uloka Ngozi",
  role: "Founder | CEO",
  image: {
    src: "/team/founder.webp",
    alt: "Uloka Ngozi, founder of Azia Digital Solutions, seated and looking to the side",
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gifftybabe/" },
    { label: "X", href: "https://x.com/Gifftybabe" },
    { label: "Instagram", href: "https://www.instagram.com/gifftybabe/" },
  ] satisfies PersonSocial[],
  // TODO(client): the founder to review and edit these words before launch.
  paragraphs: [
    "I started Azia because too many good businesses were being let down by technology that looked impressive in a pitch and failed in daily use. I wanted to build a company that treats every project as if it were our own, and that tells clients the truth even when it is not the easy answer.",
    "Today our team designs, builds and runs digital products for ambitious businesses in Nigeria and abroad. We stay close to every client, we explain things in plain language, and we measure our work by the results you can see in your own business.",
    "If you are planning something new, or fixing something that is not working, I would love to hear about it.",
  ],
};

export type TeamTone = "indigo" | "ember" | "navy" | "plum";

export const teamMembers: {
  name: string;
  role: string;
  image: string;
  tone: TeamTone;
}[] = [
  {
    name: "Ezeozue David",
    role: "Lead Engineer",
    image: "/team/david.webp",
    tone: "indigo",
  },
  {
    name: "Christianah Osedi",
    role: "Head of Design",
    image: "/team/christianah.webp",
    tone: "ember",
  },
  {
    name: "Amarachi Obiegwu",
    role: "Software Engineer",
    image: "/team/amarachi.webp",
    tone: "navy",
  },
  {
    name: "Samson Olu Omonoji",
    role: "Growth Strategist",
    image: "/team/samson.webp",
    tone: "plum",
  },
];
