export const siteMeta = {
  name: "Shivam Kumar",
  brand: "Shivam.",
  title: "Shivam Kumar | AI/ML Engineer and Open Source Contributor",
  description:
    "Shivam Kumar is a CSE (AI/ML) student at KIET and IIT Madras who builds RAG pipelines and LLM applications and contributes to the D language compiler and Microsoft Windows Terminal.",
};

export const contact = {
  email: "shivamkingkumar5@gmail.com",
  emailHref: "mailto:shivamkingkumar5@gmail.com",
  linkedin: "https://www.linkedin.com/in/shivam-kumar19",
  github: "https://github.com/Zish19",
  leetcode: "https://leetcode.com/u/notzishatall/",
  awsCert:
    "https://www.credly.com/badges/f8c2e21a-6817-446d-940e-e75ed6db29e1/public_url",
  resumeUrl: "/Shivam_Kumar_Resume.pdf",
};

export const socialLinks = [
  { label: "LinkedIn", href: contact.linkedin, external: true },
  { label: "GitHub", href: contact.github, external: true },
  { label: "LeetCode", href: contact.leetcode, external: true },
  { label: "AWS Certification", href: contact.awsCert, external: true },
];

export const heroContent = {
  headlineTop: "I build AI systems",
  headlineBottom: "and contribute to compilers.",
  cards: [
    {
      id: "backend",
      title: "Backend",
      color: "bg-red",
      code: "SHIV-01",
      skills: ["Node.js", "FastAPI", "PostgreSQL", "AWS"],
    },
    {
      id: "fullstack",
      title: "Full Stack",
      color: "bg-cream",
      code: "SHIV-02",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      id: "aiml",
      title: "AI / ML",
      color: "bg-blue",
      code: "SHIV-03",
      skills: ["RAG", "LangChain", "FAISS", "Python"],
    },
    {
      id: "opensource",
      title: "Open Source",
      color: "bg-teal",
      code: "SHIV-04",
      skills: ["D", "C++", "Git", "Compilers"],
    },
  ],
};

export const aboutContent = {
  heading: "Who am I?",
  lead: "I am a 2nd-year Computer Science (AI/ML) student at KIET and a BS Data Science student at IIT Madras.",
  paragraphs: [
    "I build AI applications including RAG pipelines, LLM-powered apps, and neural network reimplementations from first principles, alongside backend and systems projects in Python and C++20.",
    "I also contribute to large open-source projects, including the D language compiler (dlang/dmd) and Microsoft Windows Terminal, with 13 merged pull requests across 7 external open-source projects.",
  ],
  infoItems: [
    {
      label: "Location",
      value: "Faridabad, India",
    },
  ],
};

export const education = [
  {
    degree: "B.Tech Computer Science & Engineering (AI/ML)",
    institution: "KIET Group of Institutions, Ghaziabad",
    period: "2025 - 2029",
  },
  {
    degree: "BS in Data Science & Applications",
    institution: "Indian Institute of Technology Madras, Chennai",
    period: "2025 - 2029",
  },
];

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  date: string;
  description?: string;
  bullets?: string[];
  color: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: "01",
    title: "Software Engineer, Frontend",
    company: "DoorDripp Pvt. Ltd.",
    date: "Jan 2026 - Jun 2026",
    bullets: [
      "Built and shipped production React components powering the storefront; integrated Razorpay payment gateway and ImageKit CDN for optimized media delivery.",
      "Debugged and resolved critical production issues across the frontend and MongoDB data layer, reducing customer-facing errors during checkout flows.",
    ],
    color: "text-red",
  },
  {
    id: "02",
    title: "Core Member",
    company: "FOSSC",
    date: "Dec 2025 - Present",
    description:
      "Active open-source contributor and core member of FOSSC. I collaborate with developers on open-source projects, review pull requests, and contribute bug fixes and improvements across developer tools.",
    color: "text-teal",
  },
  {
    id: "03",
    title: "Technical Volunteer",
    company: "TEDxKIET",
    date: "Oct 2025 - Mar 2026",
    description:
      "Volunteered with a cross-functional team of organizers and speakers for TEDxKIET events, supporting event logistics, technical workflows, and digital infrastructure for attendees and speakers.",
    color: "text-cream",
  },
  {
    id: "04",
    title: "Speaker",
    company: "KIET Student Bootcamp",
    date: "Aug 2026",
    description:
      "Speaker at \"From Fork to Feature: An Introduction to Open Source\" student bootcamp, KIET. Led sessions on GitHub workflows, pull requests, and open-source programs (GSoC, LFX, Outreachy) for second-year students.",
    color: "text-blue",
  },
];

