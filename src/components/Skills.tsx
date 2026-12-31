"use client";

import { motion } from "framer-motion";
import { skillCategories, spokenLanguages } from "@/data/portfolio";

export default function Skills() {
  return (
    <section className="relative w-full mx-auto px-6 py-12 md:py-16 overflow-hidden bg-sec text-pri">
      <div className="max-w-6xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25 }}
          className="text-red uppercase font-bold tracking-[0.16em] mb-6 text-xs"
        >
          Tech Stack & Capabilities
        </motion.p>

        {/* Symmetric grid on md (2 cols) and lg (3 cols): AI/ML + Frameworks span 2 on lg -> 3 full rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {skillCategories.map((category, idx) => {
            const spanWide =
              category.title === "AI / ML"
                ? "md:col-span-2 lg:col-span-2"
                : category.title === "Frameworks & Libraries"
                  ? "lg:col-span-2"
                  : "";
            return (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.15) }}
                className={`flex flex-col ${spanWide}`}
              >
                <h3 className="text-sm font-bold mb-3 pb-2 border-b border-pri/15 uppercase tracking-wide">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-3 py-1 bg-pri/5 rounded-full text-xs font-medium hover:bg-red hover:text-white transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="mt-8 pt-5 border-t border-pri/10 text-xs text-pri/80 font-medium"
        >
          <span className="font-bold uppercase tracking-widest text-[11px] text-pri/60 mr-3">
            Spoken Languages
          </span>
          {spokenLanguages.join(", ")}
        </motion.div>
      </div>
    </section>
  );
}
