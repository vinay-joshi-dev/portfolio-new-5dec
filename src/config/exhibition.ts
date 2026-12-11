export interface ExhibitionRoom {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  surface: "ivory" | "ink" | "paper" | "cobalt";
}

export interface WorkItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  yearLabel: string;
  summary: string;
  editorialNotes: string[];
  focusAreas: string[];
  stack: string[];
  accentColor: string;
  artworkVariant: "duochat" | "ai-support" | "wapplyzer" | "experimental";
  visualCaption: string;
  liveUrl: string | null;
  sourceUrl: string | null;
}

export interface TechElement {
  symbol: string;
  atomicNumber: string;
  name: string;
  category: "frontend" | "backend" | "ai" | "infrastructure";
  categoryLabel: string;
  role: string;
  span: string;
}

export interface TimelinePhase {
  marker: string;
  phaseLabel: string;
  title: string;
  discipline: string;
  narrative: string;
  artifacts: string[];
  align: "left" | "right";
}

export interface ContactLinksConfig {
  email: string | null;
  linkedin: string | null;
  github: string | null;
}

export const EXHIBITION_CONFIG = {
  artistName: "VINAY JOSHI",
  profession: "Software Engineer & Creative Developer",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title:
    "Vinay Joshi — Software Engineer & Creative Developer | Experimental Portfolio",
  description:
    "Experimental digital portfolio of Vinay Joshi — Software Engineer, Creative Developer, and Digital Problem Solver working across frontend, backend, interactive experiences, and AI systems.",
  hero: {
    headline: "I TURN IMPOSSIBLE IDEAS INTO INTERACTIVE REALITIES.",
    subtitle: "Software Engineer / Creative Developer / Digital Problem Solver",
    availability: "OPEN TO FULL-STACK & AI PROJECTS",
    annotations: [
      "FIG 01 // SPATIAL GEOMETRY",
      "SWISS GRID + BRUTALIST TYPE",
      "FRONTEND · SYSTEMS · AI",
      "SCROLL TO ENTER EXHIBITION",
    ],
  },
  about: {
    headline: "ENGINEERING MEETS\nIMAGINATION.",
    lead: "I am Vinay Joshi, a software engineer interested in building meaningful digital products, exploring emerging technologies, and solving real-world problems through software.",
    secondary:
      "I work across frontend engineering, backend development, interactive experiences, and AI-powered applications.",
    marginalia: [
      "Form follows curiosity",
      "Code as tactile material",
      "Clarity inside complexity",
    ],
  },
  /**
   * Populate verified contact URLs and email here when available.
   * Kept null by default so unverified links are never fabricated.
   */
  contact: {
    email: "vinayj351@gmail.com",
    linkedin: "https://www.linkedin.com/in/vinay-joshi-577a66307/",
    github: "https://github.com/vinay-joshi-dev",
  } satisfies ContactLinksConfig,
};

export const EXHIBITION_ROOMS: ExhibitionRoom[] = [
  {
    number: "01",
    id: "room-01",
    title: "Entrance",
    subtitle: "First Impression & Spatial Monolith",
    surface: "ivory",
  },
  {
    number: "02",
    id: "room-02",
    title: "About",
    subtitle: "Engineering Meets Imagination",
    surface: "paper",
  },
  {
    number: "03",
    id: "room-03",
    title: "Selected Work",
    subtitle: "Digital Exhibition Plates 01—04",
    surface: "ivory",
  },
  {
    number: "04",
    id: "room-04",
    title: "Beyond the Interface",
    subtitle: "Interactive Generative & 3D Lab",
    surface: "ink",
  },
  {
    number: "05",
    id: "room-05",
    title: "Technical Expertise",
    subtitle: "Experimental Periodic Table",
    surface: "ivory",
  },
  {
    number: "06",
    id: "room-06",
    title: "Experience",
    subtitle: "Editorial Journey & Craft",
    surface: "paper",
  },
  {
    number: "07",
    id: "room-07",
    title: "Closing",
    subtitle: "Contact Dispatch",
    surface: "ink",
  },
];

