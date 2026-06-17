"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Github++",
    category: "C++ / Systems Programming",
    desc: "To deeply understand version control architecture, I fully reimplemented the core internals of Git entirely from scratch in C++. This involved constructing Directed Acyclic Graphs (DAGs) and hash trees to manage commits, branching, staging environments, and object storage. By relying strictly on pure systems programming with zero external libraries, I gained an immense understanding of low-level data structures and memory management.",
    link: "github.com/Zish19/git-clone",
    color: "bg-red"
  },
  {
    title: "Multithreaded HTTP",
    category: "C / Networking Architecture",
    desc: "I architected and built a highly concurrent HTTP server from the ground up using raw POSIX sockets and a sophisticated thread-pool architecture. By intentionally avoiding pre-built frameworks, I worked directly with OS-level concurrency and network programming in C. This project handles simultaneous connections efficiently and gave me a robust understanding of exactly how modern web traffic is processed under the hood.",
    link: "github.com/Zish19/MultiThreaded-HTTP-Server",
    color: "bg-blue"
  },
  {
    title: "Zish AI Workspace",
    category: "Python / AI Engineering",
    desc: "I developed a production-ready Large Language Model chatbot designed for complex, multi-step workflows. I built a robust FastAPI backend to handle advanced prompt orchestration via LangChain pipelines, seamlessly connecting it to a dynamic React frontend. This workspace serves as a scalable environment for interacting with AI, featuring modular architecture for easy integration of new models and tools.",
    link: "github.com/Zish19/zish-aiworkspace",
    color: "bg-teal"
  },
  {
    title: "JWT-less Auth",
    category: "Backend Security",
    desc: "Focused on addressing the security flaws inherent in standard token-based authentication, I engineered a strictly stateless, token-free authentication system. This architecture leverages secure server-side sessions, automatic cookie rotation, and rigorous Role-Based Access Control (RBAC). It intentionally avoids the common attack vectors associated with JWTs, ensuring a bulletproof security layer for backend systems.",
    link: "github.com/Zish19/Auth-project",
    color: "bg-[#2a2a2a]"
  }
];

export default function Projects() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mb-30 xl:mb-64 z-10">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-red uppercase font-bold tracking-wide mb-8 text-sm"
      >
        Selected Projects
      </motion.p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((proj, idx) => (
          <motion.a
            href={`https://${proj.link}`}
            target="_blank"
            rel="noopener noreferrer"
            key={proj.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className={`group block p-8 lg:p-10 rounded-2xl ${proj.color} relative overflow-hidden hover-trigger`}
          >
            {/* Background noise/pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            
            <div className="relative z-10 flex flex-col h-full justify-between min-h-[340px]">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase mb-4 block opacity-80">
                  {proj.category}
                </span>
                <h3 className="text-3xl lg:text-4xl font-bold mb-6">{proj.title}</h3>
                <p className="text-[15px] leading-relaxed font-medium opacity-90 max-w-lg">
                  {proj.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
                View Project
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
