"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-sec/10 z-10">
      <motion.p 
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25 }}
        className="text-red uppercase font-bold tracking-[0.16em] mb-6 text-xs"
      >
        Selected Projects
      </motion.p>
      
      {/* Symmetric layout: 1 full-width featured project + 6 equal-height cards in 2x3/3x2 grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {projects.map((proj, idx) => {
          const isLead = idx === 0;
          return (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ delay: Math.min(idx * 0.04, 0.16), duration: 0.28 }}
              className={`group flex flex-col p-6 rounded-xl ${proj.color} relative overflow-hidden hover-trigger h-full ${
                isLead ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              {/* Background noise/pattern (inline data URI, no external fetch) */}
              <div className="absolute inset-0 opacity-[0.03] bg-noise pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase mb-2 block opacity-80">
                    {proj.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 leading-snug">
                    {proj.title}
                  </h3>
                  <p className={`text-sm leading-relaxed font-medium opacity-90 ${isLead ? "max-w-4xl" : ""}`}>
                    {proj.desc}
                  </p>
                  {proj.stack && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-pri/25 text-sec"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider hover:underline"
                  >
                    View Project
                    <ArrowUpRight className="w-4 h-4 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5" />
                  </a>
                  {proj.liveDemo && (
                    <a
                      href={proj.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-sec text-pri hover:opacity-90 transition-opacity"
                    >
                      Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
