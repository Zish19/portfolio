"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mb-24 xl:mb-40 z-10">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25 }}
        className="text-red uppercase font-bold tracking-wide mb-8 text-sm"
      >
        Certifications
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {certifications.map((cert, idx) => (
          <motion.a
            key={cert.verifyUrl}
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.1) }}
            className="group flex flex-col justify-between p-8 rounded-2xl border border-sec/20 hover:border-red transition-colors hover-trigger"
          >
            <div>
              <span className="text-sec/60 text-xs font-bold tracking-widest uppercase block mb-3">
                {cert.issuer} • {cert.date}
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold text-sec leading-snug">
                {cert.title}
              </h3>
            </div>
            <div className="mt-6 flex items-center gap-2 font-bold text-sm uppercase tracking-wider text-red">
              Verify Credential
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.a>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.25, delay: 0.05 }}
        className="mt-10 pt-8 border-t border-sec/20"
      >
        <p className="text-sec/50 text-xs uppercase tracking-widest font-bold mb-4">
          Achievements
        </p>
        <div className="flex flex-wrap gap-3">
          {achievements.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sec/20 text-sm font-medium text-sec/90 hover:border-red hover:text-red transition-colors hover-trigger"
            >
              <span>{item.label}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
