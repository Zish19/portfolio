"use client";

import { motion } from "framer-motion";
import { aboutContent, education } from "@/data/portfolio";

export default function About() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mt-20 mb-30 md:mt-28 xl:mt-36 xl:mb-64 z-10">
      <motion.p 
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25 }}
        className="text-red uppercase font-bold tracking-wide mb-8 text-sm"
      >
        {aboutContent.heading}
      </motion.p>
      
      <div className="relative w-full lg:w-4/5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3 }}
          className="font-semibold leading-[1.3] text-[clamp(20px,3vw,36px)] text-sec/90 space-y-6"
        >
          <p>
            <span className="text-sec opacity-100">{aboutContent.lead}</span>
          </p>
          {aboutContent.paragraphs.map((text) => (
            <p key={text} className="opacity-70">
              {text}
            </p>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="mt-12 flex flex-wrap gap-12"
        >
          {aboutContent.infoItems.map((item) => (
            <div key={item.label} className="flex flex-col gap-2 max-w-2xl">
              <span className="text-sec/50 text-xs uppercase tracking-widest font-bold">
                {item.label}
              </span>
              <span className="sr-only">: </span>
              <span className="text-2xl font-medium text-sec">{item.value}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="mt-12 pt-8 border-t border-sec/20"
        >
          <p className="text-sec/50 text-xs uppercase tracking-widest font-bold mb-6">
            Education
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu) => (
              <div key={edu.degree} className="flex flex-col gap-1">
                <span className="text-lg font-bold text-sec">{edu.degree}</span>
                <span className="text-sec/70 text-sm font-medium">
                  {edu.institution}
                </span>
                <span className="text-red text-xs font-bold uppercase tracking-widest mt-1">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