export const WORKS_ARCHIVE: WorkItem[] = [
  {
    slug: "duochat",
    number: "01",
    title: "DUOCHAT",
    subtitle: "WhatsApp Automation Platform",
    category: "Full-Stack / Marketing / Performance",
    yearLabel: "EXHIBIT 01",
    summary:
      "A WhatsApp automation platform built with a sharp focus on full-stack development, marketing website craft, technical SEO, speed, and user experience.",
    editorialNotes: [
      "Engineered responsive product interfaces and conversion-focused web pages with Swiss typographic discipline.",
      "Built semantic document architecture, metadata pipelines, and search-engine optimization foundations.",
      "Tuned rendering flow, interaction responsiveness, and UX clarity across desktop and mobile viewports.",
    ],
    focusAreas: [
      "Full-stack development",
      "Marketing website",
      "Technical SEO",
      "Performance & UX",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    accentColor: "#FF5429",
    artworkVariant: "duochat",
    visualCaption: "ORIGINAL EXHIBITION PLATE // SIGNAL & DIALOGUE STUDY",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    slug: "ai-support-system",
    number: "02",
    title: "AI SUPPORT SYSTEM",
    subtitle: "AI-Powered Customer Support Application",
    category: "Full-Stack / Real-Time / AI Systems",
    yearLabel: "EXHIBIT 02",
    summary:
      "An AI-powered customer support application combining Node.js, TypeScript, MongoDB, LLM integrations, and real-time communication pipelines.",
    editorialNotes: [
      "Architected typed backend services in Node.js and TypeScript backed by MongoDB document persistence.",
      "Integrated real-time bidirectional communication channels for live customer-agent conversation state.",
      "Connected LLM integrations to assist support workflows with structured context handling.",
    ],
    focusAreas: [
      "Node.js & TypeScript backend",
      "MongoDB data architecture",
      "LLM integrations",
      "Real-time communication",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "LLM APIs",
      "LangChain.js",
    ],
    accentColor: "#2744D6",
    artworkVariant: "ai-support",
    visualCaption: "ORIGINAL EXHIBITION PLATE // CONVERSATIONAL TOPOLOGY",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    slug: "wapplyzer",
    number: "03",
    title: "WAPPLYZER",
    subtitle: "Website Technology Detection Extension",
    category: "Chrome Extension / Developer Tooling",
    yearLabel: "EXHIBIT 03",
    summary:
      "A browser extension for website technology detection and analysis, exploring Chrome Extensions, web architecture inspection, and developer tooling.",
    editorialNotes: [
      "Inspects web page signatures, scripts, headers, and DOM patterns to surface underlying site architecture.",
      "Designed compact, zero-clutter developer tooling inside Chrome Extension execution boundaries.",
      "Structured modular detection rules for fast client-side analysis without sluggish browser overhead.",
    ],
    focusAreas: [
      "Chrome Extensions",
      "Web architecture analysis",
      "Developer tooling",
      "Signature detection",
    ],
    stack: ["JavaScript", "TypeScript", "Chrome Extensions", "REST APIs"],
    accentColor: "#171717",
    artworkVariant: "wapplyzer",
    visualCaption: "ORIGINAL EXHIBITION PLATE // ANATOMY OF A WEB STACK",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    slug: "experimental-projects",
    number: "04",
    title: "EXPERIMENTAL PROJECTS",
    subtitle: "Tools, Prototypes & Unusual Experiments",
    category: "Creative Coding / Prototypes / Applied AI",
    yearLabel: "EXHIBIT 04",
    summary:
      "An ongoing collection of smaller tools, prototypes, and unusual experiments testing unconventional interfaces, generative motion, and AI workflows.",
    editorialNotes: [
      "Rapid technical sketches exploring kinetic typography, Canvas particle systems, and spatial Three.js studies.",
      "Focused single-purpose utilities built to eliminate friction and test new architectural ideas.",
      "Living digital sketchbook bridging design intuition with practical engineering.",
    ],
    focusAreas: [
      "Creative prototypes",
      "Generative visuals",
      "Developer utilities",
      "AI workflow studies",
    ],
    stack: [
      "TypeScript",
      "React",
      "Three.js",
      "GSAP",
      "Node.js",
      "AI integrations",
    ],
    accentColor: "#FF5429",
    artworkVariant: "experimental",
    visualCaption: "ORIGINAL EXHIBITION PLATE // GENERATIVE SKETCHBOOK",
    liveUrl: null,
    sourceUrl: null,
  },
];

export const BEYOND_EXPERIMENTS = [
  {
    index: "01",
    title: "PARTICLE INTERFERENCE",
    medium: "HTML5 Canvas / Spatial Vector Field",
    note: "Pointer-reactive swarm modulated by harmonic drift and proximity tension.",
  },
  {
    index: "02",
    title: "KINETIC TYPE DISTORTION",
    medium: "Interactive Typography / Pointer Tracking",
    note: "Variable letterform shear and tracking offset responding directly to cursor velocity.",
  },
  {
    index: "03",
    title: "PROCEDURAL GEOMETRY",
    medium: "React Three Fiber / Three.js Wireframe",
    note: "Rotating mathematical torus-knot study suspended in calibrated gallery light.",
  },
  {
    index: "04",
    title: "SCROLL CHOREOGRAPHY",
    medium: "GSAP ScrollTrigger / Lenis Smooth Scroll",
    note: "Lateral gallery translation translating vertical scroll momentum into horizontal motion.",
  },
];

export const TECH_ELEMENTS: TechElement[] = [
  // FRONTEND
  {
    symbol: "Rc",
    atomicNumber: "01",
    name: "React",
    category: "frontend",
    categoryLabel: "FRONTEND",
    role: "Declarative UI architecture, concurrent rendering, and composable primitives.",
    span: "col-span-1",
  },
  {
    symbol: "Nx",
    atomicNumber: "02",
    name: "Next.js",
    category: "frontend",
    categoryLabel: "FRONTEND",
    role: "Full-stack routing, server rendering, SEO metadata, and production optimization.",
    span: "col-span-1",
  },
  {
    symbol: "Ts",
    atomicNumber: "03",
    name: "TypeScript",
    category: "frontend",
    categoryLabel: "FRONTEND",
    role: "Strict structural type systems across client interfaces, APIs, and AI pipelines.",
    span: "col-span-1",
  },
  {
    symbol: "Js",
    atomicNumber: "04",
    name: "JavaScript",
    category: "frontend",
    categoryLabel: "FRONTEND",
    role: "Core browser runtime, DOM mechanics, Canvas graphics, and async flows.",
    span: "col-span-1",
  },
  {
    symbol: "Tw",
    atomicNumber: "05",
    name: "Tailwind CSS",
    category: "frontend",
    categoryLabel: "FRONTEND",
    role: "Tokenized editorial spacing, Swiss grid discipline, and responsive utility craft.",
    span: "col-span-1",
  },
  // BACKEND
  {
    symbol: "Nd",
    atomicNumber: "06",
    name: "Node.js",
    category: "backend",
    categoryLabel: "BACKEND",
    role: "Event-driven server runtime powering APIs, automation, and real-time services.",
    span: "col-span-1",
  },
  {
    symbol: "Ex",
    atomicNumber: "07",
    name: "Express",
    category: "backend",
    categoryLabel: "BACKEND",
    role: "Composable HTTP routing, request validation, and backend middleware layers.",
    span: "col-span-1",
  },
  {
    symbol: "Rs",
    atomicNumber: "08",
    name: "REST APIs",
    category: "backend",
    categoryLabel: "BACKEND",
    role: "Predictable resource contracts connecting web clients, databases, and AI services.",
    span: "col-span-1",
  },
  {
    symbol: "Mg",
    atomicNumber: "09",
    name: "MongoDB",
    category: "backend",
    categoryLabel: "BACKEND",
    role: "Document persistence tailored for conversational state and evolving schemas.",
    span: "col-span-1",
  },
  // AI & INTELLIGENT SYSTEMS
  {
    symbol: "Lm",
    atomicNumber: "10",
    name: "LLM APIs",
    category: "ai",
    categoryLabel: "AI & INTELLIGENT SYSTEMS",
    role: "Direct integration of foundation language models for reasoning and assistance.",
    span: "col-span-1",
  },
  {
    symbol: "Lc",
    atomicNumber: "11",
    name: "LangChain.js",
    category: "ai",
    categoryLabel: "AI & INTELLIGENT SYSTEMS",
    role: "Composable chains, prompt orchestration, and tool calling in TypeScript.",
    span: "col-span-1",
  },
  {
    symbol: "Ai",
    atomicNumber: "12",
    name: "AI integrations",
    category: "ai",
    categoryLabel: "AI & INTELLIGENT SYSTEMS",
    role: "Embedding intelligent workflows cleanly into production web applications.",
    span: "col-span-1",
  },
  // TOOLS & INFRASTRUCTURE
  {
    symbol: "Gt",
    atomicNumber: "13",
    name: "Git",
    category: "infrastructure",
    categoryLabel: "TOOLS & INFRASTRUCTURE",
    role: "Atomic commit history, branching discipline, and iterative code stewardship.",
    span: "col-span-1",
  },
  {
    symbol: "Gh",
    atomicNumber: "14",
    name: "GitHub",
    category: "infrastructure",
    categoryLabel: "TOOLS & INFRASTRUCTURE",
    role: "Collaborative version control, code review, and automated workflows.",
    span: "col-span-1",
  },
  {
    symbol: "Vc",
    atomicNumber: "15",
    name: "Vercel",
    category: "infrastructure",
    categoryLabel: "TOOLS & INFRASTRUCTURE",
    role: "Zero-friction Next.js deployments, previews, and edge delivery.",
    span: "col-span-1",
  },
  {
    symbol: "Rn",
    atomicNumber: "16",
    name: "Render",
    category: "infrastructure",
    categoryLabel: "TOOLS & INFRASTRUCTURE",
    role: "Managed hosting for Node.js backends, APIs, and persistent services.",
    span: "col-span-1",
  },
  {
    symbol: "Aw",
    atomicNumber: "17",
    name: "AWS",
    category: "infrastructure",
    categoryLabel: "TOOLS & INFRASTRUCTURE",
    role: "Cloud infrastructure primitives for storage, compute, and scalable workloads.",
    span: "col-span-1",
  },
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    marker: "01",
    phaseLabel: "FOUNDATIONS",
    title: "Web Craft & Interface Systems",
    discipline: "JavaScript / React / Responsive Grids",
    narrative:
      "Started by dissecting how typography, layout geometry, and browser mechanics come together—building foundational fluency in JavaScript, React, and CSS architecture.",
    artifacts: ["JavaScript", "React", "Tailwind CSS"],
    align: "left",
  },
  {
    marker: "02",
    phaseLabel: "PRODUCT ENGINEERING",
    title: "DuoChat — Full-Stack & Web Experience",
    discipline: "Full-Stack / Marketing / SEO / Performance",
    narrative:
      "Worked across full-stack product delivery and marketing web presence for a WhatsApp automation platform, prioritizing technical SEO, speed, and intuitive user flows.",
    artifacts: ["Next.js", "TypeScript", "SEO & UX"],
    align: "right",
  },
  {
    marker: "03",
    phaseLabel: "BROWSER ARCHITECTURE",
    title: "Wapplyzer — Extension & Stack Inspection",
    discipline: "Chrome Extensions / Developer Tooling",
    narrative:
      "Built browser-level tooling to detect and analyze website technology stacks, deepening understanding of web runtime footprints and extension architecture.",
    artifacts: ["Chrome Extensions", "DOM & Header Analysis"],
    align: "left",
  },
  {
    marker: "04",
    phaseLabel: "INTELLIGENT SYSTEMS",
    title: "AI Support System — Real-Time & LLMs",
    discipline: "Node.js / MongoDB / LLM Integrations",
    narrative:
      "Engineered a full-stack AI customer support application uniting TypeScript backend APIs, MongoDB persistence, real-time messaging, and LLM orchestration.",
    artifacts: ["Node.js", "MongoDB", "LangChain.js"],
    align: "right",
  },
  {
    marker: "05",
    phaseLabel: "ONGOING PRACTICE",
    title: "Experimental Digital Lab",
    discipline: "Creative Coding / AI Prototypes / 3D Web",
    narrative:
      "Continuously building small utilities, interactive 3D studies, and AI-driven prototypes—treating software engineering as an evolving creative medium.",
    artifacts: ["Three.js", "GSAP", "AI Experiments"],
    align: "left",
  },
];
