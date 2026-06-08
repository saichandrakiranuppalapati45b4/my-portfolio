export interface Profile {
  name: string;
  title: string;
  headline: string;
  subheadline: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  stats: {
    projectsBuilt: number;
    technologies: number;
    learningHours: number;
  };
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  status: 'In Development' | 'Planning' | 'Research' | 'Completed';
  githubUrl: string;
  liveUrl?: string;
  caseStudy: {
    problem: string;
    solution: string;
    architecture: string; // Describes layout or contains text description
    developmentJourney: string;
    futureRoadmap: string[];
  };
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'AI' | 'Cloud' | 'Development' | 'Security';
  credentialUrl?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export const profileData: Profile = {
  name: "Sai Chandra Kiran Uppalapati",
  title: "AI Engineer & AI Agent Developer",
  headline: "Building Intelligent Systems, AI Agents, and the Future of Software.",
  subheadline: "AI Engineer • AI Agent Developer • Vibe Coder",
  bio: "I am a passionate technologist dedicating my path to creating autonomous systems, intelligent agents, and scalable APIs. Blending software engineering foundations with modern generative AI capabilities, I focus on creating products that make machine learning tools highly interactive, user-friendly, and production-ready.",
  email: "sai.chandrakiran.uppalapati@gmail.com", // generic placeholder or standard email format
  github: "https://github.com/saichandrakiran", // standard github handle
  linkedin: "https://linkedin.com/in/saichandrakiran",
  stats: {
    projectsBuilt: 3,
    technologies: 18,
    learningHours: 1200,
  }
};

export const skillsData: SkillCategory[] = [
  {
    category: "Programming",
    items: ["Python", "C", "JavaScript", "TypeScript"]
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "FastAPI"]
  },
  {
    category: "AI & ML",
    items: ["OpenAI APIs", "RAG Systems", "AI Agents", "LLM Applications", "Prompt Engineering"]
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "Supabase"]
  },
  {
    category: "DevOps",
    items: ["Docker", "GitHub Actions", "Vercel"]
  }
];

