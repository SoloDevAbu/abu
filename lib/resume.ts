export const profile = {
  name: "Abu Bakkar Siddique",
  role: "Full-Stack Developer",
  location: "Silchar, Assam, India",
  email: "abubakkar2502@gmail.com",
  resume: "/Abu_Bakkar_Siddique_Resume.pdf",
  links: {
    github: "https://github.com/SoloDevAbu",
    linkedin: "https://linkedin.com/in/abu-bakkar-siddique-546112205",
    x: "https://x.com/AbuBakkar2502",
  },
}

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Tayog",
    companyNote: "Social media platform for researchers",
    period: "Jun 2025 — Jul 2026",
    location: "Remote",
    points: [
      "Owned and shipped backend and full-stack features for a platform serving 5,000+ users — 30+ REST APIs and 20+ user-facing pages in Next.js, TypeScript, PostgreSQL and MongoDB.",
      "Re-architected the data layer from PostgreSQL-only to polyglot persistence, moving content-heavy reads to MongoDB; read latency dropped 27% and PostgreSQL load by roughly 65%.",
      "Built an event-driven notification system on Kafka, Redis Streams and MongoDB covering 17+ notification types, with async processing, batching and retries.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Kafka",
      "Redis",
    ],
  },
]

export const engineeringProjects = [
  {
    name: "LaunchNests",
    period: "2026 — Present",
    href: "https://www.launchnests.com",
    linkLabel: "Live",
    description:
      "Product-discovery platform I built and launched solo: founder submissions, product and category pages, a weekly leaderboard, auth, structured data and analytics. 30+ users and 40 product submissions since launch.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Better Auth", "GA4"],
  },
  {
    name: "RelayOS",
    period: "May 2026 — Present",
    href: "https://github.com/SoloDevAbu/RelayOS",
    linkLabel: "GitHub",
    description:
      "AI-native durable workflow engine that separates agent reasoning from deterministic execution — persistent state, retries, timeouts, recovery after crashes, and human-in-the-loop approval gates.",
    stack: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Vercel AI SDK",
    ],
  },
  {
    name: "Commerce Operations MCP",
    period: "Jul 2026",
    href: "https://github.com/SoloDevAbu/commerce-ops-mcp",
    linkLabel: "GitHub",
    description:
      "MCP server that lets AI agents investigate stuck orders by correlating payment, fulfilment, webhook and event data, with approval-gated mutations, row-level locking and audit logs.",
    stack: ["TypeScript", "Fastify", "MCP", "PostgreSQL", "Drizzle"],
  },
  {
    name: "HookRelay",
    period: "Jan — Mar 2026",
    href: "https://github.com/SoloDevAbu/HookRelay",
    linkLabel: "GitHub",
    description:
      "Multi-tenant webhook delivery with per-tenant queues, exponential backoff, circuit breakers and HMAC signing. Load-tested at 1,259 req/s with a 166 ms p95 and zero failures over 377,843 requests.",
    stack: [
      "Node.js",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
    ],
  },
]

export const openSource = {
  project: "Onlook",
  description: "Open-source visual editor for React apps",
  href: "https://github.com/onlook-dev/onlook",
  prs: [
    {
      number: 1793,
      title:
        "Added visible, hidden, scroll and auto overflow options to the style configuration API",
    },
    {
      number: 1776,
      title: "Fixed page duplication by generating unique page paths",
    },
    {
      number: 1639,
      title:
        "Fixed new elements defaulting to absolute positioning during canvas drag",
    },
  ],
}

export const skills = [
  {
    group: "Front-end",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5",
      "CSS3",
      "Responsive & accessible UI",
    ],
  },
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL"] },
  {
    group: "Back-end & APIs",
    items: [
      "Node.js",
      "Fastify",
      "Express",
      "REST",
      "MCP",
      "Kafka",
      "Redis",
      "BullMQ",
    ],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "MongoDB", "Prisma", "Drizzle ORM", "pgvector"],
  },
  {
    group: "AI systems",
    items: [
      "Vercel AI SDK",
      "LLM integrations",
      "Tool calling",
      "Workflow orchestration",
    ],
  },
  {
    group: "Infra & testing",
    items: [
      "AWS (EC2, S3, SES, SNS, SQS)",
      "Docker",
      "Linux",
      "CI/CD",
      "Git",
      "Vitest",
      "k6",
    ],
  },
]

export const education = [
  {
    school: "Assam University, Silchar",
    degree: "Bachelor of Electronics and Communication Engineering",
    period: "Nov 2022 — Jul 2026",
    location: "Silchar, Assam",
  },
]
