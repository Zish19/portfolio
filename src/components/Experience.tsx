"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mb-30 xl:mb-64 z-10">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Left col */}
        <div className="lg:w-1/3">
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25 }}
            className="text-red uppercase font-bold tracking-wide mb-4 text-sm"
          >
            Experience
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: 0.04 }}
            className="text-[clamp(32px,4vw,56px)] font-bold leading-none mb-6"
          >
            Career & Leadership
          </motion.h2>
        </div>

        {/* Right col - Accordion */}
        <div className="lg:w-2/3 flex flex-col">
          {experiences.map((exp, idx) => {
            const isOpen = openId === exp.id;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.25, delay: Math.min(0.03 * idx, 0.12) }}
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
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      {exp.bullets ? (
                        <ul className="pt-6 pb-2 text-[15px] lg:text-[17px] leading-relaxed font-medium text-sec/80 pl-12 lg:pl-16 max-w-[75ch] list-disc list-inside space-y-2">
                          {exp.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="pt-6 pb-2 text-[15px] lg:text-[17px] leading-relaxed font-medium text-sec/80 pl-12 lg:pl-16 max-w-[75ch]">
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