export interface OpenSourceBullet {
  pr: string;
  url: string;
  text: string;
  highlight?: string;
}

export interface OpenSourceItem {
  repo: string;
  meta: string;
  desc?: string;
  bullets?: OpenSourceBullet[];
  link: string;
  cta: string;
  secondaryLink?: { label: string; url: string };
  color: string;
}

export const openSourceContent: {
  heading: string;
  headlineStat: string;
  featured: OpenSourceItem[];
  alsoMerged: { label: string; detail: string; link: string }[];
} = {
  heading: "Open Source Contributions",
  headlineStat: "13 merged pull requests across 7 external open-source projects",
  featured: [
    {
      repo: "dlang/dmd",
      meta: "D language compiler / 7 merged PRs",
      bullets: [
        {
          pr: "#23959",
          url: "https://github.com/dlang/dmd/pull/23959",
          text: "Avoided mutating shared function types during semantic analysis.",
          highlight: "Backported to v2.113 & v2.114",
        },
        {
          pr: "#24220",
          url: "https://github.com/dlang/dmd/pull/24220",
          text: "Fixed an internal compiler error from unresolved forward references during aggregate layout.",
        },
        {
          pr: "#24137",
          url: "https://github.com/dlang/dmd/pull/24137",
          text: "Fixed x86-64 inline assembler rejecting [RIP+RAX] while accepting [RAX+RIP].",
        },
        {
          pr: "#24097",
          url: "https://github.com/dlang/dmd/pull/24097",
          text: "Preserved original assert message text under -inline.",
        },
        {
          pr: "#23801",
          url: "https://github.com/dlang/dmd/pull/23801",
          text: "Defaulted host target detection to AArch64 on AArch64 hosts.",
        },
        {
          pr: "#23677",
          url: "https://github.com/dlang/dmd/pull/23677",
          text: "Fixed extern(C++) interface method super-call recursion on Windows.",
        },
        {
          pr: "#23478",
          url: "https://github.com/dlang/dmd/pull/23478",
          text: "Rejected unimplemented methods in final interfaces.",
        },
      ],
      link: "https://github.com/dlang/dmd/pulls?q=is%3Apr+author%3AZish19+is%3Amerged",
      cta: "View Merged PRs",
      color: "bg-red",
    },
    {
      repo: "microsoft/terminal",
      meta: "C++ / PR #20360 / 100k+ stars",
      desc: "Fixed an integer overflow in custom shader time calculation within BackendD3D. Credited in the Windows Terminal v1.26.2734.0 release notes.",
      link: "https://github.com/microsoft/terminal/pull/20360",
      cta: "View Pull Request",
      secondaryLink: {
        label: "v1.26 Release Notes",
        url: "https://github.com/microsoft/terminal/releases/tag/v1.26.2734.0",
      },
      color: "bg-blue",
    },
    {
      repo: "gchq/CyberChef",
      meta: "JavaScript / PR #2409",
      desc: "Fixed a Uint8Array concat crash in the Parse IPv4 header operation by replacing .concat() with typed-array-safe buffer concatenation.",
      link: "https://github.com/gchq/CyberChef/pull/2409",
      cta: "View Pull Request",
      color: "bg-teal",
    },
    {
      repo: "conan-io/conan",
      meta: "Python / PR #19937 / 9.5k+ stars",
      desc: "Fixed duplicate include and library paths in MSBuildDeps for multi-component packages by implementing RemoveDuplicates in generated .props files.",
      link: "https://github.com/conan-io/conan/pull/19937",
      cta: "View Pull Request",
      color: "bg-[#2a2a2a]",
    },
  ],
  alsoMerged: [
    {
      label: "argotorg/solidity #16815",
      detail: "docs indexing fix",
      link: "https://github.com/argotorg/solidity/pull/16815",
    },
    {
      label: "redux-saga #2757",
      detail: "Babel plugin crash fix",
      link: "https://github.com/redux-saga/redux-saga/pull/2757",
    },
    {
      label: "WasmEdge #5261",
      detail: "removed legacy CLI flags",
      link: "https://github.com/WasmEdge/WasmEdge/pull/5261",
    },
  ],
};

