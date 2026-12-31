"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mb-30 xl:mb-64 z-10">
      <motion.p 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25 }}
        className="text-red uppercase font-bold tracking-wide mb-8 text-sm"
      >
        Selected Projects
      </motion.p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((proj, idx) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: Math.min(idx * 0.04, 0.16), duration: 0.28 }}
            className={`group block p-8 lg:p-10 rounded-2xl ${proj.color} relative overflow-hidden hover-trigger`}
          >
            {/* Background noise/pattern (inline data URI, no external fetch) */}
            <div className="absolute inset-0 opacity-[0.03] bg-noise pointer-events-none" />
            
            <div className="relative z-10 flex flex-col h-full justify-between min-h-[340px]">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase mb-4 block opacity-80">
                  {proj.category}
                </span>
                <h3 className="text-3xl lg:text-4xl font-bold mb-6">{proj.title}</h3>
                <p className="text-[15px] leading-relaxed font-medium opacity-90 max-w-lg">
                  {proj.desc}
                </p>
                {proj.stack && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-pri/25 text-sec"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:underline"
                >
                  View Project
                  <ArrowUpRight className="w-5 h-5 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5" />
                </a>
                {proj.liveDemo && (
                  <a
                    href={proj.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-wider px-4 py-2 rounded-full bg-sec text-pri hover:opacity-90 transition-opacity"
                  >
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
