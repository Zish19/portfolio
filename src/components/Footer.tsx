"use client";

import { motion } from "framer-motion";
import { contact, siteMeta, socialLinks } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative w-full py-20 px-6 border-t border-sec/10 text-center flex flex-col items-center">
      <motion.h2 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.28 }}
        className="text-[clamp(40px,8vw,100px)] font-display font-normal uppercase leading-none mb-10 text-sec"
      >
        Let&apos;s Build <br/> <span className="text-red">Something</span>
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-4">
        <motion.a 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={contact.emailHref}
          className="bg-red text-cream px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:bg-opacity-90 transition-all"
        >
          Get in touch
        </motion.a>
        <motion.a
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.28, delay: 0.08 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={contact.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-sec/30 text-sec px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:border-red hover:text-red transition-all"
        >
          Resume
        </motion.a>
      </div>

      <div className="mt-20 flex flex-wrap justify-center gap-6 sm:gap-8 text-sec/60 font-semibold tracking-wide text-sm uppercase">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="hover:text-red transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
      
      <div className="mt-10 text-sec/30 text-xs">
        © {new Date().getFullYear()} {siteMeta.name}. All rights reserved.
      </div>
    </footer>
  );
}
