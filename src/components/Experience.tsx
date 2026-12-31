"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-sec/10 z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left col */}
        <div className="lg:col-span-4">
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25 }}
            className="text-red uppercase font-bold tracking-[0.16em] mb-2 text-xs"
          >
            Experience
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: 0.04 }}
            className="text-2xl md:text-3xl font-bold leading-tight"
          >
            Career & Leadership
          </motion.h2>
        </div>

        {/* Right col - Accordion */}
        <div className="lg:col-span-8 flex flex-col border-t border-sec/15">
          {experiences.map((exp, idx) => {
            const isOpen = openId === exp.id;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.25, delay: Math.min(0.03 * idx, 0.12) }}
                key={exp.id} 
                className="border-b border-sec/15 py-4"
              >
                <button 
                  onClick={() => setOpenId(isOpen ? null : exp.id)}
                  className="w-full text-left flex items-center justify-between gap-4 cursor-none group"
                >
                  <div className="flex items-start gap-3 md:gap-5 hover-trigger">
                    <span className={`inline-block text-xs mt-1 font-bold ${exp.color} opacity-80`}>
                      {exp.id}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-lg md:text-xl leading-snug font-bold group-hover:text-red transition-colors">
                        {exp.title}
                      </span>
                      <span className="text-sec/60 text-xs mt-0.5 font-semibold tracking-wide uppercase">
                        {exp.company} • {exp.date}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 p-1.5 border border-sec/20 rounded-full group-hover:bg-sec/10 transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      {exp.bullets ? (
                        <ul className="pt-3 pb-1 text-sm leading-relaxed font-medium text-sec/80 pl-7 md:pl-10 max-w-[70ch] list-disc list-inside space-y-1.5">
                          {exp.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="pt-3 pb-1 text-sm leading-relaxed font-medium text-sec/80 pl-7 md:pl-10 max-w-[70ch]">
                          {exp.description}
                        </p>
                      )}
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
