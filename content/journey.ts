export type JourneyStage = {
  n: string;
  key: string;
  heading: string;
  purpose: string;
  desc: string;
  bullets: string[];
};

/**
 * The four stages of the delivery lifecycle, shown as a fullscreen
 * scroll-pinned story (see ProcessJourney). Content per the brief.
 */
export const journey: JourneyStage[] = [
  {
    n: "01",
    key: "Discover",
    heading: "Discover",
    purpose: "Understand the business before writing a line of code.",
    desc: "We begin by understanding your business, goals, users, workflows and technical challenges. Every successful product starts with clarity.",
    bullets: [
      "Business Discovery",
      "Stakeholder Workshops",
      "Requirement Gathering",
      "Market Research",
      "User Journey Mapping",
      "Technical Feasibility",
    ],
  },
  {
    n: "02",
    key: "Architect",
    heading: "Architect",
    purpose: "Turn ideas into scalable software architecture.",
    desc: "We design the technical foundation, user experience, APIs, infrastructure and security before development begins.",
    bullets: [
      "System Architecture",
      "Database Design",
      "UI / UX Design",
      "API Planning",
      "Cloud Infrastructure",
      "Security Strategy",
    ],
  },
  {
    n: "03",
    key: "Build",
    heading: "Build",
    purpose: "Engineer production-ready software.",
    desc: "Senior engineers develop your solution using modern technologies, agile workflows, code reviews, automated testing and continuous delivery.",
    bullets: [
      "Frontend Development",
      "Backend Development",
      "Code Reviews",
      "Automated Testing",
      "CI / CD",
      "Quality Assurance",
    ],
  },
  {
    n: "04",
    key: "Scale",
    heading: "Scale",
    purpose: "Help the product grow after launch.",
    desc: "We monitor, optimise, secure and continuously improve your software so it performs reliably as your business grows.",
    bullets: [
      "Cloud Scaling",
      "Performance Monitoring",
      "Analytics",
      "Maintenance",
      "Security Updates",
      "AI Optimisation",
    ],
  },
];
