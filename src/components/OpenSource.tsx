"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { openSourceContent } from "@/data/portfolio";

export default function OpenSource() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 mb-30 xl:mb-64 z-10">
      <div className="mb-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25 }}
          className="text-red uppercase font-bold tracking-wide mb-3 text-sm"
        >
          {openSourceContent.heading}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.25, delay: 0.04 }}
          className="text-[clamp(24px,3.2vw,42px)] font-bold leading-tight text-sec"
        >
          {openSourceContent.headlineStat}
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {openSourceContent.featured.map((item, idx) => (
          <motion.a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            key={item.repo}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: Math.min(idx * 0.04, 0.12), duration: 0.28 }}
            className={`group block p-8 lg:p-10 rounded-2xl ${item.color} relative overflow-hidden hover-trigger`}
          >
            {/* Background noise/pattern (inline data URI, no external fetch) */}
            <div className="absolute inset-0 opacity-[0.03] bg-noise pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full justify-between min-h-[340px]">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase mb-4 block opacity-80">
                  {item.meta}
                </span>
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 break-words">
                  {item.repo}
                </h3>
                <p className="text-[15px] leading-relaxed font-medium opacity-90 max-w-lg">
                  {item.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 font-bold text-sm uppercase tracking-wider">
                {item.cta}
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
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
          Also Merged
        </p>
        <div className="flex flex-wrap gap-3">
          {openSourceContent.alsoMerged.map((pr) => (
            <a
              key={pr.link}
              href={pr.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sec/20 text-sm font-medium text-sec/90 hover:border-red hover:text-red transition-colors hover-trigger"
            >
              <span>
                <span className="font-semibold">{pr.label}</span>
                {", "}
                {pr.detail}
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
