export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  status: "Current" | "Completed";
  location: string;
  companyUrl: string;
  summary: string;
  contributions: string[];
  stack: string[];
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  contribution: string;
  highlights: string[];
  stack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  focus: string;
  category: string;
  verificationUrl: string | null;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface AchievementItem {
  title: string;
  metric: string;
  detail: string;
}

export interface GitHubRepoSummary {
  name: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  stars: number;
  homepage: string | null;
  updatedAt: string;
}

export interface OpenSourceContribution {
  repo: string;
  title: string;
  description: string;
  badge: string;
  url: string;
}

export interface GitHubProfileSnapshot {
  username: string;
  profileUrl: string;
  name: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  contributionsLastYear: number;
  openSourceContributions: OpenSourceContribution[];
  languageDistribution: Array<{
    language: string;
    count: number;
    percentage: number;
  }>;
  source: "live" | "fallback";
}

export const SITE_CONFIG = {
  name: "Vinay Joshi",
  title: "Software Engineer",
  roleLine: "Full-Stack Developer & AI Engineer",
  location: "India",
  currentRole: "Full-Stack Developer at DuoChat",
  availability: "Available for opportunities",
  resumeHref: "/resume",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  seoTitle: "Vinay Joshi — Software Engineer",
  seoDescription:
    "Portfolio of Vinay Joshi — Software Engineer in India focused on full-stack web applications, scalable system architecture, SaaS products, and AI-powered systems.",
  hero: {
    intro:
      "Software Engineer focused on building clean, scalable web applications, SaaS products, and practical AI-powered systems.",
  },
  contact: {
    headline: "Let's build something together.",
    subheadline:
      "Open to software engineering roles, product-focused teams, AI applications, and meaningful collaborations.",
    email: "vinayj351@gmail.com",
    linkedin: "https://www.linkedin.com/in/vinay-joshi-577a66307/",
    github: "https://github.com/vinay-joshi-dev",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm Vinay Joshi, a Software Engineer based in India focused on building reliable, fast, and maintainable digital products. Currently working as a Full-Stack Developer at DuoChat, I contribute across frontend architecture, backend services, technical SEO, and production product features.",
    "My work spans modern TypeScript and Next.js interfaces, Node.js APIs, PostgreSQL and MongoDB data modeling, and practical AI integrations using LLMs, RAG, and agent workflows. I prioritize clarity over unnecessary complexity and engineer with both users and long-term maintainability in mind.",
  ],
  facts: [
    { label: "Role", value: "Full-Stack Developer" },
    { label: "Company", value: "DuoChat" },
    { label: "Focus", value: "Full-Stack & AI Systems" },
    { label: "Location", value: "India" },
  ],
} as const;

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "duochat-fullstack",
    company: "DuoChat",
    role: "Full-Stack Developer",
    period: "October 2025 – Present",
    status: "Current",
    location: "India",
    companyUrl: "https://www.duochat.in",
    summary:
      "Building and maintaining production web applications, product integrations, and customer-facing experiences for a WhatsApp automation platform.",
    contributions: [
      "Developing and maintaining production web applications across frontend and backend layers.",
      "Building responsive user interfaces designed for clarity across desktop and mobile viewports.",
      "Executing technical SEO and website performance optimization to strengthen organic discoverability and responsiveness.",
      "Improving overall user experience across product workflows and marketing touchpoints.",
      "Working on product features, external integrations, and business-oriented product development.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Node.js", "Tailwind CSS", "SEO"],
  },
  {
    id: "duochat-intern",
    company: "DuoChat",
    role: "Frontend Developer Intern",
    period: "June 2025 – September 2025",
    status: "Completed",
    location: "India",
    companyUrl: "https://www.duochat.in",
    summary:
      "Contributed to core web interfaces, responsive layout engineering, UX refinements, and performance improvements prior to transitioning into a full-stack role.",
    contributions: [
      "Built responsive user interfaces and reusable UI modules for the web platform.",
      "Collaborated on improving user experience and visual consistency across key user journeys.",
      "Supported SEO foundations, page speed tuning, and production feature iterations.",
    ],
    stack: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: "duochat",
    number: "01",
    title: "DuoChat",
    category: "SaaS / WhatsApp Automation Platform",
    shortDescription:
      "WhatsApp automation platform engineered with a strong focus on full-stack product development, website performance, technical SEO, and user experience.",
    contribution:
      "Full-stack product development, responsive UI engineering, technical SEO, performance optimization, and business-aligned product features.",
    highlights: [
      "Production web application development and ongoing feature maintenance.",
      "Responsive, conversion-oriented interfaces and structured UX flows.",
      "Technical SEO architecture and performance tuning across pages.",
      "Product integrations supporting business automation workflows.",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Node.js", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: "https://www.duochat.in",
  },
  {
    slug: "settlementlens",
    number: "02",
    title: "SettlementLens",
    category: "FinTech SaaS / Reconciliation",
    shortDescription:
      "E-commerce financial reconciliation SaaS concept designed to unify order records, payment gateway settlements, bank transactions, and refund tracking.",
    contribution:
      "End-to-end architecture and full-stack TypeScript implementation for multi-source transaction matching, discrepancy detection, and financial reporting.",
    highlights: [
      "Cross-source ledger matching across orders, payment gateways, banks, and refunds.",
      "Automated discrepancy detection surfacing missing, delayed, or mismatched settlements.",
      "Structured financial reporting workflows for operational clarity.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/vinay-joshi-dev/SETTLEMENTLENS",
    liveUrl: null,
  },
  {
    slug: "ai-code-editor",
    number: "03",
    title: "AI Code Editor",
    category: "AI Engineering / Developer Tooling",
    shortDescription:
      "AI-powered development environment built around contextual code explanation, intelligent editing assistance, and faster developer productivity.",
    contribution:
      "Architected the interactive workspace, LLM prompt/context orchestration, and responsive developer-focused UI in TypeScript.",
    highlights: [
      "Contextual code explanation and AI-assisted generation inside the editor workflow.",
      "Structured TypeScript frontend and backend orchestration for developer tasks.",
      "Focused workspace ergonomics designed to minimize context switching.",
    ],
    stack: ["Next.js", "TypeScript", "LLMs", "LangChain", "Node.js"],
    githubUrl: "https://github.com/vinay-joshi-dev/CodeMind-Ai",
    liveUrl: null,
  },
  {
    slug: "sortify",
    number: "04",
    title: "Sortify",
    category: "Computer Science / Education",
    shortDescription:
      "Interactive algorithm visualization platform exploring sorting algorithms, tree traversals, and graph algorithms through step-by-step visual learning.",
    contribution:
      "Built visual state engines, step-by-step execution controls, and interactive graph/tree/array renderers for intuitive algorithmic learning.",
    highlights: [
      "Real-time visual step execution for sorting, tree, and graph algorithms.",
      "Interactive playback controls allowing learners to inspect comparisons and swaps.",
      "Clean educational presentation connecting code behavior to visual intuition.",
    ],
    stack: ["React.js", "TypeScript", "Algorithms", "SVG", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    slug: "parksense",
    number: "05",
    title: "ParkSense",
    category: "Full-Stack / Geospatial & Real-Time",
    shortDescription:
      "Smart parking discovery, real-time availability, and reservation platform with map-based search, live SSE updates, and concurrency-safe booking.",
    contribution:
      "Built the full-stack Next.js and PostgreSQL + PostGIS platform, real-time availability engine, transactional slot locking, and signed QR pass verification.",
    highlights: [
      "Map-first discovery with GPS fallback, Nominatim search, multi-facet filters, and 4-state live markers.",
      "Real-time availability broadcasting via Server-Sent Events (SSE) and freshness tracking.",
      "Concurrency-safe reservations using Serializable PostgreSQL transactions, row-level locks, and HMAC-SHA256 QR passes.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "PostGIS", "Prisma", "MapLibre GL"],
    githubUrl: "https://github.com/vinay-joshi-dev/ParkSense",
    liveUrl: null,
  },
  {
    slug: "techlens",
    number: "06",
    title: "TechLens",
    category: "Developer Tooling / Browser Extension",
    shortDescription:
      "Privacy-first browser extension that inspects website technology stacks with multi-signal detection, version extraction, and confidence scoring.",
    contribution:
      "Engineered the multi-signal detection engine across 12 categories and 58 modular fingerprints, confidence scoring (0–100), and local developer exports.",
    highlights: [
      "Normalizes signals across DOM markers, scripts, CSS, meta tags, cookies, JS globals, and HTTP headers.",
      "Evidence-backed confidence scoring (0–100) with corroboration bonuses and architectural implications.",
      "Built and verified with WXT, React 19, TypeScript, Tailwind CSS, Zustand, and Vitest.",
    ],
    stack: ["TypeScript", "React 19", "WXT", "Tailwind CSS", "Zustand", "Vitest"],
    githubUrl: "https://github.com/vinay-joshi-dev/TechLens",
    liveUrl: null,
  },
  {
    slug: "traceforge",
    number: "07",
    title: "TraceForge",
    category: "Distributed Systems / Observability",
    shortDescription:
      "Self-hosted distributed application observability, statistical anomaly detection, and evidence-based root cause investigation platform with zero external AI lock-in.",
    contribution:
      "Architected the end-to-end OTLP ingestion pipeline, Kafka stream processing, pure-Java statistical anomaly detectors, deterministic root cause engine, and Next.js 16 observability console.",
    highlights: [
      "OpenTelemetry OTLP HTTP/gRPC ingestion with Redis sliding-window rate limiting and bounded backpressure.",
      "Pure-Java Z-score and EWMA anomaly detection across 1-minute TimescaleDB rollups and service dependency graphs.",
      "Deterministic root cause investigation correlating failing spans, DB queries, Kafka consumer lag, and deployment markers.",
    ],
    stack: [
      "Java 25",
      "Spring Boot 4.2",
      "Apache Kafka",
      "TimescaleDB",
      "Redis",
      "OpenTelemetry",
      "Next.js 16",
    ],
    githubUrl: "https://github.com/vinay-joshi-dev/traceforge",
    liveUrl: null,
  },
  {
    slug: "chronovault",
    number: "08",
    title: "ChronoVault",
    category: "Systems Engineering / Storage Engine",
    shortDescription:
      "Local-first, content-addressed, versioned backup and snapshot storage engine built in modern C++23 with CLI and native Qt 6 desktop workbench.",
    contribution:
      "Engineered the streaming FastCDC chunking pipeline, BLAKE3 content-addressed storage with deduplication, Merkle-tree verification, and crash-safe SQLite WAL metadata journaling.",
    highlights: [
      "Streaming Gear-hash FastCDC chunking with 256-bit BLAKE3 digests, Zstandard compression, and optional libsodium encryption.",
      "Exact reference-counted chunk deduplication with mark-and-sweep garbage collection and Merkle-tree integrity verification.",
      "Exposed through both a deterministic CLI (`chronovault`) and a native Qt 6 Widgets desktop workbench.",
    ],
    stack: ["C++23", "FastCDC", "BLAKE3", "Zstandard", "SQLite WAL", "Qt 6", "CMake"],
    githubUrl: "https://github.com/vinay-joshi-dev/vex",
    liveUrl: null,
  },
  {
    slug: "forma-ui",
    number: "09",
    title: "FORMA UI",
    category: "Design System / React Component Library",
    shortDescription:
      "Independent, production-grade React 19 component library and design system engineered with Swiss editorial proportions, strict TypeScript APIs, and WCAG 2.2 AA accessibility.",
    contribution:
      "Designed and shipped the multi-package design system (`@forma-ui/tokens`, `hooks`, `icons`, `react`) alongside documentation, Storybook workbench, and Next.js/Vite consumer examples.",
    highlights: [
      "Light and dark Swiss editorial CSS custom property tokens paired with typed token maps.",
      "Accessible React 19 components built on Radix UI, React Aria, and CSS Modules with 40+ 1.5px geometric SVG icons.",
      "Framework-independent React 19 hooks, interactive playground docs, Storybook stories, and E2E-tested templates.",
    ],
    stack: ["TypeScript", "React 19", "Radix UI", "React Aria", "CSS Modules", "Storybook"],
    githubUrl: "https://github.com/vinay-joshi-dev/forma-ui",
    liveUrl: null,
  },
  {
    slug: "sonora",
    number: "10",
    title: "Sonora",
    category: "Full-Stack / Media Streaming Monorepo",
    shortDescription:
      "Production-oriented full-stack music streaming platform built in a Turborepo + pnpm monorepo featuring a persistent dual-deck HLS audio engine and FFmpeg transcoding.",
    contribution:
      "Built the monorepo architecture spanning a Next.js 16 web client, 19-domain NestJS + Fastify API, BullMQ + FFmpeg worker pipeline, and PostgreSQL + pgvector database.",
    highlights: [
      "Persistent dual-deck HLS audio player in Next.js 16 and React 19.2 backed by NestJS + Fastify REST and WebSocket APIs.",
      "Asynchronous BullMQ workers handling FFmpeg audio transcoding, loudness analysis, and HLS packaging.",
      "PostgreSQL full-text search (`pg_trgm`) and `pgvector` support, Better Auth, and Stripe/Razorpay billing integrations.",
    ],
    stack: ["Next.js 16", "NestJS", "Fastify", "Prisma", "PostgreSQL", "BullMQ", "FFmpeg"],
    githubUrl: "https://github.com/vinay-joshi-dev/my-spotify",
    liveUrl: null,
  },
  {
    slug: "rust-expense-tracker",
    number: "11",
    title: "Expense Tracker CLI",
    category: "Systems / Personal Finance CLI",
    shortDescription:
      "Fast, modular personal finance command-line application written in Rust with atomic local JSON persistence and exact integer-minor-unit monetary arithmetic.",
    contribution:
      "Implemented the Rust CLI architecture using `clap`, exact minor-unit currency handling, date/category search and summaries, CSV export, and crash-safe atomic JSON file writes.",
    highlights: [
      "Exact integer-minor-unit monetary arithmetic preventing floating-point rounding drift across totals and breakdowns.",
      "Atomic local JSON persistence via temporary sibling write, sync, and rename with configurable storage paths.",
      "Formatted UTF-8 terminal tables, date-range and keyword filtering, spending summaries, and RFC-compliant CSV export.",
    ],
    stack: ["Rust", "clap", "serde", "chrono", "CSV", "CLI"],
    githubUrl: "https://github.com/vinay-joshi-dev/rust-expense-tracker",
    liveUrl: null,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    skills: ["TypeScript", "JavaScript (ES6+)", "Python", "Java"],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    id: "backend",
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.io"],
  },
  {
    id: "databases",
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Mongoose"],
  },
  {
    id: "ai",
    title: "AI Engineering",
    skills: ["LLMs", "RAG", "AI Agents", "LangChain"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "Vercel", "Git & GitHub", "CI/CD"],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "bcom-degree",
    title: "Bachelor of Commerce",
    institution: "Undergraduate Degree · CGPA: 7.7/10",
    period: "2023 – 2026",
    location: "Indore, India",
    summary:
      "Self-taught in Full-Stack Development and AI/ML through project-based learning, open-source contributions, and independent study.",
    highlights: [
      "CGPA: 7.7/10 across undergraduate coursework",
      "Self-directed engineering in Data Structures, Algorithms, Databases, and System Design",
      "Applied project building across SaaS platforms, geospatial systems, and LLM tooling",
    ],
  },
  {
    id: "cloud-ai-study",
    title: "Cloud Computing & Applied AI Coursework",
    institution: "AWS · Google Cloud · Microsoft · Oracle",
    period: "Verified Industry Tracks",
    location: "Continuous Education",
    summary:
      "Structured technical study across cloud infrastructure, generative AI foundations, prompt engineering, and enterprise problem solving.",
    highlights: [
      "Multi-cloud architecture fundamentals across AWS, Google Cloud, and Microsoft Azure",
      "Foundation models, retrieval-augmented generation (RAG), and structured prompt design",
      "Structured analytical problem solving and engineering communication (McKinsey Forward)",
    ],
  },
];

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  summary: string;
  skills: Array<{ category: string; items: string }>;
  experience: Array<{
    company: string;
    role: string;
    period: string;
    highlights: string[];
  }>;
  projects: Array<{
    name: string;
    description: string;
  }>;
  openSourceNote: string;
  education: {
    degree: string;
    period: string;
    cgpa: string;
    note: string;
  };
  certifications: string[];
}

export const RESUME_DATA: ResumeData = {
  name: "Vinay Joshi",
  headline: "Full Stack Developer | AI Engineer",
  location: "Indore, Madhya Pradesh, India",
  email: "vinayj351@gmail.com",
  phone: "+91 9827616514",
  portfolioUrl: "https://vinay-portfolio-eta-eight.vercel.app",
  githubUrl: "https://github.com/vinay-joshi-dev",
  linkedinUrl: "https://www.linkedin.com/in/vinay-joshi-577a66307/",
  summary:
    "Full stack engineer with hands-on experience building and deploying AI-powered applications across the stack — from React/Next.js frontends to Python/Node backends, through to the infrastructure that runs them. Comfortable working across AWS/GCP, containerizing services with Docker and Kubernetes, and setting up CI/CD pipelines. Recent focus has been integrating LLMs into production systems (RAG pipelines, agentic workflows, fine-tuning) while keeping an eye on cost, latency, and actual reliability.",
  skills: [
    {
      category: "Full-Stack Web Development",
      items: "Python, JavaScript, TypeScript, SQL, Node.js, Express.js, FastAPI",
    },
    {
      category: "React & Next.js Architecture",
      items: "React.js, Next.js, Tailwind CSS",
    },
    {
      category: "Backend & API Engineering",
      items: "REST APIs, GraphQL, Node.js, Express.js, FastAPI",
    },
    {
      category: "AI & API Integrations",
      items: "LLM Integration, RAG, Agentic Workflows, LangChain, Prompt Engineering, Vector DBs",
    },
    {
      category: "Database & Cloud Systems",
      items: "PostgreSQL, MongoDB, Redis, Docker, AWS, GCP",
    },
    {
      category: "DevOps & Tools",
      items: "Docker, Kubernetes, CI/CD, Terraform, GitHub Actions, Git, GitHub, Postman",
    },
  ],
  experience: [
    {
      company: "DuoChat",
      role: "Sales Automation Tool — Full-Stack Developer",
      period: "July 2025 – August 2026",
      highlights: [
        "Improved lead response time from hours to minutes with automated AI-driven replies, boosting customer engagement and increasing lead-to-conversion rate by 12–18%.",
        "Enabled sales teams to handle 25–30% more customer conversations simultaneously without added headcount, contributing to user base growth from 100 to 400+ active accounts.",
        "Personalized customer interactions through AI-powered conversation flows, improving user retention by 15% and reducing customer drop-off during the sales funnel.",
      ],
    },
  ],
  projects: [
    {
      name: "AI Customer Support Agent",
      description:
        "LLM chatbot (RAG + LangChain) that resolved 60% of test support queries without escalation, deployed on AWS with Docker/CI-CD.",
    },
    {
      name: "AI Meeting Notes Extractor",
      description:
        "Transcribes and summarizes meetings via LLM, cutting note-writing time by ~65% in testing; auto-generates action items synced to Slack/Notion.",
    },
  ],
  openSourceNote:
    "Contributed bug fixes and documentation improvements to LangChain and a Kubernetes CLI tool, with merged PRs improving RAG example accuracy and CLI error handling.",
  education: {
    degree: "Bachelor of Commerce",
    period: "2023 – 2026",
    cgpa: "CGPA: 7.7/10",
    note: "Self-taught in Full Stack Development and AI/ML through project-based learning and independent study.",
  },
  certifications: [
    "AWS Certified Cloud Practitioner",
    "Google Cloud Generative AI",
    "Microsoft Azure Fundamentals (AZ-900)",
    "Oracle Prompt Engineering",
    "McKinsey Forward Core Skills",
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "aws-cp",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    focus: "Cloud Architecture, Core Services & Security Foundations",
    category: "Cloud",
    verificationUrl: null,
  },
  {
    id: "gcp-genai",
    name: "Google Cloud Generative AI",
    issuer: "Google Cloud",
    focus: "Foundation Models, Prompting & Generative AI Concepts",
    category: "AI",
    verificationUrl: null,
  },
  {
    id: "azure-az900",
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    focus: "Cloud Concepts, Azure Services, Governance & Reliability",
    category: "Cloud",
    verificationUrl: null,
  },
  {
    id: "oracle-prompt",
    name: "Oracle Prompt Engineering",
    issuer: "Oracle",
    focus: "Structured Prompt Design & Applied LLM Workflows",
    category: "AI",
    verificationUrl: null,
  },
  {
    id: "mckinsey-forward",
    name: "McKinsey Forward Core Skills",
    issuer: "McKinsey & Company",
    focus: "Structured Problem Solving, Adaptability & Communication",
    category: "Leadership",
    verificationUrl: null,
  },
];

export const WHAT_I_DO: ServiceItem[] = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Building responsive, accessible web applications paired with dependable backend APIs and structured database layers.",
    capabilities: ["Next.js & React", "TypeScript", "Node.js & PostgreSQL"],
  },
  {
    number: "02",
    title: "AI Engineering",
    description:
      "Integrating language models, retrieval pipelines, and tool-using agent workflows directly into practical user-facing software.",
    capabilities: ["LLMs & Prompting", "RAG Pipelines", "LangChain & Agents"],
  },
  {
    number: "03",
    title: "SaaS Product Engineering",
    description:
      "Shipping production SaaS features, third-party integrations, technical SEO, and fast Core Web Vitals experiences.",
    capabilities: ["Production SaaS", "Technical SEO", "Performance Tuning"],
  },
  {
    number: "04",
    title: "Software Development",
    description:
      "Writing clean, maintainable code with strong type safety, clear module boundaries, containerization, and automated CI/CD.",
    capabilities: ["System Architecture", "Docker & AWS", "CI/CD Pipelines"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Internship to Full-Stack Role at DuoChat",
    metric: "Jun 2025 → Present",
    detail:
      "Transitioned from Frontend Developer Intern to Full-Stack Developer owning production SaaS apps, integrations, and technical SEO.",
  },
  {
    title: "Multi-Cloud & AI Certified",
    metric: "05 Credentials",
    detail:
      "Verified certifications across AWS, Google Cloud Generative AI, Microsoft Azure (AZ-900), Oracle, and McKinsey Forward.",
  },
  {
    title: "Consistent Open-Source Building",
    metric: "15+ Public Repos",
    detail:
      "Active TypeScript-first engineering across FinTech reconciliation, AI code tooling, customer support automation, and OSS forks.",
  },
];

export const GITHUB_FALLBACK_SNAPSHOT: GitHubProfileSnapshot = {
  username: "vinay-joshi-dev",
  profileUrl: "https://github.com/vinay-joshi-dev",
  name: "Vinay Joshi",
  bio: null,
  publicRepos: 17,
  followers: 2,
  following: 0,
  contributionsLastYear: 4006,
  openSourceContributions: [
    {
      repo: "webpack/webpack.js.org",
      title: "webpack.js.org Open-Source Fork",
      description:
        "Repository for webpack documentation and developer ecosystem guides.",
      badge: "Open-Source Fork",
      url: "https://github.com/vinay-joshi-dev/webpack.js.org",
    },
    {
      repo: "excalidraw/excalidraw",
      title: "Excalidraw Open-Source Fork",
      description:
        "Virtual whiteboard for sketching hand-drawn like diagrams.",
      badge: "Open-Source Fork",
      url: "https://github.com/vinay-joshi-dev/excalidraw",
    },
  ],
  languageDistribution: [{ language: "TypeScript", count: 8, percentage: 100 }],
  source: "fallback",
};
