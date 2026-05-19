export const site = {
  name: "Santhosh Ravi",
  role: "Lead Software Engineer",
  company: "ClearDemand",
  companyNote: "formerly BungeeTech",
  tagline:
    "I design and ship the backend systems that quietly hold B2B products together.",
  location: "The Nilgiris, Tamil Nadu, India",
  timezone: "IST (UTC+5:30)",
  email: "rsanthosh411998@gmail.com",
  phone: "+91 94423 57408",
  linkedin: "https://www.linkedin.com/in/santhosh-ravi-380565137",
  github: "https://github.com/santhoshravi98",
  resumeHref: "/santhosh-ravi-resume.pdf",
  mailtoHref:
    "mailto:rsanthosh411998@gmail.com?subject=Saw%20your%20portfolio&body=Hi%20Santhosh%2C%0A%0A",
} as const;

export const stats = [
  { value: "7+", label: "Years shipping production software" },
  { value: "4+", label: "Years scaling a B2B retail-pricing platform" },
  { value: "Lead", label: "Engineering role at ClearDemand" },
  { value: "Star", label: "Award winner at Xome (2020)" },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  bullets: string[];
};

export const roles: Role[] = [
  {
    company: "ClearDemand",
    title: "Lead Software Engineer",
    period: "Apr 2026 — Present",
    location: "Remote",
    bullets: [
      "Lead the design and delivery of scalable backend systems and data services that power core product capabilities for retail-pricing customers.",
      "Own architectural decisions across multiple modules, balancing technical excellence with rapid, reliable delivery.",
      "Mentor engineers on system design, code quality, and engineering best practices — raising the bar through structured reviews and pairing.",
      "Drive end-to-end ownership of high-impact initiatives, from requirements and design through deployment and post-release monitoring.",
    ],
  },
  {
    company: "ClearDemand · BungeeTech",
    title: "Software Development Engineer II",
    period: "Oct 2021 — Apr 2026",
    location: "Remote",
    bullets: [
      "Designed and built core backend services and data pipelines processing large volumes of product and pricing data for B2B retail customers.",
      "Improved system performance and reliability through targeted refactoring, query optimisation, and architectural improvements.",
      "Delivered major product features end-to-end, partnering with product, design, and QA across distributed time zones.",
      "Strengthened platform security and stability through proactive code reviews, observability tooling, and incident response.",
      "Recognised as a go-to engineer for complex problem-solving, debugging, and onboarding new team members.",
    ],
  },
  {
    company: "Xome",
    title: "Software Development Engineer I",
    period: "Jul 2019 — Oct 2021",
    location: "Chennai, India",
    bullets: [
      "Built and shipped the Help Centre feature using a data-driven approach — recognised with the Star Award for Best Performance.",
      "Developed full-stack web features across the platform using .NET, JavaScript, and SQL, with measurable improvements in user engagement.",
      "Collaborated with cross-functional teams to deliver customer-facing improvements that directly improved support and retention metrics.",
      "Served as the team's subject-matter expert on Google Analytics and Google Tag Manager implementation for product instrumentation.",
    ],
  },
  {
    company: "Xome",
    title: "Software Development Intern",
    period: "Jan 2019 — Jun 2019",
    location: "Chennai, India",
    bullets: [
      "Contributed to a production codebase under senior-engineer mentorship; converted to full-time on merit.",
    ],
  },
];

export type Project = {
  title: string;
  tag: string;
  body: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    title: "Retail Pricing Platform · ClearDemand / BungeeTech",
    tag: "B2B SaaS — 4+ years",
    body: "Core backend services and data pipelines that ingest, normalise, and reason over large volumes of product and pricing data for retail customers. Powers downstream pricing decisions and reporting for enterprise teams.",
    highlights: [
      "Owned data ingestion, transformation, and serving layers end-to-end",
      "Drove targeted query and pipeline refactors that improved latency and reliability",
      "Hardened security, observability, and incident response across the stack",
      "Currently leading architecture decisions and mentoring the engineering team",
    ],
  },
  {
    title: "Help Centre · Xome",
    tag: "Star Award · 2020",
    body: "Designed and shipped a data-driven Help Centre for a mortgage-tech consumer platform. Owned UX, backend, and the analytics instrumentation that made every customer interaction measurable and improvable.",
    highlights: [
      "End-to-end ownership: discovery, design, build, and launch",
      "Instrumented with Google Analytics and Google Tag Manager",
      "Drove measurable improvements in self-serve resolution and engagement",
      "Recognised with Xome's Star Award for proactive ownership and impact",
    ],
  },
  {
    title: "Engineering mentorship & architecture reviews",
    tag: "Ongoing",
    body: "A consistent thread across roles: raising the technical bar through code reviews, pair programming, design-doc reviews, and onboarding. The work that doesn't ship as a feature but compounds across a team for years.",
    highlights: [
      "Onboarded multiple engineers into complex backend systems",
      "Authored design documents and led architecture reviews for new features",
      "Established review rituals that caught regressions before production",
      "Cited as a go-to engineer for complex debugging and problem-solving",
    ],
  },
];

export const stack = {
  Languages: ["TypeScript", "JavaScript", "Python", "Node.js", "SQL", ".NET / C#"],
  "Frameworks & APIs": [
    "NestJS",
    "Express",
    "REST APIs",
    "Microservices",
    "Next.js",
  ],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "NoSQL stores"],
  "Cloud & DevOps": [
    "AWS",
    "Docker",
    "CI/CD pipelines",
    "Observability",
    "Vercel",
  ],
  Architecture: [
    "System Design",
    "Scalable Backends",
    "API Design",
    "Performance Optimisation",
  ],
  Leadership: [
    "Technical Mentorship",
    "Code Reviews",
    "Cross-functional Delivery",
    "Agile / Scrum",
  ],
};

export type Award = { title: string; org: string; year: string; body: string };
export const awards: Award[] = [
  {
    title: "Star Award — Best Performance",
    org: "Xome",
    year: "Oct 2020",
    body: "For proactive ownership and data-driven implementation of the Help Centre feature.",
  },
  {
    title: "IT 3C's Cheerleader Award",
    org: "Xome",
    year: "Q2 2021",
    body: "For technical and non-technical team-coordination contributions.",
  },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Science",
  school: "College of Engineering, Guindy (Anna University)",
  period: "2015 — 2019",
  location: "Chennai, India",
};
