"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative w-full py-20 px-6 border-t border-sec/10 text-center flex flex-col items-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[clamp(40px,8vw,100px)] font-display font-normal uppercase leading-none mb-10 text-sec"
      >
        Let&apos;s Build <br/> <span className="text-red">Something</span>
      </motion.h2>

      <motion.a 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href="mailto:shivamkingkumar1@gmail.com"
        className="bg-red text-cream px-10 py-5 text-xl font-bold rounded-full uppercase tracking-widest inline-block cursor-pointer hover:bg-opacity-90 transition-all"
      >
        Get in touch
      </motion.a>

      <div className="mt-20 flex gap-8 text-sec/60 font-semibold tracking-wide text-sm uppercase">
        <a href="https://linkedin.com/in/shivam-kumar-26b0901b5" target="_blank" rel="noreferrer" className="hover:text-red transition-colors">LinkedIn</a>
        <a href="https://github.com/Zish19" target="_blank" rel="noreferrer" className="hover:text-red transition-colors">GitHub</a>
        <a href="tel:7011027007" className="hover:text-red transition-colors">Phone</a>
      </div>
      
      <div className="mt-10 text-sec/30 text-xs">
        © {new Date().getFullYear()} Shivam Kumar. All rights reserved.
      </div>
    </footer>
  );
}
