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
    "I also contribute to large open-source projects, including the D language compiler (dlang/dmd) and Microsoft Windows Terminal, with 16 merged pull requests across 8+ external repositories.",
  ],
  infoItems: [
    {
      label: "Location",
      value: "Faridabad, India",
    },
    {
      label: "Education",
      value:
        "IIT Madras (BS Data Science & Applications) and KIET (B.Tech CSE AI/ML), 2025 - 2029",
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

export const openSourceContent = {
  heading: "Open Source Contributions",
  headlineStat: "16 merged pull requests across 8+ external open-source projects",
  featured: [
    {
      repo: "dlang/dmd",
      meta: "D language compiler / 7 merged PRs",
      desc: "Fixed an internal compiler error from unresolved forward references during aggregate layout (#24220), an x86-64 inline assembler bug validating [RIP+RAX] vs [RAX+RIP] inconsistently (#24137), shared function-type mutation during semantic analysis, backported to v2.113 and v2.114 (#23959), AArch64 host target detection (#23801), extern(C++) super-call recursion on Windows (#23677), unimplemented methods in final interfaces (#23478), and loss of original assert messages under -inline (#24097).",
      link: "https://github.com/dlang/dmd/pulls?q=is%3Apr+author%3AZish19+is%3Amerged",
      cta: "View Merged PRs",
      color: "bg-red",
    },
    {
      repo: "microsoft/terminal",
      meta: "C++ / PR #20360 / 100k+ stars",
      desc: "Fixed an integer overflow in custom shader time calculation within BackendD3D. Credited in the Windows Terminal v1.26 release notes.",
      link: "https://github.com/microsoft/terminal/pull/20360",
      cta: "View Pull Request",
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
    desc: "Built a voice-driven, cross-lingual RAG engine over the MSMARCO-XI corpus that returns citation-backed answers at about 99 ms P50 retrieval-plus-generation latency. Whisper speech-to-text, Sentence-Transformers embeddings run CPU-only through an int8-quantized ONNX model, in-memory FAISS search, and Llama 3.1 generation via Groq. A retrieval-confidence gate and a groundedness check refuse to answer when the evidence is weak.",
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
    desc: "HTTP/1.1 server built from scratch in C++20 on raw Winsock (Windows) and BSD sockets (POSIX), with a custom thread pool, O(1) router, middleware pipeline, keep-alive connections, and an LRU in-memory file cache. Zero-copy parsing with std::string_view; the parser benchmarked at about 2.4M req/s and the router at about 9.6M ops/s. Hardened against path traversal, slowloris, and oversized payloads. Docker (Alpine) image and GitHub Actions CI on Linux and Windows.",
    link: "https://github.com/Zish19/MultiThreaded-HTTP-Server",
    color: "bg-red",
  },
  {
    title: "GitClone++",
    category: "C++20 / Systems Programming",
    desc: "Git-like version control system in C++20 with zero external dependencies: SHA-1 content-addressable object storage, blob/tree/commit serialization, staging index, branches with detached HEAD support, safe checkout that protects untracked files, and a 3-way status engine (working tree vs index vs HEAD).",
    link: "https://github.com/Zish19/git-clone",
    color: "bg-blue",
  },
  {
    title: "Zero-Knowledge Auth",
    category: "Python / Backend Security",
    desc: "Passwordless challenge-response authentication using Schnorr signature verification over the secp256k1 curve. Redis-backed sessions and one-time login challenges (atomic updates via a Lua script), secure cookie defaults, strict CORS, and protection against user enumeration. Covered by a pytest suite using the FastAPI TestClient.",
    link: "https://github.com/Zish19/Auth-project",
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
    date: "2026",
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
    href: "https://github.com/microsoft/terminal/pull/20360",
  },
];
