"use client";

import { motion } from "framer-motion";
import { aboutContent, education } from "@/data/portfolio";

export default function About() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-sec/10 z-10">
      <motion.p
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25 }}
        className="text-red uppercase font-bold tracking-[0.16em] mb-6 text-xs"
      >
        {aboutContent.heading}
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-7 text-base md:text-lg leading-relaxed text-sec/90 font-medium space-y-4"
        >
          {aboutContent.paragraphs.map((text, idx) => (
            <p key={text} className={idx === 0 ? "text-sec" : "text-sec/75"}>
              {text}
            </p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="lg:col-span-5 rounded-xl border border-sec/15 p-5 md:p-6 space-y-5"
        >
          {aboutContent.infoItems.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="text-sec/50 text-[11px] uppercase tracking-widest font-bold">
                {item.label}
              </span>
              <span className="sr-only">: </span>
              <span className="text-base font-semibold text-sec">
                {item.value}
              </span>
            </div>
          ))}

          <div className="pt-4 border-t border-sec/15">
            <p className="text-sec/50 text-[11px] uppercase tracking-widest font-bold mb-3">
              Education
            </p>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.degree} className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-sec leading-snug">
                    {edu.degree}
                  </span>
                  <span className="text-sec/70 text-xs font-medium">
                    {edu.institution}
                  </span>
                  <span className="text-red text-[11px] font-bold uppercase tracking-widest mt-0.5">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
