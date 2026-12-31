"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-12 md:py-16 z-10">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25 }}
        className="text-red uppercase font-bold tracking-[0.16em] mb-6 text-xs"
      >
        Certifications
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        {certifications.map((cert, idx) => (
          <motion.a
            key={cert.verifyUrl}
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.1) }}
            className="group flex flex-col justify-between p-6 rounded-xl border border-sec/20 hover:border-red transition-colors hover-trigger h-full"
          >
            <div>
              <span className="text-sec/60 text-[11px] font-bold tracking-widest uppercase block mb-2">
                {cert.issuer} • {cert.date}
              </span>
              <h3 className="text-lg md:text-xl font-bold text-sec leading-snug">
                {cert.title}
              </h3>
            </div>
            <div className="mt-4 flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-red">
              Verify Credential
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25, delay: 0.05 }}
        className="mt-6 pt-5 border-t border-sec/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
      >
        <p className="text-sec/50 text-[11px] uppercase tracking-widest font-bold shrink-0">
          Achievements
        </p>
        <div className="flex flex-wrap gap-2.5">
          {achievements.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sec/20 text-xs font-medium text-sec/90 hover:border-red hover:text-red transition-colors hover-trigger"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