export interface ProjectItem {
  title: string;
  category: string;
  desc: string;
  link: string;
  liveDemo?: string;
  stack?: string[];
  color: string;
}

export const projects: ProjectItem[] = [
  {
    title: "Voice-RAG (Hindi/English)",
    category: "Python / AI Engineering",
    desc: "Built a voice-driven, cross-lingual RAG engine over the MSMARCO-XI corpus that returns citation-backed answers. On the reference setup (Whisper speech-to-text excluded), the hot path measured 98.96 ms P50 (15.62 ms CPU int8-quantized ONNX embedding, 1.00 ms in-memory FAISS search, 81.33 ms Llama 3.1 8B generation via Groq; 120.30 ms P99). A retrieval-confidence gate (threshold 0.35) and a groundedness check refuse to answer when evidence is weak.",
    link: "https://github.com/Zish19/Voice-enabled-RAG",
    stack: [
      "Python",
      "FastAPI",
      "FAISS",
      "ONNX Runtime",
      "Sentence-Transformers",
      "Whisper",
      "Gradio",
      "Llama 3.1",
    ],
    color: "bg-red",
  },
  {
    title: "Perceptron Reconstructed",
    category: "Python / Machine Learning Research",
    desc: "Rebuilt Frank Rosenblatt's original 1958 three-layer Perceptron (sensory, association, and response units) from first principles, trained with the bivalent gamma reinforcement rule. Includes an interactive SVG visualization of the network topology and a preprocessing pipeline that zero-pads and binarizes any CSV dataset (mean thresholding) for the sensory layer.",
    link: "https://github.com/Zish19/Perceptron-Reconstructed",
    stack: ["Python", "NumPy", "FastAPI", "React", "TypeScript", "Vite"],
    color: "bg-blue",
  },
  {
    title: "FaceID Chain: Verified Content Pipeline",
    category: "Python / Computer Vision + Blockchain",
    desc: "Three-stage pipeline: face embedding extraction, similarity matching against user-supplied candidate images, and on-chain anchoring of cryptographic hashes for each match. Any later image modification fails verification. Stores no raw biometric data on-chain. Runs on a local Hardhat node or the Ethereum Sepolia testnet.",
    link: "https://github.com/Zish19/faceid-chain",
    stack: ["Python", "face_recognition (dlib)", "Hardhat", "Ethereum"],
    color: "bg-teal",
  },
  {
    title: "Zish AI Workspace",
    category: "Python / AI Engineering",
    desc: "Full-stack AI assistant powered by Llama 3.3 70B via Groq, with real-time web search (Tavily), image understanding (Llama 3.2 Vision), chat over uploaded PDFs, credential-based auth, and per-user chat history in SQLite.",
    link: "https://github.com/Zish19/zish-ai-workspace",
    liveDemo: "https://zish-ai-workspace.vercel.app/",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "FastAPI",
      "LangChain",
      "Groq",
      "SQLite",
      "Vercel",
    ],
    color: "bg-[#2a2a2a]",
  },
  {
    title: "MultiThreaded HTTP Server",
    category: "C++20 / Systems Programming",
    desc: "HTTP/1.1 server built from scratch in C++20 on raw Winsock (Windows) and BSD sockets (POSIX), with a custom thread pool, O(1) router, middleware pipeline, keep-alive connections, and an LRU in-memory file cache. Microbenchmarks on an 8-core Ryzen 7 7435HS: zero-copy parser at ~2.38M parses/s (18B request, 100k iters), router dispatch at ~9.61M ops/s, and thread-pool enqueue at ~5.00M tasks/s. Static file cache 10,000-request burst: ~3,538 req/s cold and ~4,798 req/s warm. Hardened against path traversal, slowloris, and oversized payloads, with Docker (Alpine) and GitHub Actions CI on Linux and Windows.",
    link: "https://github.com/Zish19/MultiThreaded-HTTP-Server",
    stack: [
      "C++20",
      "Winsock",
      "BSD Sockets",
      "CMake",
      "CTest",
      "Docker",
      "GitHub Actions",
    ],
    color: "bg-red",
  },
  {
    title: "GitClone++",
    category: "C++20 / Systems Programming",
    desc: "Git-like version control system in C++20 with zero external dependencies: SHA-1 content-addressable object storage, blob/tree/commit serialization, staging index, branches with detached HEAD support, safe checkout that protects untracked files, and a 3-way status engine (working tree vs index vs HEAD).",
    link: "https://github.com/Zish19/git-clone",
    stack: ["C++20", "CMake"],
    color: "bg-blue",
  },
  {
    title: "Passwordless Schnorr Auth",
    category: "Python / Backend Security",
    desc: "Passwordless challenge-response authentication built on the Schnorr identification protocol over the secp256k1 curve, proving possession of a private key without transmitting passwords. Redis-backed sessions and one-time login challenges (atomic updates via a Lua script), secure cookie defaults, strict CORS, and protection against user enumeration. Covered by a pytest suite using the FastAPI TestClient.",
    link: "https://github.com/Zish19/Auth-project",
    stack: [
      "Python",
      "FastAPI",
      "Redis",
      "Lua",
      "secp256k1",
      "Next.js",
      "pytest",
    ],
    color: "bg-teal",
  },
];

