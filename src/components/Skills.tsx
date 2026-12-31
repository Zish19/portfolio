"use client";

import { motion } from "framer-motion";
import { skillCategories, spokenLanguages } from "@/data/portfolio";

export default function Skills() {
  return (
    <section className="relative w-full mx-auto px-6 mb-30 xl:mb-64 overflow-hidden py-20 bg-sec text-pri">
      <div className="max-w-7xl mx-auto">
        <motion.p 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25 }}
          className="text-red uppercase font-bold tracking-wide mb-12 text-sm"
        >
          Tech Stack & Capabilities
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.15) }}
              className="flex flex-col"
            >
              <h3 className="text-xl font-bold mb-6 pb-4 border-b-2 border-pri/10">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-pri/5 rounded-full text-sm font-semibold hover:bg-red hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25, delay: 0.05 }}
          className="mt-12 pt-8 border-t border-pri/10 text-sm text-pri/80 font-medium"
        >
          <span className="font-bold uppercase tracking-widest text-xs text-pri/60 mr-3">
            Spoken Languages
          </span>
          {spokenLanguages.join(", ")}
        </motion.div>
      </div>
    </section>
  );
}
