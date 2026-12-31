"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { openSourceContent } from "@/data/portfolio";

export default function OpenSource() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 py-12 md:py-16 border-t border-sec/10 z-10">
      <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25 }}
            className="text-red uppercase font-bold tracking-[0.16em] mb-2 text-xs"
          >
            {openSourceContent.heading}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.25, delay: 0.04 }}
            className="text-2xl md:text-3xl font-bold leading-tight text-sec"
          >
            {openSourceContent.headlineStat}
          </motion.h2>
        </div>
      </div>

      {/* Symmetric layout: full-width dlang/dmd card + 3 equal-height cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
        {openSourceContent.featured.map((item, idx) => {
          const isFeatured = Boolean(item.bullets);
          return (
            <motion.div
              key={item.repo}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ delay: Math.min(idx * 0.04, 0.12), duration: 0.28 }}
              className={`group flex flex-col p-6 rounded-xl ${item.color} relative overflow-hidden hover-trigger h-full ${
                isFeatured ? "md:col-span-3" : ""
              }`}
            >
              {/* Background noise/pattern (inline data URI, no external fetch) */}
              <div className="absolute inset-0 opacity-[0.03] bg-noise pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase mb-2 block opacity-80">
                    {item.meta}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 break-words">
                    {item.repo}
                  </h3>
                  {item.bullets ? (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm leading-snug font-medium opacity-95">
                      {item.bullets.map((b) => (
                        <li
                          key={b.pr}
                          className="flex flex-col gap-0.5 pb-2 border-b border-sec/15"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={b.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold underline decoration-sec/50 hover:decoration-sec"
                            >
                              {b.pr}
                            </a>
                            {b.highlight && (
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-pri/30 text-sec">
                                {b.highlight}
                              </span>
                            )}
                          </div>
                          <span className="opacity-90">{b.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-relaxed font-medium opacity-90">
                      {item.desc}
                    </p>
                  )}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider hover:underline"
                  >
                    {item.cta}
                    <ArrowUpRight className="w-4 h-4 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5" />
                  </a>
                  {item.secondaryLink && (
                    <a
                      href={item.secondaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-sec text-pri hover:opacity-90 transition-opacity"
                    >
                      {item.secondaryLink.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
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
        className="mt-6 pt-5 border-t border-sec/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
      >
        <p className="text-sec/50 text-[11px] uppercase tracking-widest font-bold shrink-0">
          Also Merged
        </p>
        <div className="flex flex-wrap gap-2.5">
          {openSourceContent.alsoMerged.map((pr) => (
            <a
              key={pr.link}
              href={pr.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-sec/20 text-xs font-medium text-sec/90 hover:border-red hover:text-red transition-colors hover-trigger"
            >
              <span>
                <span className="font-semibold">{pr.label}</span>
                {", "}
                {pr.detail}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