export const skillCategories = [
  {
    title: "AI / ML",
    skills: [
      "RAG",
      "LangChain",
      "LLM Integration",
      "FAISS",
      "Sentence-Transformers",
      "ONNX Runtime (int8 quantization)",
      "Whisper",
      "face_recognition",
      "NumPy",
      "Neural Networks",
    ],
  },
  {
    title: "Languages",
    skills: ["Python", "C++", "C", "TypeScript", "JavaScript", "D", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "FastAPI",
      "Pydantic",
      "Gradio",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Docker", "GitHub Actions (CI/CD)", "Vercel"],
  },
  {
    title: "Developer Tools",
    skills: ["Git", "CMake", "Hardhat", "Linux CLI", "VS Code"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "PostgreSQL", "SQLite"],
  },
  {
    title: "Systems & Concepts",
    skills: [
      "Multithreading",
      "Socket Programming",
      "Compilers",
      "RAII",
      "Build Systems",
      "REST APIs",
    ],
  },
];

export const spokenLanguages = ["English", "Hindi", "Japanese"];

export const certifications = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Dec 2026",
    verifyUrl:
      "https://www.credly.com/badges/f8c2e21a-6817-446d-940e-e75ed6db29e1/public_url",
  },
  {
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "AWS Training and Certification",
    date: "Aug 2026",
    verifyUrl:
      "https://www.credly.com/badges/0d0155f1-61ea-4872-a308-26267c1bca43",
  },
];

export const achievements = [
  {
    label: "LeetCode 100 Days Badge 2026",
    href: contact.leetcode,
  },
  {
    label: "Credited in Microsoft Windows Terminal v1.26 release notes",
    href: "https://github.com/microsoft/terminal/releases/tag/v1.26.2734.0",
  },
];
