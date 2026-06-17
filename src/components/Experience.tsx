"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const experiences = [
  {
    id: "01",
    title: "Vice President Of Technology",
    company: "DoorDripp Pvt Ltd",
    date: "Feb 2026 to Jun 2026",
    description: "After serving as an AI and Frontend Engineer, I was rapidly promoted to Vice President of Technology. In this leadership role, I took complete ownership of the company's AI systems and frontend architecture. I directed the engineering workflows, established technical roadmaps, and led product strategy across all internal and external platforms to ensure massive scalability. One of my proudest achievements was shipping complex, LLM-powered ordering features directly to production. I orchestrated this across three core user flows using a cutting-edge stack of React, Next.js, TypeScript, REST, and GraphQL APIs. By utilizing server-side rendering, our team significantly improved overall user retention and application performance.",
    color: "text-red"
  },
  {
    id: "02",
    title: "AI and Frontend Engineer",
    company: "DoorDripp Pvt Ltd",
    date: "Feb 2026 to May 2026",
    description: "As an AI and Frontend Engineer, I focused intensely on system reliability and state management. I achieved over 90% test coverage across 12 critical UI components by introducing rigorous Jest and React Testing Library standards, alongside strict CI/CD test gates. This dramatically cut down our weekly regression incidents. Additionally, I eliminated 40% of our state-consistency bugs by executing a massive migration to Zustand for global state management, implementing optimistic UI updates for a flawless user experience. On the backend, I designed and deployed a highly scalable, microservices-oriented Node.js and PostgreSQL architecture hosted on AWS using Docker, providing a rock-solid foundation for concurrent user sessions.",
    color: "text-blue"
  },
  {
    id: "03",
    title: "Core Member",
    company: "FOSSC",
    date: "Dec 2025 to Present",
    description: "As an active open source contributor and core member of FOSSC, I engage heavily with the global developer community. My work involves collaborating on large-scale projects, reviewing pull requests, and developing improvements to critical software ecosystems. I consistently contribute bug fixes, performance improvements, and new features to widely used developer tools to push the boundaries of open source software.",
    color: "text-teal"
  },
  {
    id: "04",
    title: "Technical Volunteer",
    company: "TEDxKIET",
    date: "Oct 2025 to Mar 2026",
    description: "I volunteered for organizing large-scale TEDx events, collaborating tightly with a cross-functional team of organizers and speakers. I was heavily involved in managing complex logistics, technical workflows, and digital infrastructure to ensure a smooth, professional experience for both the attendees and the distinguished speakers.",
    color: "text-cream"
  }
];

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mb-30 xl:mb-64 z-10">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Left col */}
        <div className="lg:w-1/3">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-red uppercase font-bold tracking-wide mb-4 text-sm"
          >
            Experience
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(32px,4vw,56px)] font-bold leading-none mb-6"
          >
            Career & <br/> Leadership
          </motion.h2>
        </div>

        {/* Right col - Accordion */}
        <div className="lg:w-2/3 flex flex-col">
          {experiences.map((exp, idx) => {
            const isOpen = openId === exp.id;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                key={exp.id} 
                className="border-b border-sec/20 py-6 lg:py-8"
              >
                <button 
                  onClick={() => setOpenId(isOpen ? null : exp.id)}
                  className="w-full text-left flex items-center justify-between gap-6 cursor-none group"
                >
                  <div className="flex items-start gap-4 lg:gap-8 hover-trigger">
                    <span className={`inline-block text-sm lg:text-base -translate-y-1 font-bold ${exp.color} opacity-80`}>
                      {exp.id}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[24px] lg:text-[32px] leading-[1.2] font-bold group-hover:text-red transition-colors">
                        {exp.title}
                      </span>
                      <span className="text-sec/60 text-sm mt-1 font-semibold tracking-wide uppercase">{exp.company} • {exp.date}</span>
                    </div>
                  </div>
                  <div className="shrink-0 p-2 border border-sec/20 rounded-full group-hover:bg-sec/10 transition-colors">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pt-6 pb-2 text-[15px] lg:text-[17px] leading-relaxed font-medium text-sec/80 pl-12 lg:pl-16 max-w-[75ch]">
                        {exp.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