export const projectsData: Project[] = [
  {
    id: "proj-1",
    slug: "ai-verse",
    title: "AI Verse",
    description: "A dynamic decentralized playground for testing autonomous AI agents, enabling custom agent creations, direct chat capabilities, and multi-actor simulations.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "OpenAI API"],
    status: "In Development",
    githubUrl: "https://github.com/saichandrakiranuppalapati45b4/aiverse",
    caseStudy: {
      problem: "Most agent frameworks operate within closed, non-visual terminal loops, making it difficult for developers and end-users to observe agent decisions and intermediate thoughts in real-time.",
      solution: "AI Verse provides a visual, state-driven playground where multiple agents can be loaded into active chat grids, showing their thoughts, internal logs, and token usage values side-by-side.",
      architecture: "User Interface (Next.js & Framer Motion) <-> Webhooks <-> OpenAI Chat Completions API.",
      developmentJourney: "Configuring real-time agent text-streaming state updates using React 19 concurrent features was a major step. I resolved UI lag by implementing batched state flushing in the message hooks.",
      futureRoadmap: [
        "Add support for visual graph-based agent editing.",
        "Integrate local LLM runs with WebGPU support.",
        "Enable collaborative multi-player agent sandboxes."
      ]
    }
  },
  {
    id: "proj-2",
    slug: "vishnu-pass",
    title: "VishnuPass",
    description: "A high-security, local-first credentials manager and password vault featuring military-grade encryption keys and zero-knowledge synchronization.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Web Crypto API", "Supabase"],
    status: "In Development",
    githubUrl: "https://github.com/saichandrakiranuppalapati45b4/Vishnu-pass",
    caseStudy: {
      problem: "Cloud-hosted password managers are high-value targets for database breaches, and their proprietary synchronization servers create user-privacy risks.",
      solution: "VishnuPass utilizes AES-GCM 256-bit client-side encryption via the Web Crypto API, deriving keys locally from a master password. Encrypted blobs are securely stored in Supabase with zero server visibility.",
      architecture: "Client Browser (Web Crypto Key derivation) -> Client-side AES-GCM Encrypt/Decrypt -> Supabase encrypted database tables.",
      developmentJourney: "Developing secure key derivation functions (PBKDF2) that are fast enough to run in browser threads without freezing the UI was a key focus. Offloading derivation to a Web Worker solved this.",
      futureRoadmap: [
        "Develop Chrome and Firefox extension wrappers.",
        "Integrate biometrics using WebAuthn standard.",
        "Add secure vault-sharing with asymmetric cryptography (RSA)."
      ]
    }
  },
  {
    id: "proj-3",
    slug: "gatepulse",
    title: "GatePulse",
    description: "A developer-first API gateway and rate-limiting system designed specifically for managing high-frequency AI agent requests and token-based usage billing.",
    techStack: ["TypeScript", "FastAPI", "Redis", "Supabase", "Docker"],
    status: "Planning",
    githubUrl: "https://github.com/espacev1/gatepulse",
    caseStudy: {
      problem: "Autonomous AI agents can make thousands of API requests in minutes. Traditional rate-limiters block by raw IP/request count, failing to track actual LLM token consumption, which leads to sudden budget depletion.",
      solution: "GatePulse inspects request payloads, parses token usage estimates from completions, and applies sliding-window token rate limiting using Redis, allowing precise billing and budget controls.",
      architecture: "Agent Request -> Gateway Proxy -> Redis Token Bucket Rate Limiter -> Supabase Billing Log -> Target API.",
      developmentJourney: "Currently in the design phase, mapping out a high-performance proxy server using FastAPI that intercepts headers and inspects prompt lengths without adding latency.",
      futureRoadmap: [
        "Write Redis rate-limiting scripts in Lua for atomic speed.",
        "Build a dashboard to show live token burn rates.",
        "Add automated proxy rotation for downstream LLM providers."
      ]
    }
  }
];

export const certificationsData: Certification[] = [
  {
    id: "cert-1",
    title: "Deep Learning Specialization",
    issuer: "Coursera / DeepLearning.AI",
    date: "2025-08-12",
    category: "AI",
    credentialUrl: "https://coursera.org/verify/dl-specialization"
  },
  {
    id: "cert-2",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2025-11-20",
    category: "Cloud",
    credentialUrl: "https://aws.amazon.com/verification"
  },
  {
    id: "cert-3",
    title: "Advanced TypeScript Patterns",
    issuer: "Frontend Masters",
    date: "2026-02-15",
    category: "Development",
  },
  {
    id: "cert-4",
    title: "CompTIA Security+",
    issuer: "CompTIA",
    date: "2026-04-10",
    category: "Security",
  }
];

export const timelineData: TimelineItem[] = [
  {
    year: "2025",
    title: "Started AI Engineering Journey",
    description: "Began deep-diving into machine learning fundamentals, deep neural networks, and generative AI APIs. Completed core certifications and began building small scripts."
  },
  {
    year: "2026",
    title: "Building Intelligent Applications",
    description: "Developed and published interactive full-stack AI apps, exploring agent architectures, RAG frameworks, vector retrieval, and microkernel research."
  },
  {
    year: "2027",
    title: "Internship & Production Experience",
    description: "Preparing for industry roles. Targeting internships at fast-paced startups or tech leaders to deploy ML models and manage pipeline scaling."
  },
  {
    year: "2028",
    title: "Graduation & Engineering Career",
    description: "Graduating with a degree in computer science. Launching into the industry as a full-time AI Engineer, developing next-generation intelligent agent systems."
  },
  {
    year: "Future",
    title: "AI Innovator & Startup Technical Lead",
    description: "Leading tech stacks, designing complex multi-agent frameworks, and building open-source developer tooling that shapes human-AI synergy."
  }
];
